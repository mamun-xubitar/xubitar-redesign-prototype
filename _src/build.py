"""Bundle _src/ into one self-contained HTML artifact: index.html

- js/*.js are joined in filename order inside one IIFE.
- content.json is the site content (services, work, reviews, team, posts, jobs...).
  It stands in for the admin panel / CMS that comes later.
- Images in assets/ are inlined as data URIs (__LOGO__, __ASSET:<file>__).
"""
import base64, json, mimetypes, pathlib, re

mimetypes.add_type("image/webp", ".webp")

src = pathlib.Path(__file__).parent
root = src.parent
assets = root / "assets"


def data_uri(path: pathlib.Path) -> str:
    mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    if path.suffix == ".ico":
        mime = "image/x-icon"
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode()


content = json.loads((src / "content.json").read_text())
js = "\n".join(p.read_text() for p in sorted((src / "js").glob("*.js")))
js = '(function(){\n"use strict";\n' + js + "\n})();"
js = js.replace("__CONTENT__", json.dumps(content, ensure_ascii=False, separators=(",", ":")))
js = js.replace("__LOGO__", data_uri(assets / "xubitar-logo.png"))
js = re.sub(r"__ASSET:([\w.-]+)__", lambda m: data_uri(assets / m.group(1)), js)

html = (src / "shell.html").read_text()
css = (src / "styles.css").read_text()
html = html.replace("__CSS__", css).replace("__JS__", js).replace("__FAVICON__", data_uri(assets / "favicon.ico"))
(root / "index.html").write_text(html)
print("wrote", root / "index.html", len(html) // 1024, "KB")
