#!/usr/bin/env python3
"""upstream に `*.html.md` があるが翻訳側が `.md` で存在する場合、manifest に
upstream パスをキーとする alias entry を追加して `sync:upstream` の `[new]` を消す。
content path フィールド (`path`) は `.md` のままにする。

Codex と同じ 3 引数の組を渡す。従来の MAPPINGS も引数省略時に使用できる。
"""
from pathlib import Path
import runpy
import sys

MAPPINGS = [
    # ('content/handbook/<...>.html.md',
    #  'content/handbook/<...>.md',
    #  'upstream/content/handbook/<...>.html.md'),
]


if __name__ == "__main__":
    shared = Path(__file__).resolve().parents[4] / ".agents/skills/translate-batch/scripts"
    if len(sys.argv) == 1:
        sys.argv.extend(item for mapping in MAPPINGS for item in mapping)
    runpy.run_path(str(shared / Path(__file__).name), run_name="__main__")
