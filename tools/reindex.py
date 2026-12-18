"""Run with Python 3 after changing page text."""
from html.parser import HTMLParser
from pathlib import Path
import json

root = Path(__file__).resolve().parents[1]

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.main = self.heading = False
        self.text = []
        self.title = []

    def handle_starttag(self, tag, attrs):
        if tag == "main":
            self.main = True
        if tag == "h1":
            self.heading = True

    def handle_endtag(self, tag):
        if tag == "main":
            self.main = False
        if tag == "h1":
            self.heading = False

    def handle_data(self, text):
        if self.main:
            self.text.extend(text.lower().split())
        if self.heading:
            self.title.extend(text.split())

pages = []
for path in sorted(root.glob("*.html")):
    page = Page()
    page.feed(path.read_text(encoding="utf-8"))
    if page.title:
        pages.append([path.name, " ".join(page.title), " ".join(page.text)])

(root / "assets/search.js").write_text(
    "const pages = " + json.dumps(pages, indent=2, ensure_ascii=False), encoding="utf-8"
)
