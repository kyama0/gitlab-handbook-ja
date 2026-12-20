---
name: translate-batch
description: GitLab Handbook (handbook.gitlab.com) の英語原文を日本語に翻訳して `gitlab-handbook-ja` リポジトリに新しい batch PR を作成し、Codex/CodeRabbit レビュー対応とマージまでを自己完結で行う Codex workflow。upstream submodule で pending になっているファイルを Codex の translator custom agent 経由で翻訳し、manifest を更新し、`translation/batch-YYYY-MM-DD-N` ブランチから `main` への PR として push する（base は常に `main`）。ユーザーから「翻訳バッチを回して」「次の翻訳バッチを作って」「pending を消化して」「翻訳して PR 作って」など、新しい翻訳バッチ作業の指示が来たときに使う。
---

# GitLab Handbook 日本語翻訳バッチ（Codex）

リポジトリルートの `AGENTS.md`、`CLAUDE.md` と、唯一の用語集 `.claude/translation-glossary.md` を確認する。**[共通手順](../../../docs/translation-batch.md)を読み、その手順で 1 バッチだけ実行する**。例外と既存 PR の引き継ぎ時のみ [復旧手順](../../../docs/translation-batch-recovery.md)の該当節も読む。

- 新規は最新の `origin/main` から `translation/batch-YYYY-MM-DD-N` を作成し、`npm run batch -- plan --pull` で対象を決める。更新を優先し、関連ファイル込みで 150 件以内。保留、旧 `.html.md` の alias、既存の変更を確認し、songbook は翻訳しない。対象ゼロなら Hugo ビルドを確認して終了する。
- 翻訳担当はグループごとに逐次起動する。`context` で原文を取得し、必要な文脈を確認して訳文を更新する。`track` に検証と追跡情報の記録を任せる。初訳者と manifest の既存キー順を維持する。
- 全対象を記録 SHA の原文全文と照合し、親が指摘を検討して修正・再検証・再レビューする。新規バッチではコミット前に `verify` と Hugo ビルドを実施し、更新した upstream pointer を同じコミットに含める。既存 PR は記録された SHA と head ブランチを保つ。
- PR の base は `main`。Codex / CodeRabbit の指摘に対応し、最新 head の CI 成功、Codex bot の 👍、未解決スレッドゼロ、CLEAN、MERGEABLE を確認してマージする。監視コマンドは自動マージしない。

## 使用量の記録

- 親だけが元の worktree で、開始時に `npm run --silent usage:translations -- start` を 1 回実行する。`node_modules` がなければ先に `npm ci`。前回までの確定値と改善前比が表示される。
- 最終報告直前に `npm run --silent usage:translations -- finish --kind batch --pr <番号> --updated <更新数> --new <新規数>`。引き継ぎなら `--kind handoff` と今回の作業件数を使う。対象ゼロなら `finish --kind noop`。未完了のときは `--incomplete` を追加し、未作成の PR 番号は省く。
- 本人向けの報告に今回の暫定トークン数、ページ当たりの値、前回までの改善前比があれば添える。計測失敗・欠測時はその旨を明示し、翻訳を止めない。利用量やログはコミット・PR・外部通知に含めない。[集計方法](../../../docs/translation-usage.md)

## Codex の担当

- 実翻訳は `.codex/agents/translator.toml` の `translator`、ローカルレビューは `.codex/agents/translation-reviewer.toml` の読み取り専用 `translation-reviewer` に委譲する。どちらも effort は high。翻訳モデルは呼び出し元の指定を守り、指定モデルを起動できないときに無断で変更しない。Claude Code は呼び出さない。
- 可能なら `fork_turns="none"` で起動し、グループ番号と作業条件だけを渡す。新規の初訳者は `codex`。`track` と `verify` に `--translator codex --model <実モデル名>` を付ける。モデル名が取得できない場合のみ `codex` と記録し PR に明記する。
- エージェントが使えず、呼び出し元が代行を許容する場合は親が同じ規約で翻訳と独立したレビューを行い、代行範囲を報告する。

## 報告

PR 番号と URL（対象ゼロならその旨）、更新・新規件数、manifest 増減、検証結果、レビュー対応件数と対応不要の理由、マージ状況を簡潔に報告する。保留・除外、修復、再起動、競合、未検証・未完了があれば理由と残作業を記す。
Slack 通知の依頼がある場合はマージ後に `#gitlab-handbook-ja` に概要を通知する。コネクタがなければ未実施と記す。
