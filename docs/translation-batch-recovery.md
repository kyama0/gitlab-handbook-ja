# バッチの復旧と既存 PR の引き継ぎ

[共通手順](translation-batch.md)から必要な節を参照する。

## 保留と追跡情報の修復

- `plan` は保留があると終了コード 1 を返す。生成された計画と表示された理由を確認する。履歴不足には `git -C upstream fetch origin main`、浅い clone なら `git -C upstream fetch --unshallow origin` を使う。作業開始前なら同じ SHA で `plan` を再実行する。各 SHA で同名、次に旧 `.html.md` を確認し、記録された原文が取れなければ未検証とする。作業ツリーで代用しない。
- `content/handbook/company/culture/songbook.md` は歌詞があるため翻訳せず、既存の stub を保つ。明示した保留と除外を除き、計画した全件を完了する。新規扱いの既訳は再翻訳しない。
- manifest の欠落・alias の修復は、通常の `track` とは分けて行う。修復前後のキーと件数、原文ハッシュを確認し、対象外の変更を混ぜない。既訳の `.md` と英語の `.html.md` の対応が確認できたら、記録済み SHA に基づく alias を追加する。現在の原文に差分があれば上流追従も必要。修復だけで追従済みと扱わない。
- 以下は Codex 用。Claude Code は `.claude/skills/translate-batch/scripts` と `CLAUDE_TRANSLATION_MODEL` を使う。モデルは各翻訳で実際に使ったものを指定する。`repair_manifest.py` は欠落全体を扱うため、影響範囲を確認する。

```bash
helpers=.agents/skills/translate-batch/scripts
python3 "$helpers/add_html_md_aliases.py" content/handbook/foo.html.md content/handbook/foo.md upstream/content/handbook/foo.html.md
CODEX_TRANSLATION_MODEL="$model" python3 "$helpers/update_manifest_entries.py" "$file"
CODEX_TRANSLATION_MODEL="$model" python3 "$helpers/repair_manifest.py"
```

修復を伴う場合は修復分を別途検証・コミットし、翻訳の計画を作り直す。PR 全体で 150 ファイル以内とし、修復分を含む manifest の増減を報告する。

## 作業の中断

`git status --short` と `context N --list` で進捗を確認する。5 分以上書き込みが止まっても、担当者が動いている間は別の担当者に同時に書かせない。停止・打ち切りを確認後、同じ計画で未処理部分だけを引き継ぐ。必要に応じて 1 ページずつ進め、グループが揃ってから `track` する。既に記録したページは再検証され、日時は維持される。書き込み途中に停止した場合は、訳文と manifest のずれを先に修復する。未完了のグループを含めて push しない。

## Hugo と CI

失敗したジョブのログを `gh run view <run-id> --log-failed` で確認する。Hugo のエラーは該当行の既訳・原文・ショートコード・HTML を比較する。公開データ不足なら `.github/workflows/app_ci.yml` の同期手順を確認する。必要な場合のみ、生成用の作業環境で次を実行する。

```bash
mkdir -p data/public
printf 'releases: []\n' > data/public/release_post_managers.yml
sed '/release_post_managers\.yml/d' upstream/scripts/sync-data.sh | bash
hugo --renderToMemory --quiet
```

## 既存 PR の引き継ぎとレビュー対応

1. `gh pr view <番号> --json headRefName,headRefOid,baseRefName,isDraft,comments,reviews` と、全ページの変更ファイル、レビュー、スレッドを確認する。既存 PR の修正は専用の新しいディレクトリで行い、作業中の clone や worktree を上書きしない。同じリポジトリの head ブランチなら次のように準備する。

   ```bash
   work=$(mktemp -d)
   git clone --branch "$branch" https://github.com/kyama0/gitlab-handbook-ja.git "$work"
   cd "$work"
   git fetch origin main
   git submodule update --init upstream
   npm ci
   ```

2. HEAD が確認済みの PR head と一致することを確かめる。`plan --pull` で同期しない。`git diff --name-only origin/main...HEAD -- content/handbook` と未コミットの対象を確認する。各訳文に記録した SHA の原文を `git -C upstream show <sha>:<原文パス>` で読み、上流追従なら旧 SHA とも比較する。新規翻訳・上流追従の不足分は translator と上記の helper で補完する。レビュー修正のみなら記録済みの SHA、初訳者、モデル、日時、原文ハッシュを維持する。
3. 競合時は head ブランチで `git merge origin/main --no-edit`。翻訳、manifest、submodule の整合性を手動で確認し、最新の有効な訳文とレビュー修正を保つ。日時だけで翻訳の新旧を決めない。
4. 翻訳の変更があれば `npm run check:translations -- --base origin/main <全対象の訳文パス…>`、全対象の原文と訳文の全文レビュー、修正箇所の再検証・再レビュー、Hugo ビルドを行う。全件が同じ対象 SHA なら `--target <SHA>` も付ける。古いブランチに検査コマンドがない場合は、最新 main のスクリプトを PR の作業ディレクトリから実行する。変更対象だけをコミットし、最新 head を確認して同じブランチに通常の push を行う。
5. レビュースレッドをすべて確認する。修正済みなら対応内容とコミット、対応不要なら原文の該当行や用語集などの根拠を返信し、解決を確認する。見解が未確定のものは解決扱いにしない。

```bash
gh api graphql --paginate -F number="$pr" -f query='
query($number:Int!, $endCursor:String) {
  repository(owner:"kyama0", name:"gitlab-handbook-ja") {
    pullRequest(number:$number) {
      reviewThreads(first:100, after:$endCursor) {
        nodes { id isResolved path comments(last:1) { nodes { body url } } }
        pageInfo { hasNextPage endCursor }
      }
    }
  }
}' --jq '.data.repository.pullRequest.reviewThreads.nodes[] | select(.isResolved == false)'
gh api graphql -f thread="$thread" -f body="$reply" -f query='
mutation($thread:ID!, $body:String!) {
  addPullRequestReviewThreadReply(input:{pullRequestReviewThreadId:$thread, body:$body}) { comment { url } }
}'
gh api graphql -f thread="$thread" -f query='
mutation($thread:ID!) { resolveReviewThread(input:{threadId:$thread}) { thread { isResolved } } }'
```

6. PR 本文の検証状況を更新する。draft は未完了部分を補完してからレビュー可能にする。対応後は `gh pr comment <番号> --body "@codex review"` で再レビューを依頼し、[PR 監視とマージ](translation-batch.md#pr-監視とマージ)に戻る。旧ブランチに監視コマンドがなければ最新 main の作業環境から実行できる。
