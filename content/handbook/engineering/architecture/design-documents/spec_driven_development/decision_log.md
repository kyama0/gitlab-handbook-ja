---
title: "意思決定ログ"
description: "人とエージェントのための、ワークアイテムに関する決定を記録する意思決定ログの設計。"
status: ongoing
maturity: still defining
creation-date: "2026-04-16"
authors: [ "@fredericcaplette" ]
owning-stage: "~devops::plan"
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/spec_driven_development/decision_log/"
upstream_sha: "60db84426cd8c717ff0748c78a8b0da9058ab5f0"
translated_at: "2026-12-17T06:13:53+09:00"
translator: claude
stale: false
lastmod: "2026-12-16T11:29:59+11:00"
---

SDD の詳細は、[Spec-Driven Development](_index.md)を参照してください。

**成熟度：定義中**

## 概要 {#summary}

意思決定ログは、ワークアイテムに関する決定の記録です。各決定の理由をワークアイテムのそばに保持し、履歴がチャットやコメントスレッドに埋もれないようにします。人とエージェントの両方が読み書きします。

複雑なワークアイテムで多くの調整が必要なとき、保留中の質問は埋もれがちです。また、解決済みの決定をすべて説明に追加すると、説明が長くなりすぎます。後から参加した人は、状況の把握に長い時間を費やします。エージェントが加わるとコラボレーションはさらに速く進むため、人と他のエージェントは、人とエージェントの会話で行われた決定を確認する必要があります。

今回のイテレーションでは、意思決定ログは長期間存続するアーティファクトではありません。その存続期間はワークアイテムに結び付いています。

エピック：[WS-5：意思決定ログ](https://gitlab.com/groups/gitlab-org/-/work_items/21552)

ユーザードキュメント：[意思決定ログ](https://docs.gitlab.com/user/work_items/workplan/#decision-log)

## 対象範囲 {#scope}

- Issue とタスク、およびそれらに基づくカスタムのワークアイテムタイプで利用できます。
- ワークアイテムに意思決定ログを設けるために、Workplan や AI 計画は必要ありません。
- 決定の読み取り、作成、更新、削除には、それぞれ専用の権限があり、いずれにも内部ノートへのアクセス権が必要です。これらの権限は Planner および Reporter 以上のロールに付与され、監査担当者は対象外です（[マージリクエスト 270798](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270798)）。決定を扱うサービス、ウィジェット、GraphQL ミューテーション、`decisions` フィールドがこれらの権限を確認するため、Guest ロールの作成者や担当者は決定を読み取ることも変更することもできません（[マージリクエスト 272369](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272369)、[マージリクエスト 273295](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273295)）。トークンの場合、これらの権限にはワークアイテムの既存のスコープを使用します。
- 意思決定ログは、ワークアイテムのヘッダーからサイドパネルで開きます。ヘッダーのボタンには、解決済みでアーカイブされていない決定の件数を表示します。今回のイテレーションでは、未解決の決定は保存しますが、パネルには表示しません（[Issue 631883](https://gitlab.com/gitlab-org/gitlab/-/work_items/631883)）。

## データモデル {#data-model}

決定は、専用のテーブル `work_item_decisions` と `work_item_decision_options` に保存し、ワークアイテムと結合します。バックエンドの作業は、[データモデルとバックエンドのエピック](https://gitlab.com/groups/gitlab-org/-/work_items/22374)で追跡しています。

既存のモデルでは、タイムスタンプから決定の状態を判定します。

- `active`：解決とアーカイブのタイムスタンプがない、未解決の決定です。
- `resolved`：解決のタイムスタンプがあり、アーカイブのタイムスタンプがない決定です。
- `archived`：アーカイブのタイムスタンプがある決定です。

このライフサイクルでは、選択肢を持つ未解決の質問を作成し、後から解決できます。また、結果を直接記録するために、初めから解決済みの決定を作成することもできます。

API とモデルでは、決定が答える質問に `question` を使用します。移行中は、作成と更新のミューテーションが、従来の `title` 引数とともにこの引数を受け付けます（[マージリクエスト 259900](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259900)）。データベースのカラム名の変更は、別のフォローアップとして行います。

ワークアイテムを移動または複製すると、その決定も新しいワークアイテムにコピーされます。決定内のノートやスレッドのリンクはコピー先のノートを指し、コピーされた「決定を記録しました」というノートはコピー先の決定にリンクします（[マージリクエスト 275542](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/275542)、[マージリクエスト 276610](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276610)）。コピー先の各決定には、元の説明のバージョンが引き継がれます。移動後は元のワークアイテムで決定への書き込みを拒否し、Duo による説明の書き換えもスキップします（[マージリクエスト 278189](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278189)、[マージリクエスト 277718](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277718)）。移動と決定への書き込みが重なった場合は、一方の処理が終わるまで他方が待機します（[マージリクエスト 279888](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279888)）。ノートをコピーする際に取りこぼした説明のバージョンもコピーする変更はレビュー中です（[マージリクエスト 279369](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279369)）。

1 つのワークアイテムに記録できる決定は約 100 件です。これは安全のための目安です。ロックを取得せずにチェックするため、同時に作成すると数件超えることがあります。また、移動と複製では、すべての決定をコピーするためにこのチェックを省略します。解決済みやアーカイブ済みの決定も、移動や複製の対象になり削除できないため、件数に含めます。上限に達すると新規作成を拒否し、ログに記録して内部イベントを送信します。実際の利用件数が上限に近づけば、上限を引き上げられます（[マージリクエスト 277170](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277170)）。

## 操作 {#interactions}

[フロントエンドのエピック](https://gitlab.com/groups/gitlab-org/-/work_items/22375)で追跡している最初のイテレーションは、次のとおりです。

- 決定を手動で記録します。必須の項目は、決定、決定者、背景情報です。任意の項目は、理由と出典へのリンクです。
- 各決定をカードとして表示します。決定、その決定が答える未解決の質問、決定者と決定時期、決定の出典、背景情報と理由を含めます。
- 決定を、その決定に至ったスレッドとコメントにリンクします。
- 決定のテキストと決定者を編集したり、決定を削除またはアーカイブしたりします。アーカイブされた決定は、表示切り替えで表示できます。
- ワークアイテムの UI で Duo の質問を解決すると、対応する決定も解決します。決定を作成または選択することで、任意のスレッドを解決する汎用的なアクションは、引き続き [Issue 603073](https://gitlab.com/gitlab-org/gitlab/-/work_items/603073)で追跡しています。
- `/decision` クイックアクションと **Resolve with decision** オプションは、[Issue 634656](https://gitlab.com/gitlab-org/gitlab/-/work_items/634656)で合意され、`decision_log` フィーチャーフラグの下でマージされました（[マージリクエスト 274331](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274331)、[マージリクエスト 274333](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274333)）。返信が `/decision <text>` だけの場合、決定はスレッドの最初のコメントにリンクされます。返信にほかのテキストがあれば、その返信にリンクされます。決定者はコマンドを実行したユーザーで、決定は解決済みとして記録されます。他のクイックアクションと同様に、`/decision <text>` だけのコメントは投稿されません。`/decision` はトップレベルのコメントでも利用できます。**Resolve with decision** を選ぶと、そのスレッドの決定フォームが開きます。このオプションが表示されるのは、ワークアイテムに意思決定ログがある場合だけです。マージリクエストの **Resolve with new issue** と同様に、フォームには保存するとスレッドが解決されることを表示し、チェックボックスは使いません。保存に失敗するとスレッドは開いたままです。決定を作成できないユーザーにこのオプションを表示しないようにする作業は、今後の対応です（[Issue 646764](https://gitlab.com/gitlab-org/gitlab/-/work_items/646764)）。表示の判定には `createWorkItemDecision` 権限を使います。これは、パネルで **New decision** を非表示にするため、レビュー中の [マージリクエスト 278905](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278905)で追加する権限です。
- 決定を記録または解決すると、そのカードに直接リンクするシステムノートをアクティビティフィードに作成します。ノートは、意思決定ログの可視性ルールに従います（[マージリクエスト 259191](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259191)）。
- アーカイブされた決定へのリンクを開くと、アーカイブ済みの決定を表示する切り替えをオンにし、そのカードが見える位置までスクロールします。存在しない決定へのリンクを開くと、閉じられる警告を表示し、他の決定は引き続き表示します（[マージリクエスト 263112](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/263112)）。

後のイテレーションに先送りしたものは、次のとおりです。

- 否定的な決定も含め、既存の active、resolved、archived の状態を超える承認のライフサイクル。
- 決定の担当者と、それにより作成する To-Do アイテム。
- 子ワークアイテムの決定を最上位のエピックまで伝播させること。
- 決定のカテゴリ、順序、決定を別の決定で置き換えること。

## エージェント {#agents}

- Workplan フローのサービスアカウントが有効な明確化のための質問を投稿すると、バックエンドは未解決の決定を作成します。質問、選択肢、ディスカッション、ワークフローへの参照を保存します。
- ユーザーがワークアイテムの UI で質問スレッドを解決すると、フロントエンドは対応する決定を解決します。このためには、ワークアイテムで意思決定ログが利用可能である必要があります。エラーへの対応や以前の質問については、[人の関与](human-in-the-loop.md#relationship-to-the-decision-log)を参照してください。

## 可観測性 {#observability}

内部イベントで、解決済みとしての決定の記録、未解決の決定の解決、意思決定ログのパネルのオープンを追跡します。解決イベントには、どのように決定したかを含めます。未解決の質問を作成しただけでは、解決済みの決定として集計しません（[マージリクエスト 261013](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261013)）。

未解決の決定の編集、アーカイブ、削除でもイベントを送信します。これらのイベントには、ワークアイテム、決定、リクエスト元（Web UI、API、または AI ワークフロー）を含めます（[マージリクエスト 263772](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/263772)）。パネルの表示イベントには、ワークアイテム ID と、ディープリンクとヘッダーボタンのどちらからパネルを開いたかを含めます（[マージリクエスト 264363](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264363)）。

Workplan フローが Duo の質問を投稿すると、ペイロードが有効で未解決の決定を作成したか、無効だったかをイベントに記録します（[マージリクエスト 267241](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267241)）。回答なしで解決した Duo の質問は、`reject_all` ではなく `skipped` として記録します（[マージリクエスト 267690](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267690)）。

## 決定 {#decisions}

| 日付 | 決定 | 決定者 |
| ---- | -------- | --- |
| 2026-09-09 | 意思決定ログは、Workplan と AI 計画から独立しています。そのレンダリングは、AI 計画ウィジェットから分離されています（[Issue 624791](https://gitlab.com/gitlab-org/gitlab/-/work_items/624791)）。 | WS-5 |
| 2026-09-15 | 意思決定ログは Free ティアで提供できますが、優先事項ではありません（[Issue 628417](https://gitlab.com/gitlab-org/gitlab/-/work_items/628417)）。それまでは、`ai_workflows` のライセンス対象機能によって利用を制限します。 | @gweaver, @nickbrandt |

## 未解決の質問 {#open-questions}

- パネルで未解決の決定とその選択肢をどのように表示するか（[Issue 631615](https://gitlab.com/gitlab-org/gitlab/-/work_items/631615)）。
- 解決済みの決定を再オープンする際に、その決定を直接変更するか、別の決定で置き換えるか（[Issue 632762](https://gitlab.com/gitlab-org/gitlab/-/work_items/632762)）。
- アーカイブされたプロジェクトでの動作（[Issue 632270](https://gitlab.com/gitlab-org/gitlab/-/work_items/632270)）。
