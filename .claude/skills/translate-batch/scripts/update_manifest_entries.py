#!/usr/bin/env python3
"""Claude Code 用の入口。記録した SHA から原文を取得する処理は Codex と共有する。"""
import os
from pathlib import Path
import runpy


if __name__ == "__main__":
    shared = Path(__file__).resolve().parents[4] / ".agents/skills/translate-batch/scripts"
    os.environ["CODEX_TRANSLATION_MODEL"] = (
        os.environ.get("CLAUDE_TRANSLATION_MODEL") or os.environ.get("TRANSLATION_MODEL") or "claude"
    )
    runpy.run_path(str(shared / Path(__file__).name), run_name="__main__")
