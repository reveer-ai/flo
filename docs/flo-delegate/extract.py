#!/usr/bin/env python3
"""Regenerate the measurements in skills/flo-delegate/references/models.md.

Artificial Analysis draws its tables with JavaScript, so this renders each
model page with a headless Chromium and reads the JSON embedded in it. Each
model at each effort is an object whose "name" is like "GPT-6.2 Sol (Medium)".
CursorBench comes from the table on Cursor's own page.

    python3 docs/flo-delegate/extract.py --browser /path/to/chrome-headless-shell
    python3 docs/flo-delegate/extract.py --pages DIR   # reuse pages saved earlier

It prints markdown: the level lists, then a grid per measure. Paste what
models.md uses there; the rest goes in model-evidence.md. Python 3 standard
library only. Edit MODELS and BANDS when the lineup or the level boundaries
change (see "Updating models.md" in model-evidence.md).
"""
import argparse
import html
import json
import os
import re
import shutil
import subprocess
import sys

# (AA page slug, AA display name, short name used in models.md)
MODELS = [
    ('claude-haiku-5-5', 'Claude Haiku 5.5', 'Haiku'),
    ('gpt-6-luna', 'GPT-6 Luna', 'Luna'),
    ('gpt-6-1-terra', 'GPT-6.1 Terra', 'Terra'),
    ('claude-sonnet-5-6', 'Claude Sonnet 5.6', 'Sonnet'),
    ('gpt-6-2-sol', 'GPT-6.2 Sol', 'Sol'),
    ('claude-opus-5-6', 'Claude Opus 5.6', 'Opus'),
    ('gpt-6-3-astra', 'GPT-6.3 Astra', 'Astra'),
    ('claude-fable-5-2', 'Claude Fable 5.2', 'Fable'),
]
EFFORTS = ['Low', 'Medium', 'High', 'Xhigh', 'Max']

AA_PAGE = 'https://artificialanalysis.ai/models/{}'
CURSOR_SLUG = 'cursorbench'
CURSOR_PAGE = 'https://cursor.com/cursorbench'

# Levels: bands of the Intelligence Index, rounded as AA shows it. The upper
# bound is exclusive. Keep each boundary in a gap between measured scores, and
# set Frontier by the rule in openspec/specs/flo-delegate/spec.md.
BANDS = [('Light', 0, 30), ('Everyday', 30, 43), ('Strong', 43, 53),
         ('Advanced', 53, 56), ('Frontier', 56, 1000)]

INDEX = 'intelligenceIndex'
COST = 'intelligenceIndexCostPerTask.cost.total'


def cost(x):
    return f'${x:.3f}' if x < 0.01 else f'${x:.2f}'


def pct(x):
    return f'{x * 100:.0f}%'


def tokens(x):
    return f'{x / 1000:.0f}K' if x >= 10000 else f'{x / 1000:.1f}K'


# (heading, field, format, where it goes)
MEASURES = [
    ('Intelligence Index', INDEX, lambda x: f'{x:.0f}', 'models.md'),
    ('Cost per task', COST, cost, 'models.md'),
    ('Terminal-Bench 4.1', 'terminalBench41', pct, 'models.md'),
    ('FrontierCode-AA 2.0', 'frontiercode20', pct, 'models.md'),
    ('GDPval-AA', 'gdpval', lambda x: f'{x:.0f}', 'models.md'),
    ('AA-Briefcase', 'briefcaseBreakdown.overall.elo', lambda x: f'{x:.0f}', 'models.md'),
    ('Non-hallucination', 'omniscienceHallucinationRate', lambda x: pct(1 - x), 'models.md'),
    ('Output tokens per task', 'intelligenceIndexOutputTokensPerTask.output', tokens, 'model-evidence.md'),
    ('First answer token (s)', 'headline.timeToFirstAnswerToken', lambda x: f'{x:.0f}', 'model-evidence.md'),
    ('AutomationBench-AA', 'automationbenchPartialScore', pct, 'model-evidence.md'),
]


def find_browser(given):
    if given:
        return given
    for name in ('chrome-headless-shell', 'chromium', 'chromium-browser', 'google-chrome'):
        path = shutil.which(name)
        if path:
            return path
    sys.exit('No headless Chromium found: pass --browser PATH, or --pages DIR to reuse saved pages.')


def render(browser, url):
    run = subprocess.run(
        [browser, '--headless', '--no-sandbox', '--disable-gpu',
         '--virtual-time-budget=20000', '--dump-dom', url],
        capture_output=True, text=True, timeout=180)
    if run.returncode != 0 or len(run.stdout) < 10000:
        sys.exit(f'Rendering {url} failed: {run.stderr.strip()[:500]}')
    return run.stdout


def load(args, browser, slug, url):
    """A page's HTML: rendered, or read from --pages."""
    if args.pages:
        with open(os.path.join(args.pages, f'{slug}.html'), encoding='utf-8') as f:
            return f.read()
    page = render(browser, url)
    if args.save:
        os.makedirs(args.save, exist_ok=True)
        with open(os.path.join(args.save, f'{slug}.html'), 'w', encoding='utf-8') as f:
            f.write(page)
    return page


def enclosing_object(s, at):
    """The JSON object around position `at`, or None."""
    i, depth = at, 0
    while i > 0:
        if s[i] == '}':
            depth += 1
        elif s[i] == '{':
            if depth == 0:
                break
            depth -= 1
        i -= 1
    depth = 0
    for j in range(i, min(len(s), i + 400000)):
        if s[j] == '{':
            depth += 1
        elif s[j] == '}':
            depth -= 1
            if depth == 0:
                try:
                    return json.loads(s[i:j + 1])
                except ValueError:
                    return None
    return None


def flatten(x, path='', out=None):
    out = {} if out is None else out
    if isinstance(x, dict):
        for k, v in x.items():
            flatten(v, f'{path}.{k}' if path else k, out)
    elif isinstance(x, (int, float)) and not isinstance(x, bool):
        out[path] = x
    return out


def variants(page, display):
    """{effort: {field: number}} for one model, from its page."""
    s = page.replace('\\"', '"').replace('\\\\', '\\')
    name = re.compile(r'"name":"(' + re.escape(display) + r' \((' + '|'.join(EFFORTS) + r')[^"]*)"')
    found = {}
    for m in name.finditer(s):
        full, effort = m.group(1), m.group(2)
        if 'persistent' in full.lower():
            continue  # long-running modes stay out of the comparisons
        obj = enclosing_object(s, m.start())
        if obj is None:
            continue
        fields = found.setdefault(effort, {})
        for k, v in flatten(obj).items():
            fields.setdefault(k, v)  # first occurrence wins
    return found


def cursorbench(page):
    """{short name: {effort: (score, cost per task)}} from CursorBench's table."""
    names = {display.removeprefix('Claude '): short for _, display, short in MODELS}
    found = {short: {} for short in names.values()}
    for row in re.findall(r'<tr\b.*?</tr>', page, re.S):
        cells = [html.unescape(re.sub(r'<!--.*?-->|<[^>]+>', '', c)).strip()
                 for c in re.findall(r'<td\b.*?</td>', row, re.S)]
        if len(cells) < 4:
            continue
        m = re.fullmatch(r'(.+?) (Low|Medium|High|Extra High|Max)', cells[1])
        if m and m.group(1) in names:
            effort = m.group(2).replace('Extra High', 'Xhigh')
            found[names[m.group(1)]][effort] = (float(cells[2].rstrip('%')), float(cells[3].lstrip('$')))
    return found


def grid(title, where, rows):
    """Print a table of {short name: {effort: text}}, a dash where there's no result."""
    print(f'\n### {title} ({where})\n\n| Model | ' + ' | '.join(EFFORTS) + ' |\n|---|' + '---|' * len(EFFORTS))
    for short, cells in rows.items():
        print(f'| {short} | ' + ' | '.join(cells.get(e, '—') for e in EFFORTS) + ' |')


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n\n')[0])
    ap.add_argument('--browser', help='path to a headless Chromium')
    ap.add_argument('--pages', help='directory of pages saved as <slug>.html; read these instead of rendering')
    ap.add_argument('--save', help='directory to save rendered pages in, for --pages later')
    args = ap.parse_args()

    browser = None if args.pages else find_browser(args.browser)
    data = {}
    for slug, display, short in MODELS:
        data[short] = variants(load(args, browser, slug, AA_PAGE.format(slug)), display)
        missing = [e for e in EFFORTS if INDEX not in data[short].get(e, {})]
        if missing:
            print(f'warning: no Intelligence Index for {short} at {", ".join(missing)}', file=sys.stderr)

    cursor = cursorbench(load(args, browser, CURSOR_SLUG, CURSOR_PAGE))
    for short, by in cursor.items():
        missing = [e for e in EFFORTS if e not in by]
        if missing:
            print(f'warning: no CursorBench score for {short} at {", ".join(missing)}', file=sys.stderr)

    print('## Levels\n\n| Level | Model and effort, cheapest first |\n|---|---|')
    configs = [(short, e.lower(), r[INDEX], r[COST])
               for short, by in data.items() for e, r in by.items()
               if INDEX in r and COST in r]
    for level, lo, hi in BANDS:
        inside = sorted((c for c in configs if lo <= round(c[2]) < hi), key=lambda c: c[3])
        print(f'| {level} | ' + ', '.join(f'{s} {e} {cost(c)}' for s, e, _, c in inside) + ' |')
    print('\nIndex scores nearest each boundary (keep boundaries in the gaps):')
    scores = sorted(c[2] for c in configs)
    for _, lo, _ in BANDS[1:]:
        below = max((x for x in scores if round(x) < lo), default=None)
        above = min((x for x in scores if round(x) >= lo), default=None)
        print(f'- {lo}: {below:.1f} to {above:.1f}')

    for title, field, fmt, where in MEASURES:
        grid(title, where, {short: {e: fmt(r[field]) for e, r in by.items() if field in r}
                            for short, by in data.items()})
    # Scores are published to one decimal, so round halves up rather than to even.
    grid('CursorBench 4.1', 'models.md',
         {short: {e: f'{int(score + 0.5)}%' for e, (score, _) in by.items()} for short, by in cursor.items()})
    grid('CursorBench 4.1 cost per task', 'model-evidence.md',
         {short: {e: cost(c) for e, (_, c) in by.items()} for short, by in cursor.items()})


if __name__ == '__main__':
    main()
