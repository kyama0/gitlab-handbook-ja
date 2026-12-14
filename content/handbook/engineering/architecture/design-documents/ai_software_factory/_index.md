---
title: 'Software Factory の実行とセッションの関連付け'
status: proposed
creation-date: "2026-12-04"
authors: [ "@pshutsin" ]
coaches: [ "@ahegyi"]
dris: [ "@pshutsin" ]
approvers: [ "@dmishunov" ]
owning-stage: "~devops::ai-powered"
participating-stages: [ "~devops::analytics" ]
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/ai_software_factory/
upstream_sha: 01f835f06db20910292a19bbc4a918173612b28d
lastmod: 2026-12-14T14:23:37+01:00
translated_at: "2026-12-15T06:18:55+09:00"
translator: codex
stale: false
---

<!-- Design Documents often contain forward-looking statements -->
<!-- vale gitlab.FutureTense = NO -->

<!-- This renders the design document header on the detail page, so don't remove it-->
{{< engineering/design-document-header >}}

## 概要 {#summary}

GitLab Duo Agent Platform（DAP）の Software Factory は、個々の作業を決まった順序のステージに通し、構想からマージ可能なマージリクエストまで進めます。プロジェクトがファクトリーを設定する方法は、設計ドキュメント「[Software Factory の設定](../software_factory_configuration/_index.md)」で定義しています。

このドキュメントでは、ファクトリーが行った作業を GitLab がどのように記録するかを定義します。

- **実行**とは、1 つのルートワークアイテムを対象に Software Factory が行う作業です。
- GitLab が DAP セッションを作成する際、各セッションに関連付ける実行、ステージ、トリガーキーはそれぞれ最大 1 つです。
- ルートワークアイテム、実行を開始したセッション、その実行に属するセッション、それらのセッションが作成する成果物を実行にリンクします。

こうして、分析に使う安定したデータソースが得られます。このドキュメントではプロセスとデータの要件を示し、実装方法は規定しません。各決定の理由は「[決定事項](#decisions)」を参照してください。

### 目標 {#goals}

1. 実行を独立したエンティティとして扱い、常に同じ実行を識別できるようにします。
1. ファクトリーが開始した DAP セッション、またはファクトリーのリソースを処理する DAP セッションは、それぞれ最大 1 つの実行に属し、ステージとトリガーキーを記録します。
1. ルートワークアイテム、実行を開始したセッション、その実行に属するセッション、それらのセッションが作成する成果物を実行にリンクします。
1. 管理対象トリガー、ファクトリー設定、ステータス、ワークアイテムの階層を後で変更しても、関連付けを維持します。
1. ファクトリーのプロセスで発生する内部イベントに、実行、ステージ、トリガーキーを含めます。

### 対象外 {#non-goals}

- ファクトリーを設定する方法、および各ステージが作業を開始して次に引き渡す方法。設計ドキュメント「[Software Factory の設定](../software_factory_configuration/_index.md)」と関連する ADR で定義しています。
- 実行のための API、GraphQL フィールド、UI。
- 実行のステータス、結果、それらを導出するルール、および実行のライフサイクル。
- フローの実行時に、フローからファクトリーの実行を参照できるようにすること。

## アーキテクチャ {#architecture}

GitLab は実行、セッションの関連付け、実行とのリンクを一度だけ記録します。管理対象トリガー、ファクトリー設定、ステータス、ワークアイテムの階層を後で変更しても、これらの記録は変わりません。

### 用語集 {#glossary}

このドキュメントでは、[Software Factory の設定の用語集](../software_factory_configuration/_index.md#glossary)にある Software Factory、ステージ、ステータス、ファクトリーマーカー、チェックポイント、プロジェクト設定、ファクトリー定義、手動ステージ、Sync、管理対象トリガーという用語を使います。さらに、次の用語を追加します。

**実行**
: 1 つのルートワークアイテムを対象に Software Factory が行う作業です。

**ルートワークアイテム**
: 実行を開始した対象のワークアイテムです。

**セッション**
: DAP ワークフロー 1 回の実行です。

**トリガーキー**
: ファクトリー定義にあるトリガーを識別するキーです。たとえば `triage`、`approved_plan`、`review_loop`、`merge_conflict`、`relay` があります。1 つのステージに複数のトリガーが存在する場合があります。

**成果物**
: セッションが作成するワークアイテムまたはマージリクエストです。

### 管理対象トリガー {#managed-triggers}

ファクトリーを有効にしたプロジェクトでは、ファクトリーのトリガーを書き込むのは Sync だけです。各管理対象トリガーに次の情報を記録します。

- ファクトリーがそのトリガーを所有していること。
- そのトリガーのステージ。必ず 6 つのステージのいずれかです。
- そのトリガーのトリガーキー。

ファクトリー定義でどのステージにも属さないトリガーには、そのトリガーに必要なステージを記録します。たとえば「次のタスク」トリガーには Build を記録します。

[Software Factory ADR 002](../software_factory_configuration/decisions/002_product_owns_the_factory.md)、[Software Factory ADR 005](../software_factory_configuration/decisions/005_what_sync_creates.md)、[ADR 001](decisions/001_runs_and_attribution.md)を参照してください。

### 実行 {#run}

1. 明示的な開始とは、「Software Factory に送信」でワークアイテムを対象にファクトリーを動かすよう要求することです。階層をさかのぼっても実行が見つからないワークアイテムで管理対象トリガーが発火した場合は、暗黙の開始となります。
1. あるワークアイテムでファクトリーが開始すると、GitLab はそのワークアイテム自体から階層をさかのぼり、いずれかの実行のルートになっている最も近いワークアイテムを探します。見つかった場合は、その実行を継続します。それ以外の場合、GitLab はこのワークアイテムをルートとする実行を作成します。
1. GitLab は、開始に伴う最初のセッションより先に実行を作成します。これにより、そのセッションを関連付ける時点で実行を見つけられます。
1. 1 つのワークアイテムがルートになれる実行は最大 1 つです。
1. 実行には次の情報を記録します。
   - ルートワークアイテム。`root` 型のワークアイテムリンクで記録します。
   - セッションがワークアイテムを送信した場合は、実行を開始したセッション。`root` 型のセッションリンクで記録します。
   - 実行を開始したユーザー。
   - GitLab が実行を作成した日時。
   - 開始時にプロジェクトが使用したファクトリーアイテムとそのバージョン。
   - 開始時にプロジェクトが使用したファクトリー定義のバージョン。
1. この設計では、実行にステータスもライフサイクルもありません。
1. 実行は無期限に保持します。ルートワークアイテムを削除すると、その `root` リンクも削除しますが、実行は保持します。

### セッションの関連付け {#session-attribution}

GitLab はセッションを作成する際、セッションを `created` 型のリンクで実行に結び付け、そのセッションのステージ、トリガーキー、イベントのアクションを記録します。GitLab は後からこれらを変更しません。

ルールは、管理対象トリガーが開始するセッションにも、ファクトリーのマージリクエストに対する Duo Code Review のように、トリガーなしでファクトリーのリソースを処理するセッションにも適用します。

1. **ステージとトリガーキー。** セッションを開始した管理対象トリガーのステージとトリガーキーを使います。管理対象トリガーを持たないセッションにはトリガーキーがなく、ステージはセッションの種類に応じて固定されるか、設定されません。

   セッションのステージは、そのトリガーのステージです。これは作業のステージと一致するとは限りません。イテレーション 1 では、Plan の完了判定は Triage フローで動作します。[Software Factory ADR 004](../software_factory_configuration/decisions/004_iteration_1_stage_flow.md)を参照してください。分析時には、イベントを引き起こしたセッションを見れば、この完了判定を他の `triage` セッションと区別できます。Plan の完了判定は、同じワークアイテム上の `plan` セッションが引き起こした `triage` セッションで行います。
1. **イベントのアクション。** セッションを開始したイベントのアクションです。たとえば `requested_changes` や `pipeline_failed` があります。1 つのトリガーが複数のアクションに反応して起動することもあります。
1. **実行。** GitLab は次の順序で、最初に条件に一致した実行を選びます。
   1. **リソース。** セッションのリソースであるワークアイテムまたはマージリクエストを調べます。
      - ワークアイテムの場合は、そのワークアイテム自体から階層をさかのぼり、最も近いルートワークアイテムの実行を選びます。該当する実行がなく、セッションを開始したのが管理対象トリガーであれば、暗黙の開始となります。GitLab がそのワークアイテムでファクトリーを開始し、セッションは新しい実行に属します。ワークアイテムが属する実行は、階層だけで決まります。
      - マージリクエストの場合は、それが実行にリンクしていれば、その実行を選びます。それ以外の場合は、そのマージリクエストがクローズする各ワークアイテムから階層をさかのぼり、最も近いルートワークアイテムの実行を使います。
   1. **イベントを引き起こしたセッション。** セッションにワークアイテムがなく、マージリクエストからも実行が見つからない場合で、イベントがあるセッションから発生したなら、その発生元のセッションの実行を選びます。
   1. それ以外の場合、セッションはどの実行にも属しません。

### 実行とのリンク {#run-links}

1. 各エンティティは個別のリンクレコードを通じて実行にリンクします。リンクレコードの種類はエンティティ型ごとに分かれています。対象となるエンティティはワークアイテム、マージリクエスト、セッションです。
1. リンクの型 `root` は実行の起点を示します。リンクの型 `created` は実行によって作成されたものを示します。
1. GitLab は次の場合にリンクを書き込みます。
   - 実行を開始したときは、ルートワークアイテムおよび実行を開始したセッションを `root` 型でリンクします。
   - GitLab が実行に属するセッションを作成したときは、そのセッションを `created` 型でリンクします。
   - 実行に属するセッションが成果物を作成したときは、その成果物を `created` 型でリンクします。
1. 1 つのセッションが持つ `created` リンクは最大 1 つです。一方、複数の実行への `root` リンクを持つことはあります。たとえば、チャットセッションが複数のワークアイテムを Software Factory に送信する場合です。
1. リンクは追記専用です。エンティティが後で変わっても GitLab はリンクを変更しません。リンクを削除するのは、対応するエンティティを削除する場合だけです。
1. 1 つのエンティティは複数の実行にリンクできます。たとえば、実行 A に属するセッションがその階層の外にワークアイテムを作成し、そのワークアイテムが後から実行 B のルートになる場合です。
1. どのセッションも作成しておらず、ルートワークアイテムでもないエンティティには、リンクがありません。たとえば、人が作成したマージリクエストが該当します。

### データモデル {#data-model}

次の図は論理モデルを示します。実装時に名前や型が変わる可能性があります。

```mermaid
erDiagram
    ai_software_factory_runs ||--o{ ai_software_factory_run_work_items : "has many"
    ai_software_factory_runs ||--o{ ai_software_factory_run_merge_requests : "has many"
    ai_software_factory_runs ||--o{ ai_software_factory_run_workflows : "has many"
    duo_workflows_workflows ||--o{ ai_software_factory_run_workflows : "linked through"
    ai_flow_triggers |o--o{ duo_workflows_workflows : "Stage and trigger key copied"

    ai_software_factory_runs {
        bigint id PK
        bigint user_id FK
        bigint ai_catalog_item_version_id FK
        text factory_definition_version
        * standard_columns "sharding_key, timestamps"
    }
    ai_software_factory_run_work_items {
        bigint run_id FK
        bigint work_item_id FK
        smallint link_type "root or created"
        * standard_columns "id, sharding_key, timestamps"
    }
    ai_software_factory_run_merge_requests {
        bigint run_id FK
        bigint merge_request_id FK
        smallint link_type "created"
        * standard_columns "id, sharding_key, timestamps"
    }
    ai_software_factory_run_workflows {
        bigint run_id FK
        bigint workflow_id FK
        smallint link_type "root or created"
        * standard_columns "id, sharding_key, timestamps"
    }
    duo_workflows_workflows {
        smallint software_factory_stage
        text software_factory_trigger_key
        text trigger_event_action
        * standard_columns "id, sharding_key, timestamps"
    }
    ai_flow_triggers {
        smallint factory_stage
        text factory_trigger_key
        * standard_columns "id, sharding_key, timestamps"
    }
```

### 実行とワークアイテムの階層 {#runs-and-the-work-item-hierarchy}

```plaintext
Issue A            <- start -> run A
├── Task A1        <- start -> continues run A
│   └── Task A1a   -> run A
└── Task A2        -> run A
```

1. 子ワークアイテムで開始した場合は、ルートワークアイテムである最も近い祖先の実行を継続します。
1. あるワークアイテムを処理するセッションは、そこから階層をさかのぼって最も近いルートワークアイテムの実行に属します。
1. 祖先より先に子ワークアイテムで実行を開始した場合、子は引き続き自身の実行のルートワークアイテムとなります。最も近いルートワークアイテムが優先されるため、その子を根とする部分木も同じ実行に属し続けます。

イテレーション 1 では、Triage と Plan は入口となるワークアイテムを処理し、Build 以降はその子タスクを処理します。すべてのセッションは、入口となるワークアイテムの実行に属します。[Software Factory ADR 004](../software_factory_configuration/decisions/004_iteration_1_stage_flow.md)の問い 2 を参照してください。

### プロセスの流れ {#process-flow}

```mermaid
flowchart TD
  start["Start of the factory on a work item"] --> run[(Run)]
  run --> event["Event on a work item or merge request"]
  event --> trigger{"Managed trigger matches?"}
  trigger -- no --> other["Not a factory session"]
  trigger -- yes --> resolve["Select run: resource or implicit start, then causing session"]
  review["Session without a trigger on a factory resource"] --> resolve
  resolve --> session["Session with fixed run, Stage, and trigger key"]
  session --> artifacts["Created artifacts: work items, merge requests"]
  artifacts --> event
```

### 内部イベント {#internal-events}

1. ファクトリーのプロセスと DAP セッションで発生する既存の内部イベントには、該当する場合に実行、ステージ、トリガーキーを含めます。
1. 実行の開始を表すイベントを新設します。

## 決定事項 {#decisions}

| ADR | 決定事項 | ステータス |
| --- | --- | --- |
| [001](decisions/001_runs_and_attribution.md) | 実行を表すエンティティ、セッションと実行の関連付け、実行と他のエンティティを結ぶリンク | 採択済み |

## 未決定の事項 {#open-questions}

1. Duo Code Review や Goal フローなど、トリガーのないセッションをどのステージに割り当てるか。
1. マージリクエストが別々の実行に属するワークアイテムをクローズする場合、そのセッションをどの実行に関連付けるか。最も早く開始した実行を使う案が出ています。

## 参考資料 {#references}

- [Software Factory の設定](../software_factory_configuration/_index.md)と関連する ADR
- [dev-bureau](https://gitlab.com/gitlab-org/dev-bureau)
- [AI Catalog のバックエンドアーキテクチャ](../ai_catalog/_index.md)
