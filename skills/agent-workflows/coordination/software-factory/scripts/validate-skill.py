"""Validate Software Factory's package links and evaluation manifests."""

import argparse
import json
from pathlib import Path
import re


MODES = {"quick", "standard", "architecture"}
LINK = re.compile(r"(?<!!)\[[^\]\n]+\]\(([^\s)]+)\)")
REQUIRED_FILES = (
    "SKILL.md", "README.md", "SOURCES.md", "evals/cases.json", "evals/rubric.md",
    "scripts/baseline-diff.py", "scripts/validate-skill.py",
)


def validate(root):
    errors = [
        f"Missing {relative}" for relative in REQUIRED_FILES if not (root / relative).is_file()
    ]
    if errors:
        return errors, 0

    entrypoint = (root / "SKILL.md").read_text(encoding="utf-8")
    first, separator, frontmatter_body = entrypoint.partition("---\n")
    frontmatter, end, _ = frontmatter_body.partition("\n---\n")
    if first or not separator or not end or "name: software-factory" not in frontmatter.splitlines():
        errors.append("SKILL.md must have software-factory frontmatter")
    if not re.search(r"^description: .+\S", frontmatter, re.MULTILINE):
        errors.append("SKILL.md needs a non-empty inline description")

    linked = set()
    for document in sorted(root.rglob("*.md")):
        for target in LINK.findall(document.read_text(encoding="utf-8")):
            if re.match(r"^[a-zA-Z][\w+.-]*:", target) or target.startswith("#"):
                continue
            path = (document.parent / target.split("#", 1)[0]).resolve()
            if not path.is_relative_to(root) or not path.exists():
                errors.append(f"{document.relative_to(root)}: unresolved local link {target}")
            if document == root / "SKILL.md":
                linked.add(path)

    for folder in ("references", "templates"):
        files = sorted((root / folder).glob("*.md"))
        if not files:
            errors.append(f"Missing {folder} resources")
        errors.extend(
            f"{path.relative_to(root)}: missing route from SKILL.md"
            for path in files if path.resolve() not in linked
        )

    payload = json.loads((root / "evals/cases.json").read_text(encoding="utf-8"))
    if not isinstance(payload, dict) or payload.get("version") != 1:
        return [*errors, "Unsupported evaluation manifest version"], 0
    cases = payload.get("cases")
    if not isinstance(cases, list):
        return [*errors, "Evaluation manifest needs a cases array"], 0
    seen = set()
    triggers = set()
    for case in cases:
        if not isinstance(case, dict):
            errors.append("Evaluation case must be an object")
            continue
        case_id = case.get("id")
        if not isinstance(case_id, str) or not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", case_id):
            errors.append("Evaluation case has an invalid id")
            continue
        if case_id in seen:
            errors.append(f"{case_id}: duplicate evaluation case")
        seen.add(case_id)
        for key in ("prompt", "setup"):
            if not isinstance(case.get(key), str) or not case[key].strip():
                errors.append(f"{case_id}: missing {key}")
        trigger = case.get("should_trigger")
        mode = case.get("mode")
        if type(trigger) is not bool or (trigger and mode not in sorted(MODES)) or (trigger is False and mode is not None):
            errors.append(f"{case_id}: inconsistent trigger and planning mode")
        else:
            triggers.add(trigger)
        for key in ("required", "forbidden"):
            items = case.get(key)
            if not isinstance(items, list) or not items or any(
                not isinstance(item, str) or not item.strip() for item in items
            ):
                errors.append(f"{case_id}: {key} needs observable expectations")
    if triggers != {True, False}:
        errors.append("Need positive and negative trigger cases")
    return errors, len(cases)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root", nargs="?", type=Path, default=Path(__file__).resolve().parents[1])
    args = parser.parse_args()
    try:
        errors, count = validate(args.root.resolve())
    except (OSError, ValueError) as error:
        parser.error(str(error))
    for error in errors:
        print(error)
    if errors:
        return 1
    print(f"PASS: package links and {count} evaluation cases")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
