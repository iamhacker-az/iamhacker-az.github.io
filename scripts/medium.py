"""Medium RSS -> docs/posts.json. Köhnə postlar saxlanılır (RSS yalnız son 10-u verir)."""
import json, re, sys, urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
from html import unescape
from pathlib import Path

FEED = "https://medium.com/feed/@zerbaliy3v"
OUT = Path(__file__).resolve().parent.parent / "docs" / "posts.json"
CONTENT = "{http://purl.org/rss/1.0/modules/content/}encoded"


def text(html):
    return " ".join(unescape(re.sub(r"<[^>]+>", " ", html)).split())


def parse(xml):
    posts = []
    for item in ET.fromstring(xml).iter("item"):
        body = item.findtext(CONTENT) or item.findtext("description") or ""
        first = next((t for t in map(text, re.findall(r"<p[^>]*>(.*?)</p>", body, re.S)) if len(t) > 40), text(body))
        image = re.search(r'<img[^>]+src="(https://[^"]+)"', body)
        link = item.findtext("link", "").split("?")[0]
        if not link.startswith("https://"):
            continue
        image = image.group(1) if image and "/_/stat" not in image.group(1) else ""
        posts.append({
            "title": item.findtext("title", "").strip(),
            "link": link,
            "date": parsedate_to_datetime(item.findtext("pubDate")).date().isoformat(),
            "tags": [c.text for c in item.findall("category") if c.text][:3],  # Medium-dakı ilk 3 teq
            "description": first[:170].rstrip() + ("…" if len(first) > 170 else ""),
            "image": image,
            "minutes": max(1, round(len(text(body).split()) / 220)),
        })
    return posts


def key(post):
    # Medium linkinin sonundakı ID dəyişmir, başlıq dəyişsə də post təkrarlanmır
    return post["link"].rstrip("/").rsplit("-", 1)[-1]


def main():
    old = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else []
    try:
        req = urllib.request.Request(FEED, headers={"User-Agent": "Mozilla/5.0 (rss reader)"})
        source = Path(sys.argv[1]).read_bytes() if len(sys.argv) > 1 else urllib.request.urlopen(req, timeout=30).read()
        new = parse(source)
    except Exception as error:  # feed açılmasa sayt köhnə siyahı ilə build olunur
        print(f"::warning::Medium feed oxunmadı: {error}")
        return
    merged = {key(p): p for p in old}
    for p in new:
        p["image"] = p["image"] or merged.get(key(p), {}).get("image", "")
        merged[key(p)] = p
    posts = sorted(merged.values(), key=lambda p: p["date"], reverse=True)
    OUT.write_text(json.dumps(posts, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{len(new)} post feed-dən, cəmi {len(posts)}")


if __name__ == "__main__":
    main()
