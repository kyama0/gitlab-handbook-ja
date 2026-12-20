# Codex 翻訳の使用量の記録と比較

日次翻訳を実行するマシンで、依存関係をインストールしたリポジトリから次を実行します。

```bash
npm run --silent usage:translations -- report
npm run --silent usage:translations -- report --json
```

通常の表示は直近 14 回の明細と全期間の比較です。JSON では全実行の担当・モデル別内訳も取得できます。開始日は日本時間です。

## 数値の読み方

- 改善前と改善後で、それぞれ合計トークン数を全ページ数（更新＋新規）で割ります。非キャッシュ入力と出力も同じ方法で計算します。改善前比は `(改善後 ÷ 改善前 − 1) × 100` で、負の値が削減です。比較できるデータが揃うまで増減率は表示しません。
- 合計は入力と出力の和です。キャッシュ済みの入力は入力の内数、推論は出力の内数です。非キャッシュ入力は入力からキャッシュ済みの入力を引きます。トークン数から Pro の料金や利用枠の消費率は算出しません。
- 比較には、確定した完了済みの新規バッチだけを使います。引き継ぎ、対象ゼロ、未完了、暫定、欠測の回は明細に残します。新規と既訳の比率、文章量、モデル、レビュー修正の量でも値が動くため、複数回の傾向と内訳を確認してください。

## いつ記録されるか

[日次プロンプト](../.agents/prompts/translate-batch.md) と [Codex スキル](../.agents/skills/translate-batch/SKILL.md) の両方から同じ手順を使います。親が元の worktree で開始と終了を記録します。実行日時や作業ディレクトリが同じでも、別のターンは合算しません。

```bash
npm run --silent usage:translations -- start
# 作業後、該当する終了コマンドを 1 つだけ実行する。番号と件数は実際の値を使う
npm run --silent usage:translations -- finish --kind batch --pr 123 --updated 8 --new 2
npm run --silent usage:translations -- finish --kind handoff --pr 124 --updated 2 --new 0
npm run --silent usage:translations -- finish --kind noop
npm run --silent usage:translations -- finish --kind batch --updated 3 --new 0 --incomplete
```

`finish` の時点では親の最終回答がまだログにないため、当日の値は暫定です。次の `start` または `report` が最終回答まで含めて再集計します。同一ターンでコマンドを繰り返しても 1 件です。途中終了で `finish` がなくても、開始記録は未完了として残ります。

過去の比較用データは、対象の親スレッドと翻訳ターンを確認し、PR で実際に更新・新規作成したページ数を指定して取り込めます。対象の PR、担当、モデル構成が比較に適しているか確認してください。

```bash
npm run --silent usage:translations -- baseline --thread "$THREAD_ID" --turn "$TURN_ID" --pr "$PR" --updated "$UPDATED" --new "$NEW"
```

## データの範囲と保存先

- `CODEX_THREAD_ID`（未設定時は `CODEX_SESSION_ID`）で親を特定し、`$CODEX_HOME`（既定は `~/.codex`）の `sessions` と `archived_sessions` にあるローカルの JSONL を読みます。親とその配下の `root_turn_id` が一致する `token_usage_record` を応答 ID ごとに 1 回だけ集計します。別ターンの会話、GitHub 側のレビュー、CI、Claude Code の使用量は含みません。
- ターン別の累積値と突き合わせ、担当のログ不足や中断を検出した場合は欠測とします。利用できないログや未知の形式を 0 トークンとして比較しません。ローカルログが読めないときも翻訳とレビューは通常どおり進めます。
- 保存先は `${XDG_STATE_HOME:-$HOME/.local/state}/gitlab-handbook-ja/translation-usage/`。ターンごとに権限 `0600` の JSON ファイルを作り、再集計用の ID、開始日時、PR 番号、実行区分、件数、完了・計測状態、担当・モデル別の集計だけを保存します。会話やファイルの本文は複製しません。Git 管理や外部送信は行いません。実行マシンやユーザーが異なる場合、履歴は別になります。
