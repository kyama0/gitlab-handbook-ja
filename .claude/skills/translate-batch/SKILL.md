---
name: translate-batch
description: GitLab Handbook (handbook.gitlab.com) の英語原文を日本語に翻訳して `gitlab-handbook-ja` リポジトリに新しい batch PR を作成し、Codex レビュー対応とマージまでを自己完結で行う。upstream submodule で pending になっているファイルを translator サブエージェント経由で翻訳し、manifest を更新し、`translation/batch-YYYY-MM-DD-N` ブランチから `main` への PR として push する（base は常に `main`）。先生から「翻訳バッチを回して」「次の翻訳バッチを作って」「pending を消化して」「翻訳して PR 作って」など、新しい翻訳バッチ作業の指示が来たときに使う。
---

# GitLab Handbook 日本語翻訳バッチ

リポジトリルートの `AGENTS.md`、`CLAUDE.md` と、唯一の用語集 `.claude/translation-glossary.md` を確認する。**[共通手順](../../../docs/translation-batch.md)を読み、その手順で 1 バッチだけ実行する**。例外と既存 PR の引き継ぎ時のみ [復旧手順](../../../docs/translation-batch-recovery.md)の該当節も読む。

- 新規は最新の `origin/main` から `translation/batch-YYYY-MM-DD-N` を作成し、`npm run batch -- plan --pull` で対象を決める。更新を優先し、関連ファイル込みで 150 件以内。保留、旧 `.html.md` の alias、既存の変更を確認し、songbook は翻訳しない。対象ゼロなら Hugo ビルドを確認して終了する。
- 翻訳担当はグループごとに逐次起動する。`context` で原文を取得し、必要な文脈を確認して訳文を更新する。`track` に検証と追跡情報の記録を任せる。初訳者と manifest の既存キー順を維持する。
- 全対象を記録 SHA の原文全文と照合し、親が指摘を検討して修正・再検証・再レビューする。新規バッチではコミット前に `verify` と Hugo ビルドを実施し、更新した upstream pointer を同じコミットに含める。既存 PR は記録された SHA と head ブランチを保つ。
- PR の base は `main`。Codex / CodeRabbit の指摘に対応し、最新 head の CI 成功、Codex bot の 👍、未解決スレッドゼロ、CLEAN、MERGEABLE を確認してマージする。監視コマンドは自動マージしない。

## Claude Code の担当

- `Agent(subagent_type=translator)` で `.claude/agents/translator.md` を、`Agent(subagent_type=translation-reviewer)` で `.claude/agents/translation-reviewer.md` を使う。レビュー担当は読み取り専用。`model: inherit` では継承した実モデル名を記録する。
- 新規の初訳者は `claude`。`track` と `verify` に `--translator claude --model <実モデル名>` を付ける。モデル名が取得できない場合のみ `claude` と記録し PR に明記する。コミットには `Co-Authored-By: <実モデル名> <noreply@anthropic.com>` を添える。

## 報告

PR 番号と URL（対象ゼロならその旨）、更新・新規件数、manifest 増減、検証結果、レビュー対応件数と対応不要の理由、マージ状況を簡潔に報告する。保留・除外、修復、再起動、競合、未検証・未完了があれば理由と残作業を記す。
Slack 通知が有効な場合はマージ後に `mcp__claude_ai_Slack__slack_send_message` で `C0B3K9LTYHW`（#gitlab-handbook-ja）の `<@U0A6FDDNTME>` 宛に PR 番号・URL・Codex 対応の概要とマージ結果を伝える。
