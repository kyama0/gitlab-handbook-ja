---
title: "下流の利用者"
description: "Duo Developer と他のエージェントが、実行と検証のために Workplan をどのように使用するか。"
status: ongoing
maturity: still defining
creation-date: "2026-04-16"
authors: [ "@fredericcaplette" ]
owning-stage: "~devops::plan"
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/spec_driven_development/downstream_consumers/"
upstream_sha: "60db84426cd8c717ff0748c78a8b0da9058ab5f0"
lastmod: "2026-12-16T11:29:59+11:00"
translated_at: "2026-12-17T06:13:53+09:00"
translator: "claude"
stale: false
---

SDD の詳細は、[Spec-Driven Development](_index.md)を参照してください。

**成熟度：定義中**

## 概要 {#summary}

Workplan の価値は、下流のエージェントがそれを使用することで生まれます。このページでは、Duo Developer が Workplan に基づいてどのように実装するかと、将来、Workplan に照らした検証をどのように行えるかを説明します。

## Duo Developer への引き渡し {#duo-developer-handoff}

Workplan が存在するとき、ユーザーは Implementation ウィジェットまたは Workplan パネルで **Implement** を選択します。これにより、Duo Chat を開かずに、Duo Developer フロー（`developer/v1`）が非同期に開始します（[Issue 628801](https://gitlab.com/gitlab-org/gitlab/-/work_items/628801)）。

ユーザーは、Workplan がないワークアイテムの **Plan** ドロップダウンで **Implement** を選択することもできます。これにより、ヘッダーの **Implement** ボタンと同じ利用可否のチェックを使用し、ワークアイテムを背景情報として Developer フローを開始します。計画は有効にしません（[マージリクエスト 264754](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264754)）。

Duo Developer は、Workplan を主要な仕様として扱います。ワークアイテムの説明とコメントは、追加の背景情報としてのみ使用します。また、[準備状況](readiness.md)のフィードバックの各項目を、ブロッキングでないものも含め、解決すべき指摘として扱います。各項目について、解決するか、解決しなかった理由をマージリクエストの説明に記載します（[マージリクエスト 265980](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/265980)）。

前提条件として、Duo Agent Platform のリモートフローを有効にする必要があります。**Implement** または **Update implementation** を選択すると、GitLab Credits も確認します。クレジットがない場合はクレジットに関するアラートを表示し、そこにフォーカスを移します。セッションは開始しません。クレジットの確認処理自体が失敗した場合はフローを開始します（[マージリクエスト 278545](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278545)）。Developer フローが設定されていない場合、**Implement** ボタンは無効になり、ツールチップが表示されます（[Issue 629904](https://gitlab.com/gitlab-org/gitlab/-/work_items/629904)）。

クローズされたワークアイテムでは、ウィジェットと Workplan パネルの両方で **Implement** ボタンを非表示にします（[マージリクエスト 261747](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261747)）。Developer フローの開始には CI フローの権限も必要です。GitLab Duo の共通フローアクションが `createDuoWorkflowForCiAllowed` を確認するため、CI フローを開始できないユーザーには **Implement** を表示しません（[Issue 644266](https://gitlab.com/gitlab-org/gitlab/-/work_items/644266)）。

並行した実装を防ぐため、ワークアイテムに Developer フローのセッションが作成されると、直ちにウィジェットと Workplan パネルで **Implement** を非表示にし、そのセッションがキャンセルされると再び表示します。セッションの読み込み中や読み込みに失敗した場合も、非表示のままにします（[マージリクエスト 267709](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267709)）。

Implementation ウィジェットには実装の状態が表示されます（[Issue 628976](https://gitlab.com/gitlab-org/gitlab/-/work_items/628976)）。`workplan_implementation_states` フィーチャーフラグを削除したため、ウィジェットがある場所では常に状態を確認できます（[マージリクエスト 276582](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276582)）。Workplan セグメントには **Implementation in progress**、**Implementation failed**、**Implementation canceled**、**Implementation complete** のいずれかが表示されます（[マージリクエスト 271514](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271514)）。Build セグメントには Build の状態とマージリクエストへのリンクが表示され、Duo の作業中はセッションボタンも表示されます（[マージリクエスト 271516](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271516)）。実装に失敗した場合、セッションを開始したユーザーには **Try again** が表示されます。**Try again** が利用できない場合は、前述のキャンセル時と同様に **Implement** が再表示されます（[マージリクエスト 274113](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274113)）。

**Update implementation** を選択すると、変更後の Workplan に合わせて既存のマージリクエストを更新するよう Duo Developer に依頼できます。この操作は Build セグメントの隣のメニューにあります。開いているマージリクエストが **Ready for review** または **In review** で、実行中のセッションがなく、直近の Developer フローのセッション開始後に Workplan が変更された場合にメニューが表示されます。Duo は、開いているマージリクエストのソースブランチにプッシュします。すでにマージされた作業に変更がある場合は、新しいマージリクエストを作成します（[マージリクエスト 274656](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274656)、[マージリクエスト 274330](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274330)）。

Build の状態はバックエンドで算出します。AI セッションウィジェットは、ユーザーが読み取れるセッションとマージリクエストだけを基に、実験的なフィールド `buildState`、`buildSession`、`buildMergeRequests` を公開します。一時停止したセッションは終了済み、ロックされたマージリクエストはオープンとして扱います（[マージリクエスト 271740](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271740)）。ウィジェットはこれらのフィールドを、セッションごとではなくワークアイテムごとに 1 回のリクエストで読み取ります（[マージリクエスト 277056](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277056)）。マージリクエストのみに変更があったときに Build の状態を更新する作業は、[Issue 640372](https://gitlab.com/gitlab-org/gitlab/-/work_items/640372)で追跡しています。

Workplan があるワークアイテム上のメンションで Developer フローのセッションを開始すると、担当者の割り当てをトリガーとした場合と同様に、セッションの目標に Workplan が含まれます。Duo が Workplan に従うのは、依頼がワークアイテムの実装である場合だけです。それ以外の場合は背景情報として使います。大きな Workplan の場合も、割り当てをトリガーとした場合と同じ埋め込みサイズの上限を使い、上限を超えた場合は別途取得します（[マージリクエスト 275852](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/275852)）。Workplan を埋め込む際に、目標のうち会話に割り当てる領域をどこまで使ってよいかは、[Issue 644540](https://gitlab.com/gitlab-org/gitlab/-/work_items/644540)で検討中です。

## Duo Review による検証（先送り） {#duo-review-validation-deferred}

Duo Review エージェントは、元の Workplan を評価基準として使用し、マージリクエストの変更をそれに照らして検証できる可能性があります。これは、[ワークアイテムとマージリクエストの関係](wi_mr_relationship.md)に依存します。現在のエピックには含まれません。

エピック：[ワークストリーム 1：MR での仕様遵守の強制](https://gitlab.com/groups/gitlab-org/-/work_items/21514)

## MR のマージチェック（先送り） {#merge-check-in-mr-deferred}

マージ時に、マージチェックとして Workplan を検証することは、現在のエピックには含まれません。SDD の代わりに、[Code Review Lifecycle Transformation](https://docs.google.com/document/d/1BsdLonLqNyB0QSdEiUaJJ5GNQLkr-gKx_uQNTApdfCA/edit?tab=t.0)の取り組みで扱う可能性があります。

## API サーフェス {#api-surface}

下流のエージェントは、ワークアイテムの GraphQL API と MCP ワークアイテムツールを通じて Workplan を読み取ります。[Workplan](workplan.md#api-surface)を参照してください。

## 構造化形式と生の Markdown {#structured-vs-raw-markdown}

下流のエージェントは、生の Markdown として Workplan を使用します。Workplan が、セクション、受け入れ基準、テストケースなどのより豊富な構造に発展した場合、シリアライゼーションと後方互換性への対応が必要になります。

## 決定 {#decisions}

| 日付 | 決定 | 決定者 |
| ---- | -------- | --- |
| 2026-04-17 | 下流のエージェントが使用する Workplan の形式は **Markdown** です（YAML や構造化 JSON ではありません）。Markdown は人が読みやすく、すでに GitLab の説明で一般的に使われている形式であり、利用側のシリアライゼーションのオーバーヘッドを回避できます。 | @fredericcaplette |
| 2026-09-23 | **Implement** は、Duo Chat を開く代わりに、Duo Developer を非同期に実行します。 | WS-7 |
