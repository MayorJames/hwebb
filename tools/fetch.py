"""Read a web page the way the agents' source checks need. WebFetch cannot resolve hosts in this environment; curl through the preconfigured proxy can.

  python tools/fetch.py URL                      status line, then the page as plain text (first 6000 characters)
  python tools/fetch.py URL --grep WORD [N]      only the lines containing WORD (case-insensitive), with N lines of context (default 1)
  python tools/fetch.py URL --raw                the HTML, unprocessed

Prints `STATUS <code>` first. 200 means read. 403 or 429 means the site refused an automated reader (not the allowlist);
000 means the proxy refused the host (add it in the environment's network settings) or the request timed out.
Some publishers refuse every automated fetch: then say so, and rely on a search summary and mark the source `search summary only`.
"""
import sys, subprocess, re
from html.parser import HTMLParser


class Text(HTMLParser):
    def __init__(self):
        super().__init__(); self.out = []; self.skip = 0
    def handle_starttag(self, t, a):
        if t in ('script', 'style', 'noscript', 'svg', 'head'): self.skip += 1
        if t in ('p', 'br', 'li', 'tr', 'h1', 'h2', 'h3', 'h4', 'div', 'section', 'article'): self.out.append('\n')
    def handle_endtag(self, t):
        if t in ('script', 'style', 'noscript', 'svg', 'head') and self.skip: self.skip -= 1
        if t in ('p', 'li', 'tr', 'h1', 'h2', 'h3', 'h4'): self.out.append('\n')
    def handle_data(self, d):
        if not self.skip: self.out.append(d)


def main(a):
    if not a or a[0].startswith('-'): sys.exit(__doc__)
    url = a[0]; raw = '--raw' in a
    r = subprocess.run(['curl', '-sL', '-m', '25', '-A', 'Mozilla/5.0 (X11; Linux x86_64) LearningWebSourceCheck', '-w', '\n%{http_code}', url], capture_output=True)
    body = r.stdout.decode('utf8', 'replace'); code = body.rsplit('\n', 1)[-1].strip(); body = body.rsplit('\n', 1)[0]
    print(f'STATUS {code}')
    if code != '200': return
    if raw: print(body[:20000]); return
    p = Text(); p.feed(body); text = re.sub(r'[ \t]+', ' ', ''.join(p.out)); lines = [l.strip() for l in text.splitlines() if l.strip()]
    if '--grep' in a:
        i = a.index('--grep'); word = a[i + 1].lower(); ctx = int(a[i + 2]) if len(a) > i + 2 and a[i + 2].isdigit() else 1
        hits = [k for k, l in enumerate(lines) if word in l.lower()]
        if not hits: print(f'no line contains {word!r}'); return
        shown = set()
        for k in hits[:12]:
            for j in range(max(0, k - ctx), min(len(lines), k + ctx + 1)):
                if j not in shown: shown.add(j); print(lines[j][:400])
            print('--')
        return
    print('\n'.join(lines)[:6000])


if __name__ == '__main__':
    main(sys.argv[1:])
