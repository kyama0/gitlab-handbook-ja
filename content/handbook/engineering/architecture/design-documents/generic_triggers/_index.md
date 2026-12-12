---
title: "汎用イベントトリガー"
status: ongoing
creation-date: "2026-12-01"
authors: ["@squadri", "@ck3g"]
coaches: []
dris: ["@mnohr", "@kkislay"]
owning-stage: "~devops::ai coding"
participating-stages: []
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/generic_triggers/
upstream_sha: 268c06e14ae370d36a0ee4cc36d9feec84b6b906
lastmod: "2026-12-05T10:02:57-06:00"
translated_at: "2026-12-12T09:40:50+09:00"
translator: gemini
stale: false
---

<!-- Design Documents often contain forward-looking statements -->
<!-- vale gitlab.FutureTense = NO -->

<!-- This renders the design document header on the detail page, so don't remove it-->

{{< engineering/design-document-header >}}

## 概要 {#summary}

このドキュメントでは、GitLab に[汎用イベントトリガー](https://gitlab.com/groups/gitlab-org/-/work_items/24044)を実装するアプローチについて概説します。

DAP トリガーを、イベントごとに個別に手作業で構築する実装から、既存の Webhook ペイロードをイベントソースとする単一の汎用パスへと移行します。

これにより、Premium および Ultimate のお客様は、GitLab がすでに Webhook として送信している任意のイベントからフローを開始し、そのイベントのペイロード内の任意のフィールドでフィルタリングして実行タイミングを制御できるようになります。チームは、GitLab が各イベント用のトリガーを構築するのを待つことなく、`main` ブランチに対してマージリクエストが作成されたときにレビューフローを開始するなど、独自のワークフローを自動化できます。

提供は 3 つのフェーズ（[フェーズ 1](https://gitlab.com/groups/gitlab-org/-/work_items/24955)、[フェーズ 2](https://gitlab.com/groups/gitlab-org/-/work_items/24956)、[フェーズ 3](https://gitlab.com/groups/gitlab-org/-/work_items/24957)）で進めます。まず、フィーチャーフラグとフィルタリング可能なフィールドの許可リストの背後で、マージリクエストへのノートを含むマージリクエストイベントから開始します。続いて、別のフラグの背後で Issue イベント、Issue へのノート、Wiki ページイベントを追加し、各スコープを公開する前に個別のセキュリティレビューを受けられるようにします。

## 背景と課題 {#context-and-problem-statement}

現在、すべての DAP トリガーは手作業で構築されています。約 10 種類のイベントタイプ（`merge_request_ready`、`merge_request_approved`、`work_item_status_changed` など）が存在し、それぞれに独自のワーカー、イベント処理、CloudEvent の配線、フィーチャーフラグ、フィルター UI が必要です。GitLab は 23 のカテゴリーにわたって何百もの異なるイベントを発行しているため、この方式はスケールしません。

この重複は次のような問題として現れています。

- トリガーの実装間でのコードの重複
- 新しいトリガーごとの大きな実装負荷と、カタログが増えるにつれて生じる提供速度の低下
- 保存はできても実際には一度も一致せず、テストする手段もないフィルター

Software Factory では、お客様がワークフロー内で発生したあらゆる事象をきっかけに、関心のある属性でスコープを絞ってエージェントを開始できる必要があります。たとえば、`main` ブランチに対してマージリクエストが作成されたときにレビューフローを開始するといったケースです。そのような組み合わせのすべてに対して個別にトリガーを手作業で構築するのは現実的ではありません。

[以前の方向性](https://gitlab.com/groups/gitlab-org/-/work_items/22597)では、自由記述テキストによる一致を行わず、イベントの対象名詞ごとに厳選された列挙値のみのピッカーを設ける案が提案されていました。これによりノイズは減りますが、新しいイベントやフィールドごとに手作業でコントロールを構築する必要がある点は変わらず、スケーリングの問題は解消されません。

## 技術的な決定 {#technical-decision}

既存の Webhook ペイロードを DAP トリガーの単一のイベントソースとして使用し、フローを開始する前に任意のペイロードフィールドに対するユーザー定義フィルターを評価します。

ディスパッチパスは Webhook を経由するのではなく、Webhook と並行して実行されます。

1. サービスがイベントを発行し、`Project#execute_hooks` が実行されます。Webhook とシステムフックは変更されません。
1. **ディスパッチ：** プロジェクトにそのフックスコープの有効なトリガーがある場合、プロジェクト、ユーザー、スコープ、完全なペイロードを渡して `Ai::FlowTriggers::WebhookEventWorker` をキューに入れます。フィルターの評価とフローの開始が Web リクエスト内で実行されることはありません。
1. **ワーカー：** 不明なスコープ、プロジェクトまたはユーザーの欠落、プロジェクトでのフラグ無効、または有効なトリガーがない場合はスキップします。フローに起因するイベントは、`ai_flow_trigger_chaining` が有効であり、かつ認可された親ワークフローがある場合にのみ実行されます。
1. **リソース検索：** `EventTriggerService` は、実行結果の報告先となるオブジェクト（マージリクエストまたは Issue、ノートの場合はそのノートが投稿されたマージリクエストまたは Issue）を検索します。ペイロードが別のプロジェクトのオブジェクトを参照できないよう、検索はプロジェクト内にスコープ制限されます。Wiki ページや、コミットまたはスニペットへのノートには対象リソースがありません。フロー自体は完全なペイロードを受け取って実行されますが、進捗ノートやセッションリンクはなく、`AI_FLOW_CONTEXT` もないため、マージリクエストまたは Issue を必要とする基盤フローは開始されません。
1. **フィルターと実行：** 各トリガーのフィルターを評価した後、親ワークフローがあればそれとともに `RunService#execute` を実行します。失敗したトリガーは rescue されて記録されるため、残りのトリガーは引き続き実行され、ジョブは再試行されません。
1. **ガード：** フロー入力前の[ペイロードの秘匿化](https://gitlab.com/gitlab-org/gitlab/-/work_items/642269)と、ルートネームスペースごとの実行予算を適用します。実行予算に応じて実行を開始またはスキップし、スキップした場合はトリガー上に表示します。

### フィルターの評価 {#filter-evaluation}

フィルターはテキスト値を持つ型付き演算子を使用し、グループ内は AND、グループ間は OR で結合します。事前定義されたイベント（メンション、担当者割り当て、レビュアー割り当て）もカスタム条件と並べて維持します。ドライランでは、キャプチャされたサンプルに対してフィルターを評価し、どの条件が不一致だったかを報告します。

### 提案するアーキテクチャ（フロー図） {#proposed-architecture-flow-diagram}

```mermaid
flowchart TD
  EV["Event fires<br/>MR, issue, note or wiki page changes"] --> EH["Project#execute_hooks<br/>Builds the webhook payload<br/>Temporary tap until the Phase 0 EventStore event"]
  EH --> WH["Webhooks, system hooks<br/>Delivered as today<br/>Disabling one never disables a trigger"]
  EH --> DSP["Dispatch<br/>Active trigger for scope?<br/>Enqueue job with payload<br/><i>Being implemented</i>"]
  DSP --> WEW["WebhookEventWorker<br/>Flag, trigger, chaining and<br/>parent-workflow checks<br/><i>Merged</i>"]
  WEW --> ETS["EventTriggerService<br/>Finds MR or issue via the project,<br/>evaluates filter<br/><i>Merged</i>"]
  ETS --> RED["Redaction<br/>Strips sensitive fields before the flow input<br/><i>#642269 · planned</i>"]
  RED --> RS["RunService#execute<br/>Starts the flow run<br/>Bills the service account"]
  RS --> LIM{"Run budget<br/>per root namespace<br/><i>#637763 · planned</i>"}
  LIM -->|under budget| WF["Workflow starts"]
  LIM -->|over budget| SKIP["Skipped and logged"]

  classDef merged fill:#e9f0fb,stroke:#1f75cb,stroke-width:2px
  classDef planned fill:#ffffff,stroke:#89888d,stroke-dasharray:5 4
  classDef review fill:#ffffff,stroke:#1f75cb,stroke-dasharray:5 4
  class WEW,ETS merged
  class RED,LIM planned
  class DSP review
```

ワーカー、リソース検索、フィルター実行はマージ済みです（[フローのトリガーへの Webhook イベントタイプの追加](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274364)、[Webhook ペイロードからのフロー実行リソースの検索](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274450)、[Webhook イベントのフロートリガーを実行するワーカーの追加](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276252)）。ディスパッチは [GraphQL MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276892)、[フィルター許可リスト MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276906)、[フォーム MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276930) とともに、[ディスパッチ MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276803) で実装中です。秘匿化と実行予算はまだ導入されていないため、現時点ではユーザーには公開されていません。

### 提供フェーズ {#delivery-phase}

```mermaid
flowchart LR
  P1["Phase 1 · &24955<br/>MR events (with MR notes) behind a flag,<br/>then issue, issue note and wiki page<br/>events behind a second flag<br/>Redaction, per-request memo<br/><br/><i>Target: end of 19.9</i>"]
  GATE{"Security and<br/>Authorization review"}
  P2["Phase 2 · &24956<br/>Guarded, confidential and<br/>Owner-level scopes<br/>Actor rules for no-human events"]
  P3["Phase 3 · &24957<br/>Filter builder with dry run<br/>Evaluator fixes<br/>Existing triggers moved over"]
  GA["Rollout to all customers<br/>Waits on per-customer run limits (#637763)"]

  P1 --> GATE --> P2
  P1 --> P3
  P2 --> GA
  P3 --> GA

  classDef active fill:#e9f0fb,stroke:#1f75cb,stroke-width:2px
  classDef gate fill:#f5f5f5,stroke:#89888d
  class P1 active
  class GATE,GA gate
```

エピック：[フェーズ 1](https://gitlab.com/groups/gitlab-org/-/work_items/24955)、[フェーズ 2](https://gitlab.com/groups/gitlab-org/-/work_items/24956)、[フェーズ 3](https://gitlab.com/groups/gitlab-org/-/work_items/24957)。

フェーズ 1 の中では、スコープを 2 段階でロールアウトします。第 1 段階はマージリクエストのみ（`merge_request_hooks`、およびマージリクエスト上のノートに対する `note_hooks`）です。第 2 段階では、2 つ目のフラグの背後で `issue_hooks`、Issue 上のノート、`wiki_page_hooks` を追加し、これらをまとめて提供します。Wiki ページは対象リソースがなくユースケースもそれほど明確ではないため最も優先度の低い候補であり、Issue より後に提供する必要がある場合は 3 つ目のフラグを設けます。フェーズ 2 とフェーズ 3 は並行して進められます。全顧客へのロールアウトは[顧客ごとの実行上限](https://gitlab.com/gitlab-org/gitlab/-/work_items/637763)の完了を待ちます。

## セキュリティ上の考慮事項 {#security-considerations}

Webhook スコープによって、自律実行を開始できる対象が広がります。該当するスコープを提供する前に、これらのリスクを解消する必要があります。これらはフェーズ 2 のゲート条件となり、Security と Authorization のレビューが必要です。

### 権限昇格 {#privilege-escalation}

`project_hooks`、`member_hooks`、`subgroup_hooks` などの一部のフックは、Owner レベルのイベントを扱います。現在は、トリガーのイベントを閲覧できる人と、そのイベントにトリガーを設定できる人はほぼ一致しています。Webhook スコープはこの一致を崩します。Maintainer が自分では実行できない Owner レベルのイベントにフローを紐付け、本来閲覧する権限のないペイロードの詳細を受け取れてしまう可能性があります。

**方針：** これらのスコープはフェーズ 1 の対象外とします。フェーズ 2 で、誰がこれらにトリガーを設定できるかを決定します。

### 自律実行による権限昇格 {#autonomous-escalation}

トリガーの適格性バリデーターは、スケジュール（cron）による自動化向けに設計されたものです。`repository_update`、スケジュールされたパイプライン、メンバーの有効期限切れなど、人間のアクターが存在しない Webhook カテゴリーは、サービスアカウントのパスにフォールバックします。このパスではアクターに対する `trigger_ai_flow` チェックがスキップされるため、人間の権限チェックなしに自律実行されてしまいます。

**方針：** これらのカテゴリーは、フェーズ 2 でアクターのルールが定義されるまでトリガー不可のまま維持します。

### 機密情報のルーティング {#confidential-routing}

Webhook では、`issue_hooks` と `confidential_issue_hooks` が別々のスコープとして分かれて維持されています。将来機密スコープが追加された際にも、`issue_hooks` のトリガーが暗黙のうちに機密 Issue を受け取ってはなりません。ノートも同様に分かれており、機密 Issue 上のノートは（`Notes::PostProcessService` および `Notes::UpdateService` から）`confidential_note_hooks` に送られるため、現在 `note_hooks` のトリガーはそれらを受け取らず、機密スコープ追加後も受け取らないようにしなければなりません。ワーカーは完全なペイロードを `AI_FLOW_INPUT` としてフローに転送するため、機密のタイトル、説明、ノート本文がプロンプトに到達してしまいます。

**方針：** 機密スコープには明示的なオプトインを必須とし、何を転送するかは[ペイロードの秘匿化](https://gitlab.com/gitlab-org/gitlab/-/work_items/642269)で決定します。

### 機密性の高いペイロード内容 {#sensitive-payload-content}

ペイロードには機密値や内部向けの内容が含まれる場合があります。サードパーティ製フローの場合、その内容は GitLab の外部に送信されます。

**方針：** フローに到達する前にペイロードを秘匿化します（[ペイロードの秘匿化](https://gitlab.com/gitlab-org/gitlab/-/work_items/642269)）。

## 決定事項の一覧 {#decision-registry}

| 決定事項 | 理由 |
|---|---|
| Webhook ペイロードをイベントソースとする | イベントごとにスキーマ、YAML、サブスクリプションを含む MR を作成する代わりに、すべての Webhook カテゴリーを単一の入り口に集約できます。ペイロードの改善はすべての利用側に恩恵をもたらします。 |
| フローに到達する前にペイロードを秘匿化する | ペイロードには、プロンプトに渡したりサードパーティ製フロー向けに GitLab の外部へ出したりしてはならない機密性の高い内容や機密情報が含まれる場合があります。[ペイロードの秘匿化](https://gitlab.com/gitlab-org/gitlab/-/work_items/642269)で追跡しており、機密スコープに対して `AI_FLOW_INPUT` が何を転送するかもここで扱います。 |
| `ai_flow_trigger_webhook_events` wip フラグの背後に `merge_request_hooks`、`issue_hooks`、`note_hooks`、`wiki_page_hooks` の [4 つの新しいイベントタイプ](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274364)を追加する（[イベントタイプ MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274364)） | アクションをフィルターとして扱い、[エンティティごとに 1 つのタイプ](https://gitlab.com/gitlab-org/gitlab/-/work_items/601843)とします。`pipeline_hooks` は `EE::Ci::Pipelines::HookService` 内の独自のディスパッチを維持します。 |
| スコープごとにロールアウトする：`merge_request_hooks` とマージリクエスト上のノートは `ai_flow_trigger_webhook_events` の背後に残し、`issue_hooks`、Issue 上のノート、`wiki_page_hooks` は 2 つ目のフラグの背後に移す | 4 つのタイプすべてのコードはマージ済みまたはレビュー中であるため、これはロールアウトのゲート制御のみを行います。これによりリスクを抑え、公開前に各フックタイプのセキュリティをレビューする時間を確保できます。フォームはすでにイベントタイプごとのフラグを読み取っています（[フォーム MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276930)）。バックエンドでは現在、モデルのバリデーションとディスパッチが 1 つのフラグをチェックしているため、各タイプを個別のフラグに対応付ける変更は小さな MR 1 件で済みます。`note_hooks` は Issue 上のノートでも発火するため、そのままでは Issue のレビュー前に Issue の内容がフローに到達してしまいます。ディスパッチでは、2 つ目のフラグが有効になるまで `noteable_type` のチェックによってそれらのノートをスキップします。このチェックと 2 つ目のフラグはフラグ用 MR で一緒に導入します。[フィルター許可リスト MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276906) が導入されれば、トリガー側でも `noteable_type` でフィルタリングできるようになります。 |
| 長期的に 2 つの実装が競合しないよう、フェーズ 3 で既存の手作業で構築されたトリガーを汎用パスへ移行する | 一部の既存タイプは Webhook スコープとフィルターの組み合わせになります（たとえば `merge_request_ready` はフィルター付きの `merge_request_hooks` になります）。これは意図している方向性であり、まだスケジュールは確定していません。ギャップについては、既存トリガーの移行に関する未解決の課題を参照してください。 |
| イベントのユーザーが更新権限を持つ場合にのみ親ワークフローを信頼し、その後 `RunService` でチェーンを開始した人間に引き続きフローをトリガーする権限があるかをチェックする | ディスパッチがワークフロー ID を渡し、ワーカーがそれをチェックします（`caller_context.rb`）。`RunService` が 2 段階目のチェックを行います（`run_service.rb`）。フローに起因するイベントは、引き続き `ai_flow_trigger_chaining` が有効な場合にのみ実行されます。[ディスパッチ MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276803) で導入されます。 |
| Webhook 由来のチェーンにも他のチェーンと同じ上限（深さ 10、ワークフローあたり子 5 件、チェーンあたり 30 件）を適用する | `caller_context.rb` の上限を再利用するため、ループ防止ルールを二重に持つ必要がありません。[ディスパッチ MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276803) で導入されます。 |
| ディスパッチ時にペイロードの `user.id` をキューに入れる | `CloudEvents` が `gitlab_user_id` として渡すのと同じユーザーであるため、両方のパスで一致します。このユーザーが認可および実行時の `current_user` になります。[ディスパッチ MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276803) で決定されました。[ディスパッチの実装](https://gitlab.com/gitlab-org/gitlab/-/work_items/642267)を参照してください。 |
| 当面の間、ノートの編集ではトリガーを実行しない | ペイロードにはノートを編集した人ではなくノートの作成者が記録されるためです。新規ノートでは引き続き実行されます。編集ユーザーを取得できるようになれば、後から編集も対象に戻せます。[ディスパッチ MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276803) で決定されました。 |
| [`_hooks` という名前を維持する](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274364#note_4372898285) | すでにエンティティごとに 1 つのタイプになっています。フィルターはタイプ名をキーとして保存されるため、後から名前を変更すると保存済みフィルターすべてのトップレベルキーのマイグレーションが必要になります。 |
| 4 つの Webhook タイプに対する `filter-field` の値をスカラーフィールドのみに許可リスト化する（[議論](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274364#note_4366750440)を参照） | 許可リストまたは評価器の対応なしにこれらのタイプを公開すると、配列に対するルールが保存できても決して一致しない状態になるため公開してはなりません。[フィルター許可リスト MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276906) では、`object_attributes.action` や `target_branch` など、評価器が一致判定できるスカラーフィールドのみを含む許可リストを追加します。配列の一致判定が機能するようになるまで、ラベルは対象外とします。 |
| Webhook タイプはサービスアカウントに課金する | `pipeline_hooks` や `work_item` トリガーと同じ扱いです。すべての既存トリガーがそうであるわけではなく、`merge_request` と `merge_request_ready` は `PERSON_BILLED_FOUNDATIONAL_EVENT_TYPES` に含まれ、個人に課金されます。これらのトリガーを将来 Webhook タイプへ移行する場合、マイグレーションで個人課金を維持しない限り、課金先が個人からサービスアカウントに変わります。 |
| `execute_hooks` からの直接呼び出しは一時的な橋渡しとする（[決定事項](https://gitlab.com/gitlab-org/gitlab/-/work_items/642267#note_4372896686)を参照） | Events Platform では、すべての `execute_hooks` 呼び出し箇所に軽量な EventStore イベントを設ける計画です（フェーズ 0）。それが存在すればトリガーをそちらに移行するため、フロートリガーは引き続き EventStore を利用する形になります。 |
| [Sidekiq ジョブ](https://gitlab.com/gitlab-org/gitlab/-/blob/8846378c5eee99190371784866f5aee93927fd1d/ee/app/workers/ai/flow_triggers/webhook_event_worker.rb) `Ai::FlowTriggers::WebhookEventWorker` でトリガーを実行する | Webhook は多くの場合 Web リクエスト内で発火しますが、フィルターやフローの開始は Web リクエスト内で実行すべきではないためです。 |
| ジョブには完全なペイロードを持たせ、ログには ID とスコープのみを記録する | フィルターはイベント発生時にしか存在しない変更差分（changes）などのフィールドを読み取るため、ID からペイロードを再構築できません。有効なトリガーがあるプロジェクトにのみキュー投入することで、Redis の負荷を低く抑えます。 |
| ワーカーは冪等ではなく、失敗したトリガーは再試行せず rescue して記録する | 再試行すると、すでに実行されたトリガーまで再起動されてしまうためです。[トリガー単位の rescue](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269865) により、残りのトリガーは処理を継続できます。 |
| 親ワークフローの認可より前に `registered_for?` をチェックする | トリガーが登録されていない場合の認可処理をスキップします。この順序は意図的に `CloudEvents` ワーカーと異なっています。 |
| ディスパッチは `WebHookService` を経由せず、その横で独自のワーカーとして実行する | Webhook の配信セマンティクス（自動無効化、HTTP レート制限）はエージェントセッションの開始には適していません。無効化された Webhook によって暗黙のうちにトリガーまで無効化されてはなりません。 |
| リソース検索はスコープからリソースへのレジストリではなく、リソースタイプごとに 1 つの分岐を持つ `case` とする | 分岐を追加するのは、実行時に新しい種類のオブジェクトに進捗ノートを投稿するスコープだけです。次に対象となる可能性が高い Wiki ページ、プッシュ、タグなどのスコープには対象リソースがなく、何も追加されません。3 種類目の新しいリソースタイプが追加された時点でマッピングに移行します。 |
| キュー投入前に `registered_for?` をチェックし、リクエスト単位のメモ化を予定する | この[バルクヘッド分析](https://gitlab.com/gitlab-org/gitlab/-/work_items/635311#note_4153556158)では、ガード導入前に 1 日あたり約 298,000 件の no-op ジョブが計測されました。現在はトリガーのないプロジェクトではジョブが 0 件になり、トリガーのあるプロジェクトではイベントごとに 1 件になります。現状では各 `execute_hooks` 呼び出しがフラグチェックの後にのみ 1 回クエリを実行するため、フラグが無効なプロジェクトのコストはゼロです。リクエスト単位のメモ化（フェーズ 1）によって重複クエリを解消します。 |
| 各 Webhook スコープを将来の CloudEvent に対応付ける追跡用 Issue を用意し、`CloudEvents` へのパスを開いたままにする | 現在の提供をブロックすることなく、Events Platform フェーズ 2 の導入後に各スコープを `CloudEvents` へ移行できるようにします。 |
| テキスト値を持つ型付き演算子を採用し、既存の 8 つの演算子を再利用して 6 つ（前方一致、後方一致、それぞれの否定、設定あり、設定なし）を追加する | 演算子が型を持つため、値はシンプルなまま保てます。エンジンはすでに Webhook と共有されているため、1 つのビルダーで両方に対応できます。 |
| 保守されるスキーマではなく、キャプチャされたサンプルからフィールドを検出する | サンプルにはカスタムステータスやラベルなど、プロジェクトごとの実態が反映されるためです。 |
| 事前定義されたイベント（メンション、担当者割り当て、レビュアー割り当て）を維持する | これらはトリガーのサービスアカウントに対する相対的な条件であり、静的なフィルターとしては表現できないためです。 |
| [トリガーフィルター設定](https://gitlab.com/groups/gitlab-org/-/work_items/22597)の厳選ピッカーモデルを置き換える | 列挙値のみのピッカーでは依然としてイベントやフィールドごとに手作業でコントロールを構築する必要があり、本取り組みで解消しようとしているスケーリングの問題が残るためです。何を引き継ぐかはまだ未確定です。 |

## 検討した代替案 {#alternatives-considered}

### CloudEvents をイベントソースとして使用する {#use-cloudevents-as-the-event-source}

各カテゴリーを `Gitlab::EventStore::CloudEvent` のサブクラス経由でルーティングし、各イベントの JSON スキーマからフィールドピッカーを構築する案です。

- **長所：** ループ制御とアクターの識別情報がすでに存在します。ペイロードが限定・厳選されているため、デフォルトで機密情報が漏洩しません。Relay が外部イベントを `CloudEvents` として配信する [Events Platform フェーズ 2](https://gitlab.com/groups/gitlab-org/-/work_items/21346) とも整合します。
- **短所：** すでに `CloudEvent` が存在するイベントしかカバーできません。新しいカテゴリーを追加するたびにスキーマ、YAML、サブスクリプションを含む MR が必要になり、本設計が解消を目指しているイベントごとの作業が発生します。
- **不採用：** ただし、将来的な到達点の候補としては残します（決定事項の一覧を参照）。

### GitLab がホストする Webhook 送信先 {#gitlab-hosted-webhook-target}

GitLab から Webhook URL を提供し、ユーザーが通常のプロジェクト Webhook の送信先をそこに向け、受信側がフックトークンをトリガーに対応付ける案です。

- **長所：** Webhook スタック全体（フィルター列、テストボタン、ログ、再試行、レート制限）を変更せずに再利用できます。Relay なしで外部ペイロードを受け取る経路も開けます。
- **短所：** 受信側に人間のアクターが存在しないため、すべてのイベント駆動実行が自律実行となり、サービスアカウントのパスを汎用化する必要があります。これにより、実行ユーザーに対する `trigger_ai_flow` に基づいて構築された権限モデルが崩れます。また、自分自身への HTTP ラウンドトリップが発生し、「トリガーを作成するために Webhook を作成する」という UX になってしまいます。
- **不採用。**

### イベント対象ごとに厳選されたピッカー {#curated-pickers-per-event-noun}

対象名詞ごとに 1 つのイベントを用意し、バックエンドのルールに 1 対 1 で対応する列挙値、真偽値、または既知の値のピッカーを設ける案です。自由記述テキストも汎用ビルダーも使いません。

- **長所：** 予測可能でノイズの少ない UI になり、すべてのコントロールが構造上必ず有効になります。
- **短所：** 新しいイベントやフィールドごとに手作業で構築するコントロールが依然として必要になるため、何百ものイベントにはスケールしません。
- 汎用イベントトリガーによって置き換えられました。

## 未解決の課題 {#open-questions}

1. [ ] **ペイロード秘匿化のスコープ：** 機密 Issue やマージリクエストに対して、デフォルトでどのフィールドを秘匿化するか？ [ペイロードの秘匿化](https://gitlab.com/gitlab-org/gitlab/-/work_items/642269)の現在の追跡用 Issue はオープンであり、`AI_FLOW_INPUT` の正確な許可リストはまだ定義されていません。Security と Authorization のレビューが必要です。

1. [ ] **フィルターフィールド検出の UX：** サンプルが存在する前に、ユーザーはどのようにフィルタリング可能なフィールドを見つけるか？ ドライラン評価器にはキャプチャされたサンプルが必要ですが、トリガーが一度も発火していない場合があります。スコープごとのフォールバックスキーマやサンプルペイロードはまだ設計されていません。

1. [ ] **配列フィールドの一致判定：** 配列フィールド（ラベル、担当者）に対するルールは既知のギャップとして認識されています。配列に対する「含む（contains）」「含まない（does not contain）」および集合演算子の評価器の挙動はまだ仕様化されていません。

1. [ ] **CloudEvents への移行パス：** 各 Webhook スコープには将来の CloudEvent へ対応付ける追跡用 Issue がありますが、移行順序や保存済みフィルターに対する破壊的変更の猶予期間はまだ計画されていません。

1. [ ] **顧客ごとの実行上限：** 全顧客へのロールアウトは、バルクヘッドのフェーズ 2 Issue である[フロートリガーによるエージェント実行の制限](https://gitlab.com/gitlab-org/gitlab/-/work_items/637763)によってブロックされています。上限の形態（ネームスペース単位、ルートネームスペース単位、日単位）はまだ決定されていません。

1. [ ] **事前定義イベントとの共存：** メンション、担当者割り当て、レビュアー割り当ての各イベントはカスタム条件と並べて維持されます。UI 上でこれらが汎用フィルタービルダーとどのように連携するか（順序、グループ化、相互排他）はまだ設計されていません。

1. [ ] **既存トリガーの汎用パスへの移行：** フェーズ 3 では、2 つの実装が並行して残り続けないよう手作業で構築されたトリガーを移行しますが、まだ解決していません。決定が必要な事項は次のとおりです。
   - **マッピング：** `merge_request_ready` がフィルター付きの `merge_request_hooks` になるなど、どの既存タイプを Webhook スコープ＋フィルターにし、どれを現状のまま維持するか。
   - **事前定義イベント：** メンション、担当者割り当て、レビュアー割り当ては静的なフィルターとして記述できません。
   - **課金：** 一部の既存タイプは個人に課金されますが、Webhook タイプはサービスアカウントに課金されます。
   - **保存済みフィルター：** データマイグレーションが必要になります。
   - **二重発火：** プロジェクトが移行するまでの間、`merge_request_ready` トリガーと `merge_request_hooks` トリガーの両方を持つプロジェクトでは、1 つのイベントで 2 つのフローが開始される可能性があります。

1. [ ] **プロジェクト Webhook イベントに対するグループ継承トリガー：** そもそも実行すべきか？ ビルダーには 1 つのプロジェクトのサンプルが表示されますが、トリガーはグループ内のすべてのプロジェクトにわたって実行されます。[Webhook ディスパッチの実装](https://gitlab.com/gitlab-org/gitlab/-/work_items/642267)で決定される予定であり、それまではフラグをプロジェクト単位のまま維持します。

1. [ ] **人間が関与しないイベント（`repository_update`、`scheduled pipelines`、`member expiry`）のアクタールール：** これらのカテゴリーをトリガー不可のままにするか、それとも `trigger_ai_flow` チェックを追加したうえでサービスアカウントのパスで実行するか？

1. [ ] **Owner レベルおよび機密スコープ：** プロジェクト、メンバー、サブグループの各フックなどは Owner レベルのイベントを扱い、`issue_hooks` は `confidential_issue_hooks` と分かれています。誰がこれらにフローを紐付けられるか、また機密スコープへのオプトインはどのように機能するか？ Security と Authorization のレビューが必要です。

1. [ ] **`push` イベントでのトリガー：** `push_hooks` スコープはまだサポートされていません。ペイロードが大きく複雑であり、イベントの発生量も多いため、設計はまだ仕様化されていません。

1. [ ] **スコープごとのペイロード生成コスト：** `has_active_hooks?` でガードされているスコープ（プッシュ、パイプライン、ジョブ、絵文字、マイルストーンなど）について、トリガーのみを使用するプロジェクトでのペイロード構築コストはどの程度か？ スコープごとの計測と判断が必要です。

1. [ ] **スキーマとしてのサンプル：** `TestHooks` は 23 カテゴリーのうち 15 カテゴリーをカバーしており、一部のサンプルは合成データです。ギャップをどのように埋め、キャプチャされたサンプルをどのくらいの期間保持するか？

1. [ ] **公開ペイロードの契約：** Webhook ペイロードはドキュメント化され、バージョン管理されています。フィルターが必要とするフィールドを追加することは、すべての Webhook 利用者に対する公開 API の変更になります。Software Factory のニーズに対してそれは許容されるか？

1. [ ] **[Primitives Trigger Service](https://gitlab.com/groups/gitlab-org/primitives/-/work_items/14) との統合：** DAP トリガーは Rails に残るのか、それとも時間とともにそちらへ移行するのか？

## 参考資料 {#resources}

1. [汎用イベントトリガーのエピック](https://gitlab.com/groups/gitlab-org/-/work_items/24044)
1. [コンポーザブルなトリガーのアーキテクチャ調査](https://gitlab.com/gitlab-org/gitlab/-/work_items/600987)
1. [トリガーフィルター設定](https://gitlab.com/groups/gitlab-org/-/work_items/22597)
1. [PoC：Webhook ディスパッチパス](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/265921)
1. [Webhook ディスパッチの実装](https://gitlab.com/gitlab-org/gitlab/-/work_items/642267)
1. [フラグ背後の Webhook イベントタイプ](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274364)
1. [Webhook ペイロードからのリソース検索](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274450)
1. [Webhook イベントワーカー](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276252)
1. [ペイロードの秘匿化](https://gitlab.com/gitlab-org/gitlab/-/work_items/642269)
1. [顧客ごとの実行上限](https://gitlab.com/gitlab-org/gitlab/-/work_items/637763)
1. [高度なトリガーコンポーネント](https://gitlab.com/groups/gitlab-org/-/work_items/21219)
1. [Primitives Trigger の要件](https://gitlab.com/groups/gitlab-org/primitives/-/work_items/14)
1. [Software Factory 設計ドキュメント](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/20892)

## チーム {#team}

全員が最新情報を把握できるよう、このドキュメントに関連するすべての MR で現在のチームにメンションしてください。全員が変更を承認することは想定していません。

```text
@mnohr @squadri @ck3g @RajGurung @kkislay
```
