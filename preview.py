"""Build one offline, portable preview using only Python's standard library."""
import base64
import html
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent


def bundle(folder):
    web = ROOT / folder / "web"
    page = (web / "index.html").read_text(encoding="utf-8")
    for script in re.findall(r'<script src="([\w.-]+)"></script>', page):
        code = (web / script).read_text(encoding="utf-8")
        page = page.replace(f'<script src="{script}"></script>', f"<script>{code}</script>")
    for name in ("Lora-Variable.ttf", "Poppins-Bold.ttf"):
        data = base64.b64encode((web / "fonts" / name).read_bytes()).decode("ascii")
        page = page.replace(f"url(fonts/{name})", f"url(data:font/ttf;base64,{data})")
    page = page.replace("</head>", "<style>canvas{display:block;width:100vw;height:100vh}</style></head>")
    return html.escape(page, quote=True)


def main():
    page = (ROOT / "player.html").read_text(encoding="utf-8")
    for tag, folder in (("HINGLISH_SCENE", "examples/raju-golu"), ("ENGLISH_SCENE", "engine/template")):
        page = page.replace(tag, bundle(folder))
    notices = [ROOT / "LICENSE", *sorted((ROOT / "engine/template/web/fonts").glob("OFL*.txt"))]
    page = page.replace("LICENSE_TEXT", html.escape("\n\n".join(f.read_text(encoding="utf-8") for f in notices)))
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("StickTadka.html")
    if target.suffix.lower() != ".html" or target.resolve() == ROOT / "player.html":
        raise SystemExit("Choose an output HTML file other than player.html")
    target.write_text(page, encoding="utf-8")
    print(f"Open {target.resolve()} in your browser.")


if __name__ == "__main__":
    main()
