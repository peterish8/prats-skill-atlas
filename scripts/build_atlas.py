#!/usr/bin/env python3
"""Build runtime skill trees and the catalog from the shared Atlas source."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from collections import Counter
from pathlib import Path, PurePosixPath

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "skills"
VARIANTS = ROOT / "variants"
INDEX = ROOT / "catalog" / "source-index.json"
GENERATED = ROOT / ".generated" / "runtimes"
RUNTIMES = ("Claude", "Codex", "Agents", "Grok", "Antigravity")
SAFE = re.compile(r"^[A-Za-z0-9_-]+$")
REMOVE_FILE = ".atlas-remove.json"


def load_index() -> dict:
    payload = json.loads(INDEX.read_text(encoding="utf-8-sig"))
    if payload.get("schemaVersion") != 1 or not isinstance(payload.get("skills"), list):
        raise ValueError(f"Invalid source index: {INDEX}")
    seen = set()
    for item in payload["skills"]:
        name, category, subcategory = (item.get(k) for k in ("name", "category", "subcategory"))
        targets = item.get("targets")
        if not all(isinstance(x, str) and SAFE.fullmatch(x) for x in (name, category, subcategory)):
            raise ValueError(f"Unsafe skill metadata: {item!r}")
        if name.casefold() in seen:
            raise ValueError(f"Duplicate skill name: {name}")
        seen.add(name.casefold())
        if not isinstance(targets, list) or not targets or any(t not in RUNTIMES for t in targets):
            raise ValueError(f"Invalid runtime targets for {name}")
        item["targets"] = [r for r in RUNTIMES if r in targets]
    return payload


def package_rel(item: dict) -> Path:
    return Path(item["category"]) / item["subcategory"] / item["name"]


def files_for(directory: Path, *, source_only: bool = False) -> dict[str, Path]:
    result = {}
    if not directory.is_dir():
        return result
    for current, dirs, names in os.walk(directory, followlinks=False):
        current_path = Path(current)
        if current_path.is_symlink():
            raise ValueError(f"Linked package directory: {current_path}")
        for name in list(dirs):
            child = current_path / name
            if child.is_symlink():
                raise ValueError(f"Linked package directory: {child}")
            if name.casefold() in {".git", ".next", ".cache", "node_modules", "__pycache__", "dist", "dist-packages", "build", "target", "coverage", ".venv", "venv", "ms-playwright"}:
                dirs.remove(name)
        for name in names:
            child = current_path / name
            if child.is_symlink():
                raise ValueError(f"Linked package file: {child}")
            if name == REMOVE_FILE or (source_only and name == "atlas.json"):
                continue
            relative = child.relative_to(directory).as_posix()
            result[relative] = child
    return result


def remove_manifest(overlay: Path) -> list[str]:
    path = overlay / REMOVE_FILE
    if not path.is_file():
        return []
    payload = json.loads(path.read_text(encoding="utf-8"))
    values = payload.get("remove", [])
    if not isinstance(values, list):
        raise ValueError(f"Invalid removal manifest: {path}")
    checked = []
    for value in values:
        if not isinstance(value, str):
            raise ValueError(f"Invalid removal path in {path}")
        rel = PurePosixPath(value)
        if rel.is_absolute() or ".." in rel.parts or not rel.parts:
            raise ValueError(f"Unsafe removal path in {path}: {value}")
        checked.append(rel.as_posix())
    return checked


def package_paths(item: dict, runtime: str) -> tuple[Path, Path]:
    rel = package_rel(item)
    return SOURCE / rel, VARIANTS / runtime / rel


def expected_files(item: dict, runtime: str) -> dict[str, Path]:
    base, overlay = package_paths(item, runtime)
    result = files_for(base)
    for key in remove_manifest(overlay):
        result.pop(key, None)
    result.update(files_for(overlay))
    return result


def write_json(path: Path, payload) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def materialize(runtime: str) -> int:
    stage_parent = GENERATED.parent
    stage_parent.mkdir(parents=True, exist_ok=True)
    stage = Path(tempfile.mkdtemp(prefix=".atlas-stage-", dir=stage_parent))
    target_stage = stage / "skills"
    count = 0
    try:
        index = load_index()
        for item in index["skills"]:
            if runtime not in item["targets"]:
                continue
            files = expected_files(item, runtime)
            if "SKILL.md" not in files:
                raise ValueError(f"{runtime}/{item['name']} has no SKILL.md")
            destination = target_stage / package_rel(item)
            destination.mkdir(parents=True, exist_ok=True)
            for relative, source in files.items():
                target = destination.joinpath(*PurePosixPath(relative).parts)
                target.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(source, target)
            count += 1
        final = GENERATED / runtime
        if final.is_symlink() or (final.exists() and not final.resolve().is_relative_to(GENERATED.parent.resolve())):
            raise ValueError(f"Refusing to replace output outside generated root: {final}")
        if final.exists():
            shutil.rmtree(final)
        final.parent.mkdir(parents=True, exist_ok=True)
        os.replace(stage, final)
    except Exception:
        shutil.rmtree(stage, ignore_errors=True)
        raise
    return count


def description(path: Path) -> str:
    for line in path.read_text(encoding="utf-8-sig").splitlines():
        if line.startswith("description:"):
            return line.partition(":")[2].strip().strip("\"'")
    return ""


def build_catalog() -> None:
    index = load_index()
    skills = []
    for item in sorted(index["skills"], key=lambda x: (x["category"], x["name"].casefold())):
        targets = item["targets"]
        paths = {
            runtime: (Path(".generated") / "runtimes" / runtime / "skills" / package_rel(item) / "SKILL.md").as_posix()
            for runtime in targets
        }
        first = next((runtime for runtime in RUNTIMES if runtime in targets), targets[0])
        description_text = description(ROOT / paths[first])
        skills.append({
            "name": item["name"], "category": item["category"], "subcategory": item["subcategory"],
            "description": description_text, "presentIn": targets, "paths": paths,
        })
    catalog = {
        "repository": "prats-skill-atlas", "runtimeRoots": {r: f".generated/runtimes/{r}/skills" for r in RUNTIMES},
        "skillCount": len(skills), "skills": skills,
    }
    write_json(ROOT / "catalog" / "skills.json", catalog)
    groups: dict[tuple[str, str], list[dict]] = {}
    for skill in skills:
        groups.setdefault((skill["category"], skill["subcategory"]), []).append(skill)
    markdown = ["# Skill index", "", f"Unique skill packages: {len(skills)}", ""]
    category_dir = ROOT / "catalog" / "categories"
    category_dir.mkdir(parents=True, exist_ok=True)
    expected_category_files = set()
    for (category, subcategory), entries in sorted(groups.items()):
        title = f"{category}/{subcategory}"
        markdown.extend([f"## {title}", ""])
        category_rows = [f"# {title}", "", f"Skills in this category: {len(entries)}", "", "| Skill | Available in | Description |", "| --- | --- | --- |"]
        for skill in entries:
            desc = re.sub(r"\s+", " ", skill["description"]).strip().replace("|", r"\|")
            markdown.append(f"- `{skill['name']}` - {', '.join(skill['presentIn'])}{' | ' + desc if desc else ''}")
            category_rows.append(f"| `{skill['name']}` | {', '.join(skill['presentIn'])} | {desc} |")
        markdown.append("")
        filename = f"{category}--{subcategory}.md"
        expected_category_files.add(filename)
        (category_dir / filename).write_text("\n".join(category_rows) + "\n", encoding="utf-8")
    for old in category_dir.glob("*.md"):
        if old.name not in expected_category_files:
            old.unlink()
    (ROOT / "catalog" / "skills.md").write_text("\n".join(markdown).rstrip() + "\n", encoding="utf-8")
    refresh_readme_counts(catalog)


def refresh_readme_counts(catalog: dict) -> None:
    path = ROOT / "README.md"
    if not path.exists():
        return
    text = path.read_text(encoding="utf-8-sig")
    count = catalog["skillCount"]
    text = re.sub(r"\d+_unique_skills", f"{count}_unique_skills", text)
    text = re.sub(r"\d+ unique skills(?=\")", f"{count} unique skills", text)
    text = re.sub(r"(?m)^(\| \*\*Unique skill names\*\* \| \*\*)\d+(\*\* \|)", rf"\g<1>{count}\g<2>", text)
    path.write_text(text, encoding="utf-8")


def import_generated() -> int:
    """Import packages added to materialized trees by the reviewed sync runner."""
    index = load_index()
    known = {item["name"].casefold() for item in index["skills"]}
    incoming = {}
    for runtime in RUNTIMES:
        root = GENERATED / runtime / "skills"
        if not root.is_dir():
            raise ValueError(f"Build {runtime} before importing generated skills")
        for entry in root.glob("*/*/*/SKILL.md"):
            name = entry.parent.name
            if name.casefold() in known:
                continue
            category, subcategory = entry.parent.parent.parent.name, entry.parent.parent.name
            incoming.setdefault(name, {"category": category, "subcategory": subcategory, "packages": {}})
            record = incoming[name]
            if (record["category"], record["subcategory"]) != (category, subcategory):
                raise ValueError(f"Inconsistent placement for imported skill {name}")
            record["packages"][runtime] = files_for(entry.parent)
    if not incoming:
        return 0
    priority = ("Agents", "Codex", "Claude", "Grok", "Antigravity")
    new_records = []
    for name, record in sorted(incoming.items(), key=lambda pair: pair[0].casefold()):
        packages = record["packages"]
        if not SAFE.fullmatch(name) or any("SKILL.md" not in files for files in packages.values()):
            raise ValueError(f"Imported skill has no safe SKILL.md: {name}")
        rel = Path(record["category"]) / record["subcategory"] / name
        base_dir = SOURCE / rel
        file_names = set().union(*(set(files) for files in packages.values()))
        chosen = {}
        for relative in file_names:
            values = {runtime: (files[relative].read_bytes() if relative in files else None) for runtime, files in packages.items()}
            counts = Counter(values.values())
            best = max(counts.values())
            tied = {content for content, count in counts.items() if count == best}
            selected = next((values[runtime] for runtime in priority if runtime in values and values[runtime] in tied), None)
            chosen[relative] = selected
            if selected is not None:
                source = next(files[relative] for files in packages.values() if relative in files and files[relative].read_bytes() == selected)
                target = base_dir.joinpath(*PurePosixPath(relative).parts)
                target.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(source, target)
        for runtime, files in packages.items():
            overlay = VARIANTS / runtime / rel
            removed = []
            for relative in file_names:
                source = files.get(relative)
                selected = chosen[relative]
                if source is None and selected is not None:
                    removed.append(relative)
                elif source is not None and source.read_bytes() != selected:
                    target = overlay.joinpath(*PurePosixPath(relative).parts)
                    target.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copy2(source, target)
            if removed:
                write_json(overlay / REMOVE_FILE, {"remove": sorted(removed)})
        new_records.append({
            "name": name, "category": record["category"], "subcategory": record["subcategory"],
            "targets": [runtime for runtime in RUNTIMES if runtime in packages],
        })
    index["skills"].extend(new_records)
    index["skills"].sort(key=lambda item: (item["category"], item["name"].casefold()))
    write_json(INDEX, index)
    return len(new_records)
def install_selected(runtimes: list[str], manifest_path: Path | None = None, preset: str | None = None, force: bool = False, dry_run: bool = False) -> None:
    home = Path.home()
    destinations = {
        "Claude": home / ".claude" / "skills",
        "Codex": home / ".codex" / "skills",
        "Agents": home / ".agents" / "skills",
        "Grok": home / ".grok" / "skills",
        "Antigravity": home / ".gemini" / "config" / "skills",
    }
    if preset:
        if not SAFE.fullmatch(preset):
            raise ValueError(f"Invalid preset name: {preset}")
        manifest_path = ROOT / "profiles" / f"{preset}.json"
        if not manifest_path.is_file():
            raise ValueError(f"Unknown skill preset: {preset}")
    selection = None
    manifest_targets = None
    if manifest_path:
        payload = json.loads(manifest_path.expanduser().resolve().read_text(encoding="utf-8-sig"))
        if payload.get("schemaVersion") != 1 or not isinstance(payload.get("skills"), list):
            raise ValueError(f"Invalid selection manifest: {manifest_path}")
        selection = {}
        for entry in payload["skills"]:
            name = entry if isinstance(entry, str) else entry.get("name")
            targets = [] if isinstance(entry, str) else entry.get("targets", [])
            if not isinstance(name, str) or not SAFE.fullmatch(name) or not isinstance(targets, list):
                raise ValueError(f"Invalid skill selection: {entry!r}")
            selection[name.casefold()] = {target for target in targets if target in RUNTIMES}
        if not selection:
            raise ValueError("Selection manifest has no skills")
        if payload.get("targets"):
            manifest_targets = payload["targets"]
    if manifest_targets:
        if runtimes:
            raise ValueError("Do not combine a selection manifest with runtime flags")
        runtimes = manifest_targets
    if not runtimes:
        if selection is not None or preset:
            raise ValueError("Select a runtime for this profile or manifest")
        runtimes = list(RUNTIMES)
    runtimes = list(dict.fromkeys(runtimes))
    if any(runtime not in RUNTIMES for runtime in runtimes):
        raise ValueError("Unknown runtime in installation selection")
    index = load_index()
    available_names = {item["name"].casefold(): item for item in index["skills"]}
    for runtime in runtimes:
        count = materialize(runtime)
        source_root = GENERATED / runtime / "skills"
        by_name = {path.parent.name.casefold(): path.parent for path in source_root.glob("*/*/*/SKILL.md")}
        if selection is None:
            names = [name for name, item in available_names.items() if runtime in item["targets"]]
        else:
            names = [name for name, targets in selection.items() if not targets or runtime in targets]
        installed = skipped = 0
        missing = []
        destination_root = destinations[runtime]
        for name in names:
            package = by_name.get(name)
            if package is None:
                missing.append(name)
                continue
            destination = destination_root / package.name
            if destination.exists() and not force:
                skipped += 1
                continue
            if not dry_run:
                destination_root.mkdir(parents=True, exist_ok=True)
                shutil.copytree(package, destination, dirs_exist_ok=force)
            installed += 1
        action = "would install" if dry_run else "installed"
        print(f"{runtime}: {action} {installed} packages; skipped existing {skipped}; missing {len(missing)}; source packages {count}; destination {destination_root}")
        if missing:
            print(f"{runtime}: unavailable: {', '.join(missing)}")
    if dry_run:
        print("Dry run complete; no installed files were changed.")

def validate() -> None:
    index = load_index()
    total = 0
    for runtime in RUNTIMES:
        expected = {item["name"]: item for item in index["skills"] if runtime in item["targets"]}
        root = GENERATED / runtime / "skills"
        if not root.is_dir():
            raise ValueError(f"Missing generated runtime tree: {root}. Run build first.")
        found = {p.parent.name: p.parent for p in root.glob("*/*/*/SKILL.md")}
        if set(found) != set(expected):
            raise ValueError(f"{runtime} package set mismatch: {len(found)} generated vs {len(expected)} expected")
        for name, item in expected.items():
            actual = files_for(found[name])
            source = expected_files(item, runtime)
            if set(actual) != set(source):
                raise ValueError(f"{runtime}/{name} file list differs from source overlays")
            for relative, source_file in source.items():
                if hashlib.sha256(actual[relative].read_bytes()).digest() != hashlib.sha256(source_file.read_bytes()).digest():
                    raise ValueError(f"{runtime}/{name}/{relative} differs from source")
            total += 1
    catalog = json.loads((ROOT / "catalog" / "skills.json").read_text(encoding="utf-8-sig"))
    if catalog.get("skillCount") != len(index["skills"]) or len(catalog.get("skills", [])) != len(index["skills"]):
        raise ValueError("Catalog does not match source index")
    print(f"Validation passed: {len(index['skills'])} shared skill sources and {total} generated runtime packages.")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    build = sub.add_parser("build", help="materialize generated runtime trees")
    build.add_argument("--runtime", nargs="+", choices=RUNTIMES)
    build.add_argument("--no-catalog", action="store_true")
    sub.add_parser("validate", help="verify generated trees against shared sources and overlays")
    sub.add_parser("import-generated", help="persist new packages added by the Atlas sync runner")
    install = sub.add_parser("install", help="install selected generated skills into a runtime")
    install.add_argument("--runtime", nargs="+", choices=RUNTIMES)
    install.add_argument("--manifest", type=Path)
    install.add_argument("--preset")
    install.add_argument("--force", action="store_true")
    install.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    try:
        if args.command == "build":
            targets = args.runtime or list(RUNTIMES)
            for runtime in targets:
                count = materialize(runtime)
                print(f"{runtime}: built {count} packages")
            if not args.no_catalog:
                build_catalog()
                print(f"Catalog generated for {len(load_index()['skills'])} shared skills.")
        elif args.command == "import-generated":
            count = import_generated()
            print(f"Imported {count} new shared skill sources.")
        elif args.command == "install":
            install_selected(args.runtime or [], args.manifest, args.preset, args.force, args.dry_run)
        else:
            validate()
    except (OSError, ValueError, json.JSONDecodeError) as error:
        print(f"Atlas build failed: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())