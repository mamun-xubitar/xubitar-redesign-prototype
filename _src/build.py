"""Bundle src/ into one self-contained HTML artifact: xubitar-website.html"""
import base64, pathlib
src = pathlib.Path(__file__).parent
root = src.parent
assets = root / "assets"
logo = "data:image/png;base64," + base64.b64encode((assets / "xubitar-logo.png").read_bytes()).decode()
fav = "data:image/x-icon;base64," + base64.b64encode((assets / "favicon.ico").read_bytes()).decode()
html = (src / "shell.html").read_text()
css = (src / "styles.css").read_text()
js = (src / "app.js").read_text().replace("__LOGO__", logo)
html = html.replace("__CSS__", css).replace("__JS__", js).replace("__FAVICON__", fav)
(root / "index.html").write_text(html)
print("wrote", root / "index.html", len(html) // 1024, "KB")
