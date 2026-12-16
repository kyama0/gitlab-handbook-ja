---
title: "Workplan"
description: "作業をどのように行うかを記載し、下流のエージェントが使用する、ワークアイテム上の Markdown アーティファクトである Workplan の設計。"
status: ongoing
maturity: mature
creation-date: "2026-04-16"
authors: [ "@fredericcaplette", "@vanessaotto" ]
owning-stage: "~devops::plan"
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/spec_driven_development/workplan/"
upstream_sha: "60db84426cd8c717ff0748c78a8b0da9058ab5f0"
lastmod: "2026-12-16T11:29:59+11:00"
translated_at: "2026-12-17T06:13:53+09:00"
translator: "codex"
stale: false
---

SDD の詳細は、[Spec-Driven Development](_index.md)を参照してください。

**成熟度：成熟**

## 概要 {#summary}

Workplan は、ワークアイテムに添付する Markdown ドキュメントです。SDD フローの中心的なアーティファクトであり、人とエージェントが形作り、その後、下流で Duo Developer や他のエージェントが使用します。

ワークアイテムの説明（仕様）には、なぜ、何を行うかを記載します。Workplan に記載するのは、どのように行うかのみです。なぜ、何を行うかの変更は説明に記載し、Workplan はそれに従います。Workplan がどのように行うかに重点を置くよう、生成プロンプトを更新する作業は、[Issue 630891](https://gitlab.com/gitlab-org/gitlab/-/work_items/630891)で追跡しています。

エピック：[WS-2：仕様からコードまでのユーザージャーニーの構築](https://gitlab.com/groups/gitlab-org/-/work_items/22703)

ユーザードキュメント：[Workplan](https://docs.gitlab.com/user/work_items/workplan/)

## 名称 {#naming}

計画の名称は **Workplan** で、1 語で表記します。親ウィジェットの名称は **Implementation** です。`AgentPlan` は旧コード名で、今もバックエンドと GraphQL に残っています。API の互換性、データベースのテーブル、オブジェクトストレージのパスを含むバックエンドの名称統一は、[Issue 630474](https://gitlab.com/gitlab-org/gitlab/-/work_items/630474)で追跡しています。

## データモデル {#data-model}

Workplan は、別のテーブル `work_item_agent_plans` に保存し、`work_item_id` でワークアイテムに結合します。Issue のテーブルは大きすぎるため、直接拡張できません。Workplan の内容と準備状況スコアのフィードバックはオブジェクトストレージに保存できるため、読み取りにネットワークの往復が必要になることがあります。各フィールドには、それぞれ保存するペイロードとポインターカラムがあるため、Workplan に内容があるかを確認する際は、オブジェクトストレージではなく `content_file` カラムを読み取ります（[マージリクエスト 251354](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/251354)）。

このテーブルには、ワークアイテムで AI 計画が有効かどうか（`ai_planning_enabled`）と、準備状況スコアも保存します。

## API サーフェス {#api-surface}

Workplan は、GraphQL ウィジェット型 `WorkItemWidgetAgentPlan` を通じて公開します。主なフィールドは、次のとおりです。

| フィールド | 説明 |
| ----- | ----------- |
| `aiPlanningEnabled` | ワークアイテムで AI 計画が有効かどうか。 |
| `content`, `contentHtml` | Workplan の Markdown と、そのレンダリング済み HTML。1 リクエストにつき、1 つのワークアイテムに対してのみ解決できます。 |
| `hasContent` | Workplan に内容があるかどうか。データベースのカラムから読み取るため、一覧のすべてのワークアイテムについてリクエストできます。 |
| `updatedAt` | Workplan レコードの最終更新日時。準備状況スコア、そのフィードバック、または AI 計画の設定が変わった場合にも変わります。Workplan に内容がない場合は null です（[マージリクエスト 262844](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/262844)）。 |
| `generationStatus` | 最新の `workplan/v1` フローのステータス。`NOT_STARTED`、`GENERATING`、`NEEDS_INPUT`、`COMPLETED`、`CANCELED`、`FAILED` のいずれかです。 |
| `latestWorkflowId` | 実験的なフィールドです。最新の `workplan/v1` ワークフローのグローバル ID です。実行がない場合やユーザーに `read_duo_workflow` 権限がない場合は null です。1 リクエストにつき、1 つのワークアイテムに対してのみ解決できます（[マージリクエスト 267094](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267094)）。 |
| `questions`, `openQuestionsCount` | すべての Workplan 実行のフローノートのスレッドを古い順に並べたもので、回答済みの状態と未解決の件数はスレッドの解決状況に基づきます。1 リクエストにつき、1 つのワークアイテムに対してのみ解決できます。[質問間の移動と現在の制約](human-in-the-loop.md#question-navigation)を参照してください。 |
| `readinessScore`, `readinessScoreFeedback`, `readinessScoreFeedbackHtml` | 準備状況スコア、その Markdown の説明、レンダリング済み HTML。フィードバックは、1 リクエストにつき、1 つのワークアイテムに対してのみ解決でき、準備状況ドロワーを開いたときに取得します。 |

非同期フローは、`WorkItemGenerateWorkplan` と `WorkItemResumeWorkplan` の各ミューテーションで開始および再開します。[非同期 Workplan フロー](workplan-flow.md)を参照してください。

Workplan は、MCP ワークアイテムツールを通じても読み書きできるため、外部のエージェントやツールが利用できます。`get_work_item` は、ティア、`workplan` フィーチャーフラグ、ワークアイテムタイプに関する同じ条件を適用したうえで、計画の内容を返します。計画がない場合は null を返します。一覧を取得するツールは計画の内容を返しません（[マージリクエスト 262475](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/262475)）。ワークアイテムの REST API には、内容、準備状況スコア、フィードバックを扱う `agent_plan` 機能があり、`work_item_rest_api` フィーチャーフラグで制御します（[マージリクエスト 259712](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259712)）。

## ウィジェット {#widget}

Implementation ウィジェットは、デフォルトでは非表示です。ユーザーが、ワークアイテムのヘッダーの最初のアクションである分割ボタン **Plan** を選択すると、ワークアイテムの AI 計画が有効になります。ドロップダウンの **Create workplan manually** は、生成を開始せずに計画を有効にし、Workplan エディターを開きます。この操作は **Plan** が無効な場合も利用できます（[マージリクエスト 264753](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264753)）。Workplan フローを開始できないユーザーには、**Plan** もそのドロップダウンも表示されません（[マージリクエスト 271330](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271330)）。ドロップダウンの最後には **Implement** もあり、Workplan なしで Duo Developer を開始します。計画は有効にしません。Developer フローを実行できない場合、**Implement** を無効にし、その理由を説明するポップオーバーを表示します（[マージリクエスト 264754](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264754)、[マージリクエスト 266949](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/266949)）。計画が有効になった後、ウィジェットには次のものを表示します。

- Workplan のステータス。未作成、ワークアイテムのレビュー中、生成中、入力待ち、レビュー準備完了、キャンセル、失敗のいずれかです。
- [準備状況](readiness.md)。スコアがあれば準備状況のレベルを、まだなければ評価のステータスを表示します。
- フローが入力を待っている間の、未解決の質問の件数と質問間の移動機能。
- Workplan の表示、編集、再生成、削除、および **Implement** のアクション。

**View** は分割ボタンです。ワークアイテムを更新できるユーザーには、ドロップダウンに **Regenerate** を表示します。ワークアイテムがクローズされている場合や Workplan の編集中は **Regenerate** を非表示にします。生成を実行できない場合は無効にし、利用できない理由を示すポップオーバーを表示します（[マージリクエスト 268677](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268677)）。

生成に失敗すると、ウィジェットは **Try again** と **Create manually** を表示するため、ユーザーは引き続き Workplan を手動で記述できます。生成がキャンセルされた場合は、エラーの色ではなく中立的なステータスの色を使用します（[マージリクエスト 266500](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/266500)）。

フローを開始または再開すると、そのセッションを Duo ドロワーで開きます。これには、**Plan**、**Generate**、**Regenerate**、**Try again**、**Continue** が含まれます。セッションの開始または再開中は、そのきっかけとなったアクションを非表示にし、読み込み中のボタンの代わりに **Preparing...** のプレースホルダーをウィジェットに表示します（[マージリクエスト 269975](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269975)）。フローが入力を待っている間はウィジェットのポーリングを停止し、**Continue** の後に再開します（[マージリクエスト 267874](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267874)）。生成した Workplan は要求されたときにのみ開くため、バックグラウンドの実行が完了してもユーザーの作業を中断しません。Workplan のステータスの横にあるアイコンのみの **View session** ボタンは、最新の Workplan セッションを Duo ドロワーで開きます。もう一度選択するとドロワーを閉じます。このボタンは、フローがワークアイテムをレビュー中または Workplan を生成中の場合と、初回の実行で Workplan が作られる前に失敗した場合に表示します。フローが入力待ちの場合やユーザーにセッションの読み取り権限がない場合は非表示にします（[マージリクエスト 267096](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267096)）。

Workplan はサイドパネルで開きます。ウィジェット、そのポーリング、サブスクリプションは、表示内容の判断に `hasContent` を使用し、Workplan の内容はパネルを開いている間にのみ取得します。内容の読み込み中は、パネルにスケルトンを表示します（[マージリクエスト 266958](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/266958)）。パネルのヘッダーには、Workplan の最終更新日時を表示します（[マージリクエスト 269522](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269522)）。Workplan の追加、更新、削除を行うと、ワークアイテムにシステムノートを追加します。このノートは、Workplan を表示できないユーザーには非表示です（[マージリクエスト 269589](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269589)）。ユーザーは、必要に応じてテンプレートを使用し、Workplan を手動で作成することもできます。Workplan のテンプレートは、ファイル名が `.plan` で終わる説明テンプレートです。

ユーザーが AI によるフローを開始した場合にのみ Implementation ウィジェットを表示することは、[Issue 605174](https://gitlab.com/gitlab-org/gitlab/-/work_items/605174)で決定しました。計画を有効にした後は、無効にできません。

Workplan のセッションが作成されるたびに、AI 計画も有効になります。Software Factory のステータストリガーやメンションなど、開始のきっかけは問いません。フローの `on_session_created` フックで有効にするため、計画を書き込む前にフローが質問した場合も、ウィジェットと質問、**Continue** が表示されます（[マージリクエスト 272994](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272994)）。

Workplan の内容または準備状況スコアを書き込んだ場合も、AI 計画が有効になります。これは MCP ワークアイテムツール、REST API、GraphQL API など、すべての呼び出し元に当てはまります。MCP の `create_work_item` ツールで計画の内容を指定せずにワークアイテムを作成しても、AI 計画は有効になりません（[マージリクエスト 273516](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273516)）。

クローズされたワークアイテムに Workplan がない場合、そのワークアイテムを更新できるユーザーには、ウィジェットと **Plan** を非表示にします。更新できないユーザーには、読み取り専用のウィジェットを引き続き表示します。Workplan がある場合は、**Continue**、**Regenerate workplan**、**Implement** を非表示にしますが、Workplan の表示、編集、削除は引き続き利用できます（[マージリクエスト 264899](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264899)）。

## 生成 {#generation}

**Plan** は、非同期の `workplan/v1` フローを開始します。このフローは、ワークアイテムを詳細化し、必要に応じて明確化のための質問をして、Workplan を書き込みます。[非同期 Workplan フロー](workplan-flow.md)と[人の関与](human-in-the-loop.md)を参照してください。

## 権限と機能の利用制御 {#permissions-and-feature-gating}

1. **ライセンス対象機能**：Workplan は Premium と Ultimate ティアで利用でき、`ai_workflows` のライセンス対象機能を再利用します。
1. **ワークアイテムタイプ**：Issue とタスクです。子タスクを持つ Issue も含みます。
1. **ユーザーの権限**：Workplan の閲覧には `read_work_item_agent_plan` が必要です。Planner、Reporter およびそれ以上のロールに付与され、Guest と監査担当者は対象外です。計画には内部ノートの内容が含まれる場合があるため、内部ノートを閲覧できないユーザーにはこの権限を認めません。Workplan のシステムノートにも同じチェックを適用します。Workplan の編集時と AI 計画の有効化時には、この権限と `update_work_item` の両方を確認するため、Guest ロールの作成者や担当者は計画を変更できません。生成時と再開時には、Developer 以上に付与される `generate_work_item_agent_plan` と `update_work_item` の両方を確認します（[マージリクエスト 259719](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259719)、[Issue 634208](https://gitlab.com/gitlab-org/gitlab/-/work_items/634208)、[Issue 627951](https://gitlab.com/gitlab-org/gitlab/-/work_items/627951)）。生成時には CI フローの権限 `create_duo_workflow_for_ci` も確認し、現在は Developer 以上が必要です。フロントエンドはワークアイテムの `userPermissions` から `generateWorkItemAgentPlan` を読み取ります（[マージリクエスト 278820](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278820)）。値が false の場合、**Plan**、**Generate**、**Try again**、**Regenerate**、**Create manually** は非表示になり、ハンドラーも実行の開始を拒否します。`create_duo_workflow_for_ci` がなければこの権限も認められないため、GitLab Duo のシートを持たない Developer にもこの制限が適用されます（[マージリクエスト 271330](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271330)、[マージリクエスト 271359](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271359)）。**Continue** も非表示となり、ウィジェットには GitLab Duo フローを開始できる人が実行を続けられる旨が表示されます（[マージリクエスト 273601](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273601)）。
1. **Duo の利用可否**：Workplan の生成には、Duo Agent Platform と `workplan/v1` の基盤フローが利用可能である必要があります。Workplan の生成が利用できない場合、**Plan** と、ウィジェットの **Generate**、**Continue**、**Try again**、**Regenerate workplan** の各アクションは無効になり、その理由を説明するポップオーバーを表示します。ポップオーバーには、GitLab Duo、フロー実行、基盤フロー、Generate Workplan フローのうち、最初にチェックを通過しなかった項目を表示します。フローが見つからない場合は、直近の変更がまだプロジェクトに反映されていない可能性を示し、トラブルシューティングの該当項目へのリンクを表示します（[マージリクエスト 277296](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277296)）。手動のアクションは引き続き利用できます（[Issue 629825](https://gitlab.com/gitlab-org/gitlab/-/work_items/629825)、[マージリクエスト 262899](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/262899)）。Generate Workplan はベータ版のフローです。生成するには、グループでベータ機能と実験的な機能を有効にする必要もあります。GitLab Self-Managed の場合はインスタンスで有効にします（[マージリクエスト 276745](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276745)、[マージリクエスト 276829](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276829)）。
1. **GitLab Credits**：**Plan**、**Generate**、**Try again**、**Continue**、**Regenerate** は有効なまま、選択時に GitLab Credits を確認します。クレジットがない場合はワークアイテムの本文にクレジットに関するアラートを表示し、そこにフォーカスを移します。セッションは開始されません（[マージリクエスト 273702](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273702)）。ベータ版のフローはクレジットを消費しませんが、開始するにはクレジットが必要です。ユーザー向けドキュメントにも、Workplan の生成と再生成の前提条件としてクレジットを記載しています（[マージリクエスト 279517](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279517)）。

未完了のフォローアップは、次のとおりです。

- [`hasAgentPlan` の型ポリシーを、`widgets` フィールドの廃止後に追加する](https://gitlab.com/gitlab-org/gitlab/-/work_items/623135)

## 決定 {#decisions}

| 日付 | 決定 | 決定者 |
| ---- | -------- | --- |
| 2026-03-30 | 計画は**独立したエンティティではありません**。ワークアイテム上のウィジェットです。 | ワークショップ |
| 2026-03-31 | 出力形式は **Markdown** で、ワークアイテムのテンプレートに沿って作成します。 | @fredericcaplette |
| 2026-04-09 | ワークアイテム上の AI とのやり取りには、**同期 Duo Chat** を使用します。[非同期 Workplan フロー](workplan-flow.md)によって置き換えられました。 | @vanessaotto, @fredericcaplette |
| 2026-04-09 | 簡潔さと人の読みやすさのために、**YAML より Markdown** を使用します。 | @fredericcaplette, @vanessaotto, @timzallmann |
| 2026-04-09 | 最初のイテレーションでは **"Agent plan"** という名称です。**Workplan** に置き換えられました。 | @izzychu, @fredericcaplette |
| 2026-04-16 | ワークアイテムと結合する**別のテーブル**に保存します（Issue のテーブルは大きすぎるため拡張できません）。 | @fredericcaplette |
| 2026-04-16 | AI Gateway は、計画の読み書きのために、**既存のワークアイテムツールを拡張**します（新しいツールは作成しません）。 | @fredericcaplette |
| 2026-04-16 | 内容は、**生の Markdown** として保存および提供します。構造化スキーマや YAML フロントマターはありません。 | @fredericcaplette |
| 2026-09-09 | ウィジェットは、ユーザーがワークアイテムの AI 計画を有効にした後にのみ表示されます。 | WS-2 |
| 2026-09-22 | 計画の名称は **Workplan** で、1 語で表記します。親ウィジェットの名称は **Implementation** です。 | @nickbrandt, @brendan777 |
