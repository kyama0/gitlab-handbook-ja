---
title: "AI 支援開発プレイブック"
description: "研究開発全体での AI 支援開発の実践的なプレイブック — 自律レベル、ハーネスフレームワーク、成熟度評価、効率化テクニック。"
upstream_path: /handbook/engineering/workflow/ai-assisted-development/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
lastmod: "2026-12-09T13:43:17+02:00"
translated_at: "2026-12-12T08:27:14+09:00"
translator: codex
stale: false
---

このプレイブックはすべての R&D チームに AI コーディングエージェントと作業するための共有フレームワークを提供します。準備状況の評価方法、整備すべきインフラ、エージェント支援ワークフローを最大限に活用する方法をカバーします。

FY28（2027 年 2 月）から、すべてのエンジニアは時間のかかる作業をひとまとまりにしてエージェントに委任し、手作業での編集は例外となります。このプレイブックは、各チームがそこに至るための手引きです。組織全体で一貫した方法で作業できるよう、すべてのチームが用いる実践方法を示します。

## 全体像 {#how-it-fits-together}

このプレイブックのコンポーネントは再現可能なワークフローループに接続されます:

```mermaid
flowchart LR
    Issue["Fetch issue\n+ requirements"] --> Brainstorm["Collaborate\non plan"]
    Brainstorm --> Spec["Write\ntech spec"]
    Spec --> Implement["Agent\nimplements"]
    Implement --> Verify["Automated\nverification\n(CI + tests)"]
    Verify -- Fails --> Implement
    Verify -- Passes --> Review["Adversarial\nreview"]
    Review -- Issues found --> Implement
    Review -- Clean --> MR["Open MR"]
    MR --> GC["Garbage\ncollection"]
    GC --> Issue
```

GitLab Duo 固有のプラクティスについては [Duo-First Development](/handbook/engineering/workflow/duo-first-development/)を参照してください。ツールのセットアップとヒントについては [AI in Developer Experience](/handbook/engineering/infrastructure-platforms/developer-experience/ai/)と [AI at GitLab Tips](/handbook/tools-and-tips/ai/)を参照してください。

## コア原則 {#core-principles}

GitLab でエージェントを使って本番コードを出荷したチームからの 5 つのルールです（[社内事例](#internal-examples)参照）:

1. **すべての機能の前に失敗するテスト。** 失敗するテストなしにエージェントにタスクを与えないでください。テストはエージェントの「完了」を定義し、CI での回帰を捕捉します。
2. **プロンプトではなく環境を修正する。** エージェントが悪いコードを生成した場合、より良いプロンプトを書かないでください。リントルール、テスト、またはドキュメントを追加してください。環境の修正はセッションをまたいで持続します。プロンプトは持続しません。
3. **制約は乗数。** 1 つの CI ゲートはプロンプト命令の 1000 行よりも多くのバグを捕捉します。ルールは自然言語ではなく CI にエンコードしてください。
4. **リポジトリが唯一の真実の源。** アーキテクチャの決定、品質基準、コーディング規約はエージェント（と人間）が読めるリポジトリに属します。Slack や Google Doc ではありません。
5. **エージェントにあなたの考えを問い直すよう依頼してください。** エージェントはデフォルトで同意的です。計画の欠陥を見つけ、実装前に不明点を質問し、アプローチが間違っているように見える場合は指摘するよう明示的に指示してください。命令を実行するだけのエージェントは、反論するエージェントより価値が低いです。毎回のセッションで適用されるよう、これを Skills や AGENTS.md にエンコードしてください。

## 自律レベル {#autonomy-levels}

すべてのリポジトリが同じレベルの AI 関与に準備できているわけではありません。この 5 つのレベルは、オートコンプリートから自律エージェントへの段階的な進行を説明します。

| レベル | 名前 | 人間が行うこと | エージェントが行うこと |
|---|---|---|---|
| 1 | **ベースライン** | すべてを書く | オートコンプリートの提案 |
| 2 | **ペア** | 設計とレビュー | コードを書く |
| 3 | **コンダクター** | タイトなフィードバックループで操縦 | 単一のタスクをエンドツーエンドで実行 |
| 4 | **オーケストレーター** | 複数の非同期エージェントを管理 | 並行ワークストリームを実行 |
| 5 | **ハーネス** | アーキテクチャと品質基準を設定 | 他のすべて |

必要な基盤を整えずにレベル 4 や 5 に進むと、出力の信頼性が低下し、技術的負債が増えます。[成熟度グリッド](#maturity-self-assessment)でまだレベル 2 に達していないチームは、FY28 までに作業を丸ごとエージェントに委任できるよう、まずグリッドに示した項目の整備に取り組んでください。

```mermaid
flowchart LR
    L1["1 · Baseline"] --> L2["2 · Pair"]
    L2 --> L3["3 · Conductor"]
    L3 --> L4["4 · Orchestrator"]
    L4 --> L5["5 · Harness"]
    Grid["Maturity grid:\ninvest in CI, context,\ntests, review practice"] -.-> L1
```

## ハーネス {#the-harness}

エージェントが信頼性の高い出力を生成するための 3 つのコンポーネント。これらはループを形成します: コンテキストがエージェントに供給され、制約が出力を検証し、ガベージコレクションがセッション間でリポジトリの健全性を維持します。

```mermaid
flowchart TD
    Human["Human sets intent"] --> Agent["Agent writes code"]
    Context["Context\nAGENTS.md + Skills"] -.->|loaded at\nsession start| Agent
    Agent --> CI{"CI Pipeline\n(Constraints)"}
    CI -- Fail --> Agent
    CI -- Pass --> Review["Independent review"]
    Review -- Changes needed --> Agent
    Review -- Approved --> Merge["Merge"]
    Merge --> GC["Garbage Collection\nTODO scan + coverage check + doc sync"]
    GC -.->|automated\nweekly| Repo["Repository"]
```

### 1. 制約 — プロンプトではなく CI で強制する {#1-constraints--enforce-in-ci-not-in-prompts}

プロンプトは提案です。CI はゲートです。エージェントがルールを破ってもパイプラインを通過できるなら、そのルールは存在しません。

| 強制すべきもの | 例 |
|---|---|
| レイヤー境界 | `app/models/` が `app/controllers/` からインポートする場合に失敗する構造テスト |
| 禁止されたパターン | 処理本体が空の `rescue => e` を禁止するカスタム RuboCop cop |
| API スキーマ | OpenAPI スペックに対してリクエスト/レスポンス形状を検証するコントラクトテスト |
| テスト数 | `skip-test-count-check` ラベルなしでテスト数が減少した場合に失敗する CI ジョブ |
| シークレットと依存関係 | マージ前にシークレット検出 + 依存関係スキャンが必須 |
| ドメイン固有のレビュー | ドメインにスコープされた `fileFilters` を持つ `.gitlab/duo/mr-review-instructions.yaml`、特にセキュリティレビュー |

**MR レビュー指示**により、すべてのマージリクエストで Duo が強制するドメインルールをコード化できます。`.gitlab/duo/mr-review-instructions.yaml` にルールを定義し、`fileFilters` で特定のファイルパスにスコープを絞ると、Duo がすべての MR をそれに対してチェックします。完全なセットアップについては [MR レビュー指示での標準のコード化](/handbook/engineering/infrastructure-platforms/developer-experience/ai/#codifying-standards-with-mr-review-instructions)を参照してください。

**テスト数ガード**はエージェントがテストを削除して合格させる（既知の失敗モード）ことを防ぎます。最小限の CI ジョブ:

```yaml
test-count-guard:
  stage: verify
  script:
    - TEST_COUNT=$(grep -c "^--- PASS\|^--- FAIL" test-output.txt)
    - |
      if [ -f test-count-baseline.txt ]; then
        BASELINE=$(cat test-count-baseline.txt)
        if [ "$TEST_COUNT" -lt "$BASELINE" ]; then
          echo "Test count decreased from $BASELINE to $TEST_COUNT"
          exit 1
        fi
      fi
```

### 2. コンテキスト — 3 層構造、リポジトリが真実の源 {#2-context--three-layers-repo-is-source-of-truth}

エージェントはタイピングを開始する前にプロジェクトを理解していると、よりパフォーマンスが向上します。3 層のコンテキスト階層を設定してください:

| 層 | ファイル | 含めるもの |
|---|---|---|
| グローバル | `~/.claude/CLAUDE.md` | 約 20 行: 好みのスタイル、グローバルの「やってはいけない」ルール |
| プロジェクト | リポジトリルートの `AGENTS.md` | ビルド/テスト/リントコマンド、リポジトリ構造、規約、変更禁止ファイル |
| モジュール | サブディレクトリの `AGENTS.md` | パッケージ固有のルール（控えめに使用） |

**`AGENTS.md` の例:**

```markdown
# Commands
- Run all tests: `bundle exec rspec`
- Run single test: `bundle exec rspec spec/path/to_spec.rb`
- Lint: `bundle exec rubocop -A`

# Repo structure
- Feature code: `app/`
- Specs mirror app structure in `spec/`
- Shared test helpers: `spec/support/`
- Database migrations: `db/migrate/` — never modify without explicit ask

# Conventions
- Prefer keyword arguments for methods with 3+ parameters
- All new endpoints need request specs
- Branch naming: `<type>/<issue-id>-short-description`

# Off limits
- Do not modify `.gitlab-ci.yml` without checking with the team
- Do not change files in `db/migrate/` unless explicitly asked
- Do not commit code with `binding.pry` or `debugger` statements
```

GitLab Duo Chat とほとんどの主要な AI ツール（[Cursor、Copilot、Windsurf、Codex](https://agents.md/)）は `AGENTS.md` をネイティブに読みます。セットアップの詳細については [CLAUDE.md と AGENTS.md でリポジトリにコンテキストを焼き込む](/handbook/engineering/infrastructure-platforms/developer-experience/ai/#baking-context-into-repositories-with-claudemd-and-agentsmd)を参照してください。GitLab プロジェクトでは、`.ai/agents.md` がルートファイルとして存在します。

**Skills** はリポジトリに保存された再利用可能なエージェントタスクです — 名前、説明、手順を持つ小さな Markdown ファイルです。繰り返し可能なワークフローに使用してください:

```markdown
---
name: review-mr
description: Use this when asked to review a merge request
---
1. Read the MR diff using `glab mr diff <id>`
2. Check for: missing tests, silent error swallowing, n+1 queries
3. Write findings as MR comments using `glab mr comment <id>`
```

### 3. ガベージコレクション — メンテナンスを自動化する {#3-garbage-collection--automate-maintenance}

AI で生成されたコードは他のコードと同様に腐敗を蓄積します。クリーンアップを自動化してください:

| 何を | どのように | 頻度 |
|---|---|---|
| 古い TODO/FIXME | 未解決の TODO をスキャンして Issue を開く CI ジョブ | 毎週 |
| テストカバレッジのドリフト | カバレッジが低下した場合の MR コメント警告 | すべての MR |
| ドキュメントの新鮮さ | ドキュメントの最終更新日と関連コードの変更を比較 | 毎週 |
| 依存関係の更新 | Renovate または Dependabot | 毎週 |
| ドキュメントの収束 | ドキュメントとコードの差分を取って修正を提出するエージェントループ（"Ralph パターン"） | 毎週 |

### AI 支援リポジトリのテストパターン {#testing-patterns-for-ai-assisted-repos}

エージェントがコードを書く場合に特に重要な 2 つのテストパターン:

**キャラクタリゼーションテスト**はリファクタリング前に既存の動作をラップします。エージェントに今日のコードの動作をキャプチャするテストを生成するよう依頼し、それをレビューしてコミットします。これでエージェントは安全にリファクタリングできます — 動作の変更はすべて CI で失敗します。

```ruby
# Before refactoring a service, lock down its current behavior
RSpec.describe MyService do
  it "returns the expected response for a standard input" do
    result = described_class.new(user).execute
    expect(result.status).to eq(:success)
    expect(result.payload).to match(a_hash_including(id: user.id, role: "developer"))
  end

  it "returns an error for an invalid input" do
    result = described_class.new(nil).execute
    expect(result.status).to eq(:error)
    expect(result.message).to include("must be present")
  end
end
```

**ゴールデンフィクスチャテスト**は既知の良い出力をフィクスチャファイルとしてコミットし、それと比較します。API レスポンス、シリアライズされたデータ、安定したままであるべき出力に有用です:

```ruby
RSpec.describe "GET /api/v4/projects/:id" do
  it "matches the expected response shape" do
    get api("/projects/#{project.id}", user)

    expect(response).to have_gitlab_http_status(:ok)
    expect(json_response).to match_snapshot("project_response")
  end
end
```

Go サービスでは、出力が意図的に変更された場合にゴールデンファイルを再生成する `-update` フラグが一般的なパターンです。

## レビューとリスク {#review-and-risk}

必要なレビューの程度は変更ごとのリスクに応じて決まります。[コードレビューガイドライン](/handbook/engineering/workflow/code-review/#risk-based-review)では、次の 3 段階を定めています。

- **低リスク：** 人間によるレビューは不要です。GitLab Duo の指摘に対応し、必須チェックをすべて通過すると、変更がマージされます。
- **中リスク：** 人間のレビュアーが 1 人必要です。
- **高リスク：** 独立した 2 人目の人間のレビュアーが必要です。高リスクの変更には、データベーススキーマの変更と、認証、認可、請求、シークレット、顧客データ、公開 API の契約に関する重大な変更が含まれます。

前述のワークフローで問題点を積極的に探すレビューは、すべてのリスク区分に適用されます。[エージェントによるレビューの要件](/handbook/engineering/workflow/code-review/#maintainer)が更新されるまでは、どのリスク区分でも、自分で書いた変更やエージェントに指示して書かせた変更を自分で承認することはできません。エージェントに指示を出したエンジニアは、その変更のレビュアーを務めることはできません。

## 成熟度の自己評価 {#maturity-self-assessment}

各観点でリポジトリを評価し、FY28 までに何を改善する必要があるかを明らかにしてください。作業を丸ごとエージェントに委任するための基準は、4 つの観点すべてでレベル 2 に達することです。

| 次元 | Level 0 — 準備未完了 | Level 1 — 基本 | Level 2 — 安定 | Level 3 — 最適化 |
|---|---|---|---|---|
| **CI と制約** | CI パイプラインなし | CI はあるがカスタムルールなし | リンター + シークレット検出 + 依存スキャンを強制 | カスタムルール、テスト数ガード、コントラクトテスト |
| **コンテキストとドキュメント** | AGENTS.md なし | AGENTS.md はあるが曖昧 | AGENTS.md + ARCHITECTURE.md | 3 層階層 + DECISIONS.md + モジュールドキュメント |
| **テストの深さ** | 意味のあるカバレッジなし | ユニットテストはある | 統合 + スナップショットテスト + ゴールデンフィクスチャ | キャラクタリゼーションテスト + テスト数ガード + コントラクトテスト |
| **レビュープラクティス** | レビューの強制なし | コードレビューは必須だがアドホック | CODEOWNERS + レビュアーチェックリスト | CI での AI レビュー + 作者とレビュアーの分離 |

## 作業の測定 {#measuring-the-work}

チームは、エージェントの支援を受けた作業を、組織の他の作業と同じデリバリー指標で追跡します。これらの指標で測るのはチームの作業能力と仕事の流れであり、個人の成果ではありません。

- 週あたりのマージ済み MR 数をチームで開発に携わる人数で割った値と、MR のサイクルタイム。
- レビューのサイクルタイム。エンジニアリングの目標である 24 時間以内を基準にします。
- チームの変更に起因するリバートと本番インシデント。
- チームごとの AI 利用額。エージェントの利用コストを成果と同じ場所で確認できるようにします。
- 受け入れた変更 1 件あたりのコスト。AI 利用額をマージされた変更の件数で割ります。

チームはこれらの指標をグループのページで公開します。ツールのコストを理由にエージェントの利用をやめることはありません。ただし、受け入れた変更 1 件にいくらかかったかが分からなければ、エージェントの活用が成果を上げているかを判断できません。

## 効率化テクニック {#efficiency-techniques}

### Git worktrees — コンテキスト切り替えなしの並行ブランチ {#git-worktrees--parallel-branches-without-context-switching}

各ブランチが独自の作業ディレクトリを持ちます。1 つのブランチでエージェントを実行しながら、別のブランチをレビューします。

```shell
# Create a worktree for a feature branch
git worktree add ../my-feature feature-branch

# List all worktrees
git worktree list

# Clean up when done
git worktree remove ../my-feature
```

### すべてをスクリプト化する {#script-everything}

個人の CLI を書くコストはほぼゼロです。自動化する価値があるものの例:

```shell
# Fetch an issue, analyse the relevant code, write findings to a file
glab issue view 12345 -R gitlab-org/gitlab -F json | \
  claude "Read this issue. Find the relevant code. Write your analysis to analysis.md"

# Set up a local MR review environment
glab mr checkout 98765 && bundle exec rspec
```

### コンテキストウィンドウを小さく保つ {#keep-the-context-window-tight}

エージェントはトークンを消費します。アクション可能な情報のみ送信してください。

**Skills と MCP の違い:** Skills は 2 行（名前 + 説明）で即座に読み込まれます。MCP ツールの定義（`glab` など）は入力トークンを約 3 万消費することがあります。フォーカスされた繰り返し可能なタスクには Skills を使用してください。エージェントが GitLab API などの外部システムへのライブアクセスが必要な場合は MCP を使用してください。

**フィードバックスクリプト:** エージェントをループで実行する場合、生のターミナル出力を渡さないでください。失敗したテストとリントエラーのみにフィルタリングしてください:

```shell
# Bad: agent sees 500 lines of passing tests
bundle exec rspec

# Good: agent only sees failures
bundle exec rspec --format documentation --failure-exit-code 1 2>&1 | grep -A 5 "FAILED\|Error"
```

**プランモード:** 発見と実行を分離します。ツールのネイティブプランモードを使用するか、エージェントにコーディング前に `plan.md` を書いてもらいます。これにより、実装中にエージェントが探索にコンテキストを消費するのを防ぎます。

### フェーズごとに役割ベースのペルソナを使用する {#use-role-based-personas-for-different-phases}

ワークフロー全体で AI を 1 つの汎用アシスタントとして使わないでください。各フェーズで明示的に役割を切り替えてください:

| フェーズ | ペルソナ | 指示スタイル |
|---|---|---|
| 発見/計画 | プロダクトマネージャー + アーキテクト | "私たちの仮定を問い直してください。ギャップを見つけてください。解決策を提案する前に明確化の質問をしてください。" |
| 実装 | エンジニア | "スペックを実装してください。早期に失敗してください。変更のたびにテストを実行してください。" |
| 検証 | テスター | "これを壊そうとしてください。実装が処理しないエッジケースを見つけてください。" |
| マージ前レビュー | 敵対的レビュアー | "見つけられるすべての問題を見つけてください — セキュリティホール、欠落しているテスト、誤った仮定。励ましになることはしないでください。" |

各ペルソナを Skill としてエンコードして一貫して読み込まれるようにしてください。4 つの役割すべてを同じセッションで行おうとすると、それぞれで凡庸な出力が生成されます。

### AI に自分の指示を改善させる {#let-ai-improve-its-own-instructions}

`AGENTS.md` と Skills は単なる Markdown です。エージェントがより良い方法を見つけた場合、自分の指示を更新させてください。次のセッションは改善されたコンテキストで始まります。

#### セッション学習ログ {#session-learning-log}

`AGENTS.md` の隣に、git-ignore されたファイル（例: `AGENTS.local.md`）を、エージェントが遭遇した問題と解決した方法の継続ログとして維持します。エージェントが行き詰まったとき、未文書化の制約を発見したとき、またはゼロから解決策を探し出さなければならなかった修正を見つけたときに追記するよう依頼してください。

```markdown
# Session learnings

## 2024-03-15 — RSpec shared context loading order
Problem: Agent kept failing specs because it loaded shared contexts after the subject was defined.
Fix: Always require `spec/support/shared_contexts` at the top of the spec file, not inline.
Rule added to AGENTS.md: yes

## 2024-03-18 — GraphQL mutation naming convention
Problem: Agent used `UpdateFoo` mutation name; CI rejected it because the convention is `FooUpdate`.
Fix: Added naming rule to AGENTS.md under Conventions.

Over time this log becomes the institutional memory of every non-obvious thing the agent had to learn — and prevents it from making the same mistake twice.
```

### 検索せず、質問する {#ask-dont-search}

10 秒で答えが見つからない場合は、ターミナルタブを開いてエージェントに質問してください。小さすぎる質問はありません。エージェントは「このサービスはどこでリトライを処理していますか？」や「このモジュールのテストパターンは何ですか？」のような質問では grep よりも速いです。

### ループから抜け出す {#stay-out-of-the-loop}

エージェントの作業サイクル中に手動テストをしないでください。あなたはループで最も遅い部分です。設計の決定とコードレビューのために時間を確保してください。エージェントはウェブページとターミナル出力を自分でチェックできます。

## 始め方 {#getting-started}

1 つのリポジトリを選んでください。今週これら 4 つのことをしてください:

1. **成熟度評価を実行する。** [上記のグリッド](#maturity-self-assessment)でリポジトリを評価します。チームと結果を共有します。
2. **`AGENTS.md` を作成する。** ビルド/テスト/リントコマンド、リポジトリ構造、規約、変更禁止ファイルを追加します。[上記の例](#2-context--three-layers-repo-is-source-of-truth)を出発点として使用するか、Claude Code で `/init` を実行してドラフトを生成します。
3. **CI 制約を 1 つ追加する。** 最も簡単に実施できるものを選びます: シークレット検出を有効にする、リンターを追加する、またはテスト数チェックを追加する。
4. **AI 支援テストを 1 つ書く。** 複雑な関数を選んでください。AI ツールにキャラクタリゼーションテストを生成するよう依頼します。レビューし、修正し、コミットします。

## 社内事例 {#internal-examples}

- [Knowledge Graph Orbit](https://gitlab.com/gitlab-org/orbit/knowledge-graph/-/work_items/163) — 135K 行の Rust コードベース、95% が AI 生成、4 人のエンジニア、259 MR、2 週間。CI、AGENTS.md、アーキテクチャドキュメントが最初の日から整備されていたため機能しました。
- [IAM プロジェクトハーネスセットアップ](https://gitlab.com/gitlab-org/gitlab/-/work_items/594545) — Go サービス: パッケージマップを含む AGENTS.md、ゴールデンフィクスチャテスト、MR レビュー指示、テスト数ガード、CODEOWNERS。
- [モノリス認証ハーネスセットアップ](https://gitlab.com/gitlab-org/gitlab/-/work_items/594546) — Ruby モノリス: モジュールレベルの AGENTS.md、ドメインスコープの MR レビュー指示、キャラクタリゼーションテスト、成熟度ギャップ分析。
- [DevEx チーム AI ワークフロー](/handbook/engineering/infrastructure-platforms/developer-experience/ai/) — MR への AI 支援ラベル、YAML での MR レビュー指示、GitLab MCP サーバーセットアップ、AGENTS.md パターン。
- [Duo-First Development](/handbook/engineering/workflow/duo-first-development/) — Issue 作成、MR 生成、コードレビュー、テスト生成、ドキュメント全体で Duo を使用するための標準プラクティス。

## 外部参考資料 {#external-references}

- [AI 支援開発プレイブック（スライド）](https://docs.google.com/presentation/d/111w5pTW5G-yUCrF2M_GTVa7U-NaTo1M-6NtOCVVLoHs/edit?slide=id.g3d25f169cfe_0_649#slide=id.g3d25f169cfe_0_649) — このページのベースとなったオリジナルのスライドデッキ
- [AGENTS.md オープンスタンダード](https://agents.md/) — スペックとツール互換性マトリックス
- [GitLab Duo ドキュメント](https://docs.gitlab.com/ee/user/gitlab_duo/)
- [GitLab MCP サーバーセットアップ](https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/mcp_server/)
- [AI コーディングルールロールアウトプレイブック](https://aicodingrules.com/blog/ai-coding-rules-rollout-playbook) — エンジニアリングチーム向けの 30 日間ロールアウトカレンダー
- [エージェントの動作を変える AGENTS.md パターン](https://blakecrosley.com/blog/agents-md-patterns) — 効果があるものとないもの

「[AI で MR を迅速に進める](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/)」も参照してください。
