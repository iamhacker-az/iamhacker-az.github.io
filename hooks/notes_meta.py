"""Note səhifələrindən 'Recently updated' siyahısı və code block sayları."""
import datetime, json, os, re, subprocess


def on_env(env, config, files):
    notes, blocks = [], {}
    for f in files.documentation_pages():
        src = f.src_uri
        section = src.split("/")[0]
        if "/" not in src or section == "posts" or src.endswith("index.md"):
            continue
        with open(f.abs_src_path, encoding="utf-8-sig") as fh:
            body = fh.read()
        blocks[section] = blocks.get(section, 0) + len(re.findall(r"^\s*```", body, re.M)) // 2
        title = re.search(r"^#\s+(.+)$", body, re.M)
        try:
            date = subprocess.run(["git", "log", "-1", "--format=%ct", "--", f.abs_src_path], cwd=os.path.dirname(f.abs_src_path),
                                  capture_output=True, text=True).stdout.strip()
        except OSError:
            date = ""
        stamp = int(date or os.path.getmtime(f.abs_src_path))  # eyni gündə də sıra saata görədir
        date = datetime.date.fromtimestamp(stamp).isoformat()
        notes.append({"title": title.group(1).strip() if title else src, "url": f.url, "date": date, "stamp": stamp})
    notes.sort(key=lambda n: n["stamp"], reverse=True)
    env.globals["note_meta"] = {"recent": notes[:4], "blocks": blocks}
    path = os.path.join(config.docs_dir, "posts.json")
    posts = []
    if os.path.exists(path):
        with open(path, encoding="utf-8-sig") as fh:
            posts = json.load(fh)
    # Test postları: silmək üçün docs/test-posts.json faylını silin
    test = os.path.join(config.docs_dir, "test-posts.json")
    if os.path.exists(test):
        with open(test, encoding="utf-8-sig") as fh:
            posts = posts + json.load(fh)
    env.globals["posts"] = posts
    # docs/<qovluq>/index.md olan hər qovluq bir note bölməsidir
    sections = []
    for f in files.documentation_pages():
        parts = f.src_uri.split("/")
        if len(parts) == 2 and parts[1] == "index.md" and parts[0] != "posts":
            with open(f.abs_src_path, encoding="utf-8-sig") as fh:
                body = fh.read()
            title = re.search(r"^#\s+(.+)$", body, re.M)
            text = re.search(r"^(?![#!`\s>|\-])(.+)$", body, re.M)
            sections.append({"slug": parts[0], "title": title.group(1).strip() if title else parts[0],
                             "text": text.group(1).strip() if text else ""})
    env.globals["sections"] = sorted(sections, key=lambda s: s["slug"])
    return env
