# zerbaliy3v

    pip install -r requirements.txt
    mkdocs serve    # http://127.0.0.1:8000
    mkdocs build    # output: site/

- New note: add `docs/linux/ssh.md`, starting with `# SSH`.
- Design, posts, projects, contacts: `frontend/src/`, then `cd frontend && npm install && npm run build`.

## GitHub Pages
1. Bu qovluğun **içindəkiləri** repo-nun kökünə yüklə (`.github` qovluğu daxil), branch: `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. Actions → Deploy site → Run workflow.

Medium postları hər gün avtomatik çəkilir (`scripts/medium.py`, nəticə `docs/posts.json`).
Sonra lokalda işləməzdən əvvəl `git pull` et.

## Yeni note bölməsi
`docs/docker/index.md` yarat (qovluq adı: kiçik latın hərfləri və `-`):

    # Docker

    Konteynerlər haqqında qeydlər.

Bölmə menyuya, kartlara və search-ə özü düşür. İkinci note: `docs/docker/commands.md`.

## Domen: iamhacker.az
1. GitHub: Settings → Pages → Custom domain: `iamhacker.az` → Save.
2. DNS provayderində:

       A      @     185.199.108.153
       A      @     185.199.109.153
       A      @     185.199.110.153
       A      @     185.199.111.153
       CNAME  www   zerbaliy3v.github.io

3. DNS yayılandan sonra (24 saata qədər) "Enforce HTTPS" seç.
