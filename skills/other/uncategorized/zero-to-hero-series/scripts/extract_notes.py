"""Extract every notes file in a folder to plain text, one .txt per file, and print a table.

    python extract_notes.py "<notes folder>" "<out folder>"

.pdf -> pdftotext -layout (falls back to PyMuPDF); .md/.txt -> copied; .docx/.pptx -> python-docx /
python-pptx when installed. Flags: EMPTY (few words per page: probably scanned, read it with the Read tool's
`pages:`), LINKS (mostly URLs: an assignment/link list, no concepts), NEEDS-READ (unsupported type).
"""
import re
import shutil
import subprocess
import sys
from pathlib import Path


def pdf_text(p):
    try:
        return subprocess.run(["pdftotext", "-layout", str(p), "-"], capture_output=True, text=True, encoding="utf-8",
                              errors="replace", check=True).stdout
    except (OSError, subprocess.CalledProcessError):
        import fitz  # PyMuPDF
        with fitz.open(p) as d:
            return "\n".join(pg.get_text() for pg in d)


def pdf_pages(p):
    try:
        import fitz
        with fitz.open(p) as d:
            return d.page_count
    except Exception:
        return 0


def docx_text(p):
    import docx
    return "\n".join(par.text for par in docx.Document(str(p)).paragraphs)


def pptx_text(p):
    from pptx import Presentation
    out = []
    for i, s in enumerate(Presentation(str(p)).slides, 1):
        out.append(f"--- slide {i}")
        out += [sh.text_frame.text for sh in s.shapes if sh.has_text_frame]
    return "\n".join(out)


def main():
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    src, dst = Path(sys.argv[1]), Path(sys.argv[2])
    dst.mkdir(parents=True, exist_ok=True)
    rows = []
    for f in sorted(p for p in src.iterdir() if p.is_file()):
        ext, pages, flag = f.suffix.lower(), 0, ""
        try:
            if ext == ".pdf":
                text, pages = pdf_text(f), pdf_pages(f)
            elif ext in (".md", ".txt"):
                text = f.read_text(encoding="utf-8", errors="replace")
            elif ext == ".docx":
                text = docx_text(f)
            elif ext == ".pptx":
                text = pptx_text(f)
            else:
                text, flag = "", "NEEDS-READ"
        except ImportError:
            text, flag = "", "NEEDS-READ"
        out = dst / (f.stem + ".txt")
        if ext in (".md", ".txt"):
            shutil.copyfile(f, out)
        else:
            out.write_text(text, encoding="utf-8")
        words = len(text.split())
        urls = len(re.findall(r"https?://", text))
        if not flag and words and urls * 6 > words:
            flag = "LINKS"
        if not flag and pages and words / pages < 40:
            flag = "EMPTY"
        rows.append((f.name, pages, words, flag))
    w = max(len(r[0]) for r in rows) if rows else 10
    print(f"{'file':<{w}}  pages  words  flag")
    for name, pages, words, flag in rows:
        print(f"{name:<{w}}  {pages:>5}  {words:>5}  {flag}")
    print(f"{len(rows)} files, {sum(r[2] for r in rows)} words -> {dst}")


if __name__ == "__main__":
    main()
