# GitLab Handbook 非公式日本語訳

[GitLab Handbook](https://handbook.gitlab.com/) のコミュニティによる非公式日本語訳プロジェクトです。GitLab Inc. とは関係ありません。

**This is an unofficial community translation. Not affiliated with, endorsed by, or sponsored by GitLab Inc.**

## ライセンスと出典

- 原文: <https://handbook.gitlab.com/>
- 原文ライセンス: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- 本リポジトリの翻訳物も同じく [CC BY-SA 4.0](./LICENSE) で配布します
- 出典と変更点の開示については [NOTICE](./NOTICE) を参照

GitLab のロゴ、タヌキマスコット、ブランドカラーは GitLab Inc. の商標であり、本プロジェクトでは使用しません。

## 技術スタック

- [Hugo](https://gohugo.io/) (extended 0.151.0) — 静的サイト生成。upstream と同じテーマ ([docsy](https://www.docsy.dev/) v0.12.0 + [docsy-gitlab](https://gitlab.com/gitlab-com/content-sites/docsy-gitlab) v0.3.67) を Hugo Modules で参照
- Cloudflare Pages — ホスティング (direct-upload)
- Cloudflare R2 — 画像配信
- AI 翻訳・レビュー補助 — Codex の repo skill / custom agent、または Claude Code の `translator` サブエージェントを使用

## ディレクトリ構成

```text
upstream/              本家 handbook を git submodule として配置（英語原文）
content/handbook/      翻訳済み Markdown（upstream と同じパス・同じファイル名で 1:1 対応）
config/_default/       Hugo サイト設定（upstream config を JA 化したもの）
layouts/
  _shortcodes/         upstream 由来のショートコードテンプレート（64 files）
  _partials/           upstream 由来のパーシャル（15 files）
  home.html / index.redirects   upstream 由来のトップレイアウト
assets/
  includes/            {{% include %}} ショートコードのソース（upstream/assets から取り込み）
  csv/, icons/, …      その他 upstream アセット
data/                  upstream の data ファイル一式（misused_terms, navigation, toc 等）
static/                サイト直下に配信する静的ファイル（robots.txt 等）
go.mod / go.sum        Hugo Modules の依存定義
scripts/
  sync-upstream.ts        本家の最新を取り込み、翻訳対象を検出
  upload-images-r2.ts     参照画像を R2 へ同期
  check-staleness.ts      原文更新に追随できていない翻訳を列挙
  check-translations.ts   指定した訳文の構造、リンク、追跡情報を記録済みの原文と照合
  restore-shortcodes.ts   旧 transform-shortcodes が HTML 化したショートコードを {{< … >}} に逆変換（移行用ユーティリティ）
.agents/
  skills/translate-batch/ Codex 用の翻訳バッチ workflow
.codex/
  config.toml             Codex の repo-scoped 設定
  agents/                 Codex 用 custom agent（translator / translation-reviewer）
.claude/
  agents/                 Claude Code 用エージェント定義
  skills/                 Claude Code 用 workflow
  translation-glossary.md Codex / Claude Code 共通の翻訳用語集
translation-state/
  manifest.json           {path, upstream_sha, translated_at, model, input_hash} の台帳
  phase2-retranslate.txt  再翻訳が必要なファイルの追跡キュー
infra/                  Terraform で Cloudflare (Pages / R2 / DNS) を管理
```

## セットアップ

[asdf](https://asdf-vm.com/) を使うと `.tool-versions` で Hugo / Go / Node を一括で揃えられます。

```bash
# 依存関係 (postcss/autoprefixer は Hugo の docsy CSS パイプラインで使用)
npm install

# 本家 handbook を submodule として追加（初回のみ）
git submodule update --init --recursive

# Hugo Modules を解決
hugo mod get

# 開発サーバ (http://localhost:1313)
hugo server --renderToMemory

# 本番ビルド
hugo --minify
```

ビルド成果物は `public/` に出力されます。

## 翻訳ワークフロー

日次翻訳は [共通手順](docs/translation-batch.md) に従います。新規バッチは最新の `origin/main` からブランチを作り、作業ツリーと submodule を確認してから開始します。

```bash
npm run batch -- plan --pull             # 同期と対象選定。同期済みなら --pull を省略
npm run --silent batch -- context 1      # 更新の前後 5 行付き原文差分、新規の原文全文
# 1 番のグループを翻訳後、実際に使ったモデル名を指定
npm run batch -- track 1 --translator codex --model "$model"
# グループごとに翻訳・検証・全文レビューを繰り返し、最後に全件を検証
npm run batch -- verify --translator codex --model "$model"
hugo --renderToMemory --quiet
```

`plan` は対象を `.cache/translation-batch/` に保存します。`track` は訳文と追跡情報の候補を検査し、グループ全体の合格後に追跡情報と manifest を書き込みます。本文の更新と意味の確認は翻訳担当とレビュー担当が行います。`verify` はコミット前に実行してください。既存 PR の引き継ぎには [復旧手順](docs/translation-batch-recovery.md) を使います。

### 日次翻訳のトークン使用量

Codex の翻訳バッチは、親、翻訳担当、ローカルレビュー担当のトークン数を実行環境に保存します。`npm run --silent usage:translations -- report` で前回分を確定し、改善前後の 1 ページ当たりの合計、非キャッシュ入力、出力を比較できます。保存先や比較対象は [使用量の記録と比較](docs/translation-usage.md) を参照してください。

### 個別に同期・確認する場合

```bash
# 1. 本家の最新を pull
npm run sync:upstream

# 2. 差分を翻訳
#    Codex: .agents/skills/translate-batch/SKILL.md と .codex/agents/translator.toml を使用
#    Claude Code: .claude/agents/translator.md を使用

# 3. 画像を R2 へ同期
npm run upload:images

# 4. 古くなった翻訳を洗い出す
npm run check:staleness
```

翻訳規約は [`.claude/translation-glossary.md`](.claude/translation-glossary.md) を唯一の用語集として扱います。Codex では [`.agents/skills/translate-batch/SKILL.md`](.agents/skills/translate-batch/SKILL.md) と [`.codex/agents/translator.toml`](.codex/agents/translator.toml)、Claude Code では [`.claude/agents/translator.md`](.claude/agents/translator.md) を参照してください。レビュー観点は Codex の [`.codex/agents/translation-reviewer.toml`](.codex/agents/translation-reviewer.toml) と Claude Code の [`.claude/agents/translation-reviewer.md`](.claude/agents/translation-reviewer.md) にあります。

### 翻訳の検証

訳文と manifest を更新したら、変更した訳文のパスをまとめて指定します。Node.js、`npm ci` で入る依存パッケージ、Hugo、各訳文の `upstream_sha` とその変更履歴を含む upstream サブモジュールが必要です。

```bash
npm run check:translations -- content/handbook/about/style-guide.md content/handbook/company/amas.md
hugo --renderToMemory --quiet
```

`check:translations` は各訳文の `upstream_sha` 時点の原文を読み、一時ディレクトリで両言語の Markdown を Hugo で変換します。`--target <40 桁の SHA>` を指定すると、全件の記録 SHA が一致することも確認し、指定した版の英語ページからの見出しリンクを検査に加えます。サブモジュールや manifest は変更しません。要確認または未検証のページがあれば終了コード 1 を返します。

- 見出し階層、リスト、引用、表、コードブロック、リンク先、画像パス、ショートコードの引数を比較します。読者向けのラベルは翻訳できます。既存の include 省略はパスで照合します。
- 本文に直接書かれた URL の末尾に括弧などが続く場合は、原文の URL をそのまま使って訳文で `<https://example.org/guide/>` のように範囲を明示できます。自動リンクの判定が異なるときは、原文の一時コピーでも範囲を明示して Hugo で再照合します。リンク先と出現回数を確認し、明示されたリンクの URL から記号を削ることはありません。
- 対象ページ内のリンクと、他の訳文から対象ページへの Markdown・HTML リンクを調べます。原文で有効な見出し ID が訳文で失われた場合は、対応する見出しに原文の ID を明示します（例 `## 関連リソース {#related-resources}`）。原文から壊れているリンクは変更しません。
- 原文の SHA-256、最終更新日時、フロントマター、manifest、初訳者を確認します。初訳者の比較元は通常 `HEAD` です。コミット後の PR レビューでは `npm run check:translations -- --base origin/main <訳文パス...>` とします。

この比較ではショートコードを実行しません。動的な表示やリンクはサイト全体のビルドと実際の出力で確認し、意味や文体、例外の妥当性は翻訳レビューで確認します。検証コマンド自体のテストは `npm run test:translations` です。

## GitHub Actions の依存関係更新

Workflow の `uses:` には `actions/checkout@v7.0.1` のような完全なバージョンタグを指定し、実行するコミット SHA と間接依存は [`.github/workflows/actions.lock`](.github/workflows/actions.lock) で固定します。ロックファイルは [GitHub 公式の `gh-actions-lock`](https://github.com/github/gh-actions-lock) で生成し、手動編集しません。

```bash
# 初回のみ: GitHub CLI で認証し、拡張機能をインストール
gh auth login
gh extension install github/gh-actions-lock --pin v0.4.0

# Workflow の追加・削除や uses: の変更後に実行
gh actions-lock

# ロックファイルの整合性と参照元を検証
gh actions-lock --verify
```

Workflow と `actions.lock` は同じコミットに含めます。ネットワークなしで参照の網羅性だけを確認する場合は `gh actions-lock --verify-local` を使えます。PR の `Verify Actions Lockfile` が `--verify` で検証します。

Dependabot は既存の週次スケジュールと 7 日間の cooldown に従って更新し、Workflow のバージョンと対応するロックファイルのエントリを同じ PR で更新します。レビューでは `commit` の変更を実行コードの変更として確認し、`owner_id` / `repo_id` の変更があれば参照先リポジトリの変更理由も確認します。

## デプロイ

`main` への push で Cloudflare Pages に自動デプロイされます ([`.github/workflows/app_deploy.yml`](.github/workflows/app_deploy.yml))。GitHub Actions が `hugo --minify` と Pagefind で `public/` を生成し、`cloudflare/wrangler-action` が direct-upload します。

参照画像の R2 同期は最大 16 件の並列処理で行います。大規模サイトのサイドバーツリーはハッシュ付き JSON ファイルとして共有し、各ページへの重複埋め込みを避けて、ビルド・検索インデックス作成・送信の処理量を減らしています。共通ファイルの取得前や取得失敗時も、ページに埋め込んだ上位リンクを利用できます。

## 環境変数

| 変数 | 用途 |
| --- | --- |
| `AWS_ACCESS_KEY_ID` | R2 の S3 互換 access key (Terraform backend と画像 upload で共用) |
| `AWS_SECRET_ACCESS_KEY` | R2 の S3 互換 secret key (同上) |
| `CLOUDFLARE_ACCOUNT_ID` | R2 エンドポイント URL の組み立てに使用 (`<account>.r2.cloudflarestorage.com`) |
| `CLOUDFLARE_API_TOKEN` | Terraform で Cloudflare リソースを操作するための API token |
| `R2_BUCKET` | 画像バケット名 (例: `gitlab-handbook-ja-images`) |
| `SITE_URL` | 本番サイト URL（Hugo の `baseURL` を上書き） |
