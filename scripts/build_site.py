"""Build an allowlisted public bundle; never publish repository/internal files."""
from html.parser import HTMLParser
from pathlib import Path
import shutil
from urllib.parse import unquote, urlsplit

root = Path(__file__).resolve().parents[1]
out = root / "dist"
public_files = (
    "styles.css", "stelli.css", "homepage.css", "social-footer.css", "how-to.css",
    "script.js", "signup.js", "contact.js", "how-to.js",
    "apple-app-site-association", "CNAME", ".nojekyll",
)
public_dirs = ("assets", ".well-known")


class HomepageAssets(HTMLParser):
    """Check local references without automatically publishing arbitrary paths."""

    def __init__(self):
        super().__init__()
        self.paths = set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in ("src", "poster", "href"):
            url = urlsplit(attrs.get(key) or "")
            if url.scheme or url.netloc or not url.path:
                continue
            path = unquote(url.path).lstrip("/")
            if key == "href" and tag != "link" and not path.startswith("assets/"):
                continue
            self.paths.add(path)


homepage = HomepageAssets()
homepage.feed((root / "index.html").read_text(encoding="utf-8"))
missing = sorted(
    path for path in homepage.paths
    if not (root / path).is_file() or (
        path not in public_files and Path(path).parts[0] not in public_dirs
    )
)
if missing:
    raise SystemExit("Homepage assets missing from build: " + ", ".join(missing))

if out.exists():
    shutil.rmtree(out)
out.mkdir()
for path in [*root.glob("*.html"), *(root / name for name in public_files)]:
    shutil.copy2(path, out / path.name)
for name in public_dirs:
    shutil.copytree(root / name, out / name, ignore=shutil.ignore_patterns(".DS_Store"))

print("Public bundle:", len(list(out.rglob("*"))), "entries")
