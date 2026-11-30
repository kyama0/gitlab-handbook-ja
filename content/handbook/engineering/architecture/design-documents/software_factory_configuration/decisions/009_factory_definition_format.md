---
title: 'Software Factory ADR 009：ファクトリー定義の形式'
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/software_factory_configuration/decisions/009_factory_definition_format/
upstream_sha: 47aaa9097bf954de99cc92d1eb6eaa15e3d199ea
lastmod: 2026-11-30T20:16:00Z
translated_at: "2026-12-01T06:17:35+09:00"
translator: codex
stale: false
---

## ステータス {#status}

採択済み。この ADR は形式の原則を定めます。詳細は、ファクトリー定義をプロダクトに追加するマージリクエストで決定します。[実装するマージリクエストで決定する事項](#settled-by-the-implementing-merge-request)を参照してください。

## 背景 {#context}

ファクトリー定義は、すべてのファクトリーに共通する動作を定めます。ファクトリーごとに異なるのは設定で、定義は共通です。[ADR 007](007_two_layers.md)を参照してください。現在、定義は Sync のコード内に記述されています。M2 の終了までは、プロダクト外でもそのコピーを開発します。[ADR 002](002_product_owns_the_factory.md)を参照してください。

一方で加えた変更を、書き換えずにもう一方に取り込むには、2 つのコピーに共通の形式が必要です。定義にはバージョンと最小バージョンも必要です。[ADR 008](008_definition_changes_reach_projects.md)を参照してください。

データとコードにはどちらにも前例があります。基盤フローは、フローの動作を AI Gateway 内でバージョン管理する YAML ファイルに定義し、モノリスでの実行方法を Ruby で定義します。CI はテンプレートをモノリス内の YAML ファイルとして提供します。

## 決定 {#decision}

1. **ファクトリー定義はデータです。** コードではなく、モノリス内の YAML ファイルに記述します。フィーチャーフラグなどのロジックは引き続き Sync に置きます。
1. **プロダクトの形式を基準にします。** プロダクト外で開発するコピーがプロダクトの形式に従い、その逆にはしません。
1. **定義にはバージョンと最小バージョンを設けます。** [ADR 008](008_definition_changes_reach_projects.md)を参照してください。
1. **ファクトリーの設定を参照するには、あらかじめ決められたプレースホルダーだけを使います。** これらはプロダクトが定義し、たとえばステージのステータスや設定を表します。プロダクトは定義を読み込む際に、すべてのプレースホルダーを検証します。
1. **トリガーはフロートリガー API の形式に合わせて記述します。**
1. **この形式で表現できないものは、ADR を通じて決定してから** Sync のコードに組み込みます。

### 実装するマージリクエストで決定する事項 {#settled-by-the-implementing-merge-request}

以下は、定義をプロダクトに追加するマージリクエストに向けた提案です。この決定には含まれず、マージリクエストで変更できます。

- 定義のバージョンごとにファイルを 1 つ用意します。
- プレースホルダーは CI 入力と同じ構文の `$[[ ... ]]` で記述します。
- 定義を構成するのは `flows`、`requires`、`entry_work_item_types`、`triggers` です。
- `requires` は、有効なフローやプロジェクト設定など、セットアップ時に自動で確認できるものに限定します。フィーチャーフラグは一時的なものなので、定義には含めず、Sync のコードに残します。
- 各トリガーは、自身が属するステージを `stage` で指定します。どのステージにも属さない場合は、必要とするステージを `requires_stage` で指定します。
- `on_finish` は、ファクトリー内で次に有効なステージを指す `next`、または特定のステージに作業を送ります。
- まだ基盤フローになっていないフローを定義から参照する方法を決めます。

### 実装するマージリクエストで示すべきこと {#what-the-implementing-merge-request-must-show}

詳細はマージリクエストで決定できますが、この形式で現在のファクトリーの動作を実現できることを、次のとおり示す必要があります。

1. **現在ファクトリーが実行している処理を実行できること。** `schema: 2` を使用するプロジェクトでは、Sync は [ADR 005](005_what_sync_creates.md)の 7 つのトリガーを過不足なく構築します。既存のトリガーとフィールドごとに比較して確認します。
1. **現在ファクトリーが使っている値がすべて網羅されていること。** [ADR 003 の変更点](003_iteration_1_schema.md#changes-from-the-file-in-use-today)にあるすべてのキーは、同 ADR の説明どおり、プレースホルダーから参照できるか、定義に含まれるか、各ステージのフローが読み込む `metadata` に含まれます。
1. **何も説明なしに省略しないこと。** 現在のファイルに含まれる設定項目のうち、この形式で表現できないものはすべてマージリクエストに列挙し、関連する ADR へのリンクか、ファクトリーから外した理由を添えます。
1. **有効なステージ、手動のステージ、チェックポイントのあるステージが機能すること。** 無効または手動のステージのトリガーは作成しません。どのステージにも属さないトリガーは、そのトリガーが必要とするステージが有効な場合に限って作成します。ADR 003 が許容するどの組み合わせでも、`next` は正しいステージを指します。チェックポイントではフローの終了後に作業が止まり、無効または手動のステージを指す送り先は却下されます。
1. **バージョンが [ADR 008](008_definition_changes_reach_projects.md)のとおりに機能すること。** 古いバージョンからトリガーを構築したプロジェクトには**更新**が表示され、最小バージョンより古いバージョンから構築したプロジェクトではトリガーが無効になります。
1. **定義の読み込み時に検証すること。** 不明なプレースホルダーや無効な定義は、トリガーが起動する前の、定義を読み込む段階でエラーになります。
1. **プロダクト外のコピーも同じ形式に従えること。** マージリクエストには、現在使用中の定義と、それをこの形式に書き換えたものを並べて掲載し、変更を機械的に取り込めることを示します。

マージリクエストは、19.7 マイルストーンが終了する 2026 年 12 月 11 日までにマージします。それまでに決まらない事項は、未決定のままにせず ADR で扱います。

### 記述例 {#illustration}

以下は上記の提案の記述例で、決定には含まれません。

```yaml
version: 1
minimum_version: 1

flows:
  generate_workplan: { foundational: workplan/v1 }
  developer: { foundational: developer/v1 }
  triage: { foundational: triage/v1 }
  relay: { foundational: relay/v1 }

requires:
  flows_enabled: [generate_workplan, developer, triage, relay]
  project_settings: [auto_duo_code_review_enabled, duo_code_review_decisions_enabled]

entry_work_item_types: [Issue]

triggers:
  triage:
    stage: triage
    flow: triage
    event: work_item
    when:
      action: [status_changed]
      status.name: ["$[[ status.triage ]]"]
      work_item_type: ["$[[ entry_work_item_types ]]"]
    on_finish: null

  approved_plan:
    stage: triage
    only_if: "$[[ status.plan_approved ]]"
    flow: triage
    event: work_item
    when:
      action: [status_changed]
      status.name: ["$[[ status.plan_approved ]]"]
      work_item_type: ["$[[ entry_work_item_types ]]"]
      software_factory_enabled: [true]
    on_finish: null

  plan:
    stage: plan
    flow: generate_workplan
    event: work_item
    when:
      action: [status_changed]
      status.name: ["$[[ status.plan ]]"]
      work_item_type: ["$[[ entry_work_item_types ]]"]
    on_finish:
      status: "$[[ status.triage ]]"

  build:
    stage: build
    flow: developer
    event: work_item
    when:
      action: [status_changed]
      status.name: ["$[[ status.build ]]"]
      software_factory_enabled: [true]
    on_finish:
      status: next
      merge_requests_ready: "$[[ stages.build.mark_merge_requests_ready ]]"

  review_loop:
    stage: review
    flow: developer
    event: merge_request
    when:
      action: [requested_changes, pipeline_failed]
      created_by_flow: [true]
      draft: [false]

  merge_conflict:
    stage: review
    flow: developer
    event: merge_request_code_conflict
    when:
      created_by_flow: [true]
      draft: [false]

  relay:
    requires_stage: build
    flow: relay
    event: merge_request
    when:
      action: [merged]
      created_by_flow: [true]
      draft: [false]
      closes_blocking_work_item: [true]
```

Triage と Relay はまだ基盤フローではありません。基盤フローになるまでは、定義からは GitLab プロジェクトが所有する AI Catalog のフローとして参照します。[ADR 002](002_product_owns_the_factory.md)を参照してください。具体的な参照方法は、実装するマージリクエストで決定します。

## 決定の影響 {#consequences}

- 定義の変更は、バージョン管理されたファイルへの変更となり、プロダクトの他の変更と同じようにレビューします。
- プロダクト外で開発するコピーとプロダクト内のコピーを 1 行ずつ比較できます。
- 定義で表せるのは、この形式が許容する内容だけです。形式で表現できないロジックは Sync に残し、ADR を通じて決定します。
- 定義を読み込むローダーと、定義を検証するスキーマを開発する必要があります。

## 代替案 {#alternatives}

**現在の Sync と同様にコードで記述する。** 新たな仕組みを開発する必要がなく、ロジックを簡単に追加できます。プロダクト外で開発するコピーを同じ形式にできないため、すべての変更を手作業で書き換える必要があります。バージョンはコード内の定数になります。

**プロダクト外で開発するコピーの形式を使う。** プロダクトに変更を取り込む際の書き換えは不要です。一方、外部コピーの形式が変わるたびに、プロダクトの形式も変わります。
