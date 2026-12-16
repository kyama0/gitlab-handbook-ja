---
title: "準備状況"
description: "ワークアイテムがエージェントによる実行に向けて準備できているかを示す、準備状況の設計。"
status: ongoing
maturity: still defining
creation-date: "2026-04-16"
authors: [ "@fredericcaplette" ]
owning-stage: "~devops::plan"
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/spec_driven_development/readiness/"
upstream_sha: "60db84426cd8c717ff0748c78a8b0da9058ab5f0"
lastmod: "2026-12-16T11:29:59+11:00"
translated_at: "2026-12-17T06:13:53+09:00"
translator: "codex"
stale: false
---

SDD の詳細は、[Spec-Driven Development](_index.md)を参照してください。

**成熟度：定義中**

## 概要 {#summary}

準備状況は、ワークアイテムがエージェントによる実行に向けてどの程度準備できているかを伝えます。Duo Developer に引き渡す前の、軽量な品質ゲートです。これがなければ、誰でも対象範囲が不明確なワークアイテムでエージェントを起動できてしまい、トークンを浪費し、品質の低い出力を生成します。また、ワークアイテムが引き渡しに十分な状態かどうかを示すものもありません。

準備状況は、Workplan だけでなく、ワークアイテム全体に適用します。数値の準備状況スコアがその基になっていますが、ユーザーインターフェースには数値ではなく、準備状況のレベルのみを表示します。信頼度からの名称変更は、[マージリクエスト 259555](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259555)で実装されています。

エピック：[WS-6：ワークアイテムの準備状況スコア](https://gitlab.com/groups/gitlab-org/-/work_items/23050)

ユーザードキュメント：[準備状況](https://docs.gitlab.com/user/work_items/workplan/#readiness)

## スコアリングモデル {#scoring-model}

スコアは、0 〜 100 の数値です。バージョン 1.1.0 〜 1.3.0 のスコアリング段階では、保存済みの Workplan を、ワークアイテムの説明とコメントに照らして評価します。スーパーバイザーは、3 名の評価者による 2 回の評価を調整します。

1. ルーブリック評価者は、網羅性、根拠、具体性、実現可能性と順序、完全性を採点します。網羅性の評価者は、要件と計画の手順を双方向に対応付けます。反証を試みる評価者は、誤った前提、誤った対象、問題を解決しなくても達成できてしまう成功基準がないか調べます。
1. 3 名の検証者が、それぞれの発見を突き合わせて再評価します。スーパーバイザーは、修正されたスコアをまとめ、重大な欠陥が残っている可能性がある、または残っていることが確認された場合に、結果に上限を設けます。

各回は並列に委任する設計ですが、実行環境が対応していない場合は順次実行に切り替えます。最初の評価が完了しなければ、スコアは生成しません。これらのスコアの上限は評価に影響しますが、ユーザーの実装権限には影響しません。

スーパーバイザーは、影響の大きい順に、Markdown で推奨事項も記述します。推奨事項は最大 3 件とし、一覧を埋めるために問題を作り上げることはしません。ゲートが作動した場合のゲートによる修正事項と、検証者が確認した指摘は、ブロッキングとしてマークします。ブロッキングの項目を先に並べ、3 件に絞る際にはブロッキングでない項目から削り、軽微な短所は省きます。スコアリングを実行するたびにフィードバックを書き込み、実際に有用な推奨事項がない場合は空の文字列を使うため、新しいスコアは常に以前のフィードバックを置き換えます（[マージリクエスト 7554](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7554)）。実装は、[Workplan のスコアリング設定](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/blob/main/duo_workflow_service/agent_platform/v1/flows/configs/workplan/1.1.0.yml)にあります。さらなる簡素化は、[Issue 2913](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/work_items/2913)で追跡しています。

`workplan_feedback_loop` フィーチャーフラグで有効になるフローのバージョン 2.0.0 では、バージョン 1.1.0 〜 1.3.0 でスーパーバイザーと検証者が行っていた評価を使いません。計画を保存・公開する前に採点します。反証を試みる評価者と採点担当が評価し、あらかじめ定めたルールで判定して、スコア、フィードバック、告知内容を決めます。スコアは 5 項目の評価点の合計で、レビューの結果に応じて上限を設けます。

| レビュー結果 | スコアの上限 |
| -------------- | --- |
| 反証を試みる評価者が指摘した欠陥が証拠に基づいて確認され、修正方法が不明 | 20 |
| 反証を試みる評価者が指摘した欠陥が証拠に基づいて確認され、修正方法が判明 | 50 |
| 欠陥の有無について結論が出ていないか、採点担当から指摘があり、いずれの場合も証拠がある | 75 |
| ブロッキングでない指摘が 3 件以上 | 85 |
| ブロッキングでない指摘が 2 件 | 90 |
| ブロッキングでない指摘が 1 件 | 95 |

欠陥の有無について結論が出ていない場合や、採点担当から指摘があった場合に、その項目をブロッキングとするのは、採点担当が証拠を示したときだけです。採点担当はアクセス権のあるほかの GitLab プロジェクトも読み取れます（[マージリクエスト 8721](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8721)）。計画を告知するコメントには、数値の代わりに準備状況のレベルを記載します（[マージリクエスト 8762](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8762)）。採点のタイミングは[算出](#computation)を参照してください（[マージリクエスト 8642](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8642)、[バージョン 2.0.0 の Workplan のスコアリング設定](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/blob/main/duo_workflow_service/agent_platform/v1/flows/configs/workplan/2.0.0.yml)）。

## 算出 {#computation}

スコアリングは、別のワークフローを起動せずに、[非同期 Workplan フロー](workplan-flow.md)の内部で実行します。

バージョン 1.1.0 〜 1.3.0 では、計画担当が計画を書き込んだ後に採点します。スコアリング段階では、保存済みのワークアイテムとシステムノート以外のノートを取得して評価し、スコアとフィードバックのみを書き込みます。計画は書き換えません（[マージリクエスト 7039](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7039)）。スコアリングに必要な取得が失敗した場合は、スコアリング段階を終了し、正常に書き込まれた計画の生成実行を失敗扱いにはしません。

バージョン 2.0.0 では計画を保存する前に採点します。採点と最大 1 回の修正を終えてから、1 回の `update_work_item` ステップで計画、スコア、フィードバックを一緒に書き込みます。採点に必要なデータの取得に失敗した場合は、スコアなしで計画を書き込みます。いずれかの回でエージェントが失敗した場合や、2 回目の判定に失敗した場合は、実行全体が失敗し、計画を含めて何も書き込みません（[マージリクエスト 8642](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8642)）。

スコアとフィードバックは Workplan とともに保存し、`readinessScore`、`readinessScoreFeedback`、`readinessScoreFeedbackHtml` を通じて公開します。AI Gateway のワークアイテムツールは、スコアとフィードバックの両方を永続化します（[マージリクエスト 7144](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7144)）。Duo のワークアイテムツール、MCP、GraphQL など、どの呼び出し元からでも、フィードバックを伴わずにスコアが書き込まれた場合、バックエンドは保存済みのフィードバックを消去します。これにより、新しいスコアの横に以前の推奨事項が残るのを防ぎます（[マージリクエスト 273517](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273517)）。MCP ワークアイテムツールはスコアに対応しています。フィードバックへの対応は、引き続き [Issue 627234](https://gitlab.com/gitlab-org/gitlab/-/work_items/627234)で別途追跡しています。

準備状況の利用可否は、GraphQL でも REST の `agent_plan` 機能でも、ワークアイテムのルート名前空間の `workplan` フィーチャーフラグに従います。サブグループ、プロジェクト、ユーザーに対してのみ `workplan` を有効にしても、スコアは表示されません。従来の `workplan_score` フラグは削除しました（[マージリクエスト 268375](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268375)、[マージリクエスト 271667](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271667)）。

## 表示 {#display}

Implementation ウィジェットは、ゼロを含む数値のスコアがある場合に、準備状況インジケーターを表示します。

| スコア | レベル | インジケーターの色 |
| ----- | ----- | --------------- |
| 0–39 | Low | エラー |
| 40–79 | Medium | 警告 |
| 80–100 | High | 成功 |

インジケーターバーは、0–100 の範囲に制限されたスコアに応じて伸びるため、スコアが 85 の場合と 100 の場合では見た目が異なります。レベル、色、ラベルには、引き続き上記のしきい値を適用します（[マージリクエスト 263153](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/263153)）。

**Readiness details** は、**Readiness** というタイトルのオーバーレイドロワーを開きます。タイトルは、どのスコア状態でも同じです。フィードバックがある場合は、ドロワーの本文で **How to improve readiness** という見出しの下に表示するため、状態ごとの他のコンテンツを表示する余地を残せます（[マージリクエスト 263908](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/263908)）。フィードバックが空で読み込みが成功した場合、ドロワーには **Ready to implement** と短い説明を表示します（[マージリクエスト 267040](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267040)）。ドロワーは独自のクエリでレンダリング済みのフィードバックを取得します。ドロワーを閉じている間はクエリを実行せず、その後はキャッシュから取得します。スコアが変わるか、Workplan の実行が完了するとフィードバックを再取得するため、ページを再読み込みしなくても最新のフィードバックをドロワーに表示します（[マージリクエスト 265399](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/265399)、[マージリクエスト 265706](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/265706)）。フィードバックの読み込み中は、ドロワーにスケルトンを表示します。読み込みに失敗すると、**Try again** を含むインラインエラーを表示します。準備状況の説明はドロワーのフッターに固定します（[マージリクエスト 264391](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264391)）。準備状況のレベルはウィジェット内に維持します。ドロワーを開いても、ワークアイテムのサイズや URL は変わりません。閉じると、開くきっかけとなった要素にフォーカスを戻します（[マージリクエスト 259135](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259135)）。

スコアがない場合、Readiness セグメントには、実験的な `readinessScoreStatus` フィールドが示すステータスを表示します。このフィールドはスコアと最新の `workplan/v1` の実行に基づき、`EVALUATING`、`EVALUATED`、`FAILED`、`CANCELED`、`NOT_EVALUATED` のいずれかを返します（[マージリクエスト 262079](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/262079)）。フローがスコアを算出している間は **Evaluating...** を表示します。**Evaluation failed**、**Evaluation canceled**、**Not evaluated** の各状態では、再試行の方法をツールチップで案内します（[マージリクエスト 264958](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264958)、[Issue 642079](https://gitlab.com/gitlab-org/gitlab/-/work_items/642079)）。

このフィールドが `EVALUATING` を返すのは、実行中のフローが計画を書き込んだ後だけです（[マージリクエスト 274505](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274505)）。そのため、ページを再読み込みすると、スコアの算出中もウィジェットに **Ready for review** と **Implement** が表示されます。ここまでの動作はバージョン 1.1.0 〜 1.3.0 のものです。バージョン 2.0.0 では計画とスコアを一緒に書き込むため、**Evaluating...** が表示されるのは一瞬です（[マージリクエスト 8642](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8642)）。2.0.0 向けにステータスの判定処理を変更する必要があるかどうかは、まだ追跡していません。計画を再生成するときは、新しい計画が保存されるまで Readiness は非表示です（[マージリクエスト 274908](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274908)）。実行が失敗またはキャンセルされた後に計画を手動で編集しても、`FAILED` または `CANCELED` を返す場合があります（[Issue 640164](https://gitlab.com/gitlab-org/gitlab/-/work_items/640164)）。

## 動作 {#behavior}

今回のイテレーションでは、準備状況は助言としてのものです。ユーザーは、準備状況のレベルにかかわらず実装を開始できます。これにより、厳格な承認ゲートを避けながらも、ワークアイテムのさらなる詳細化が必要なときにそれを示せます。

今後のイテレーションでは、次のものが追加される可能性があります。

- しきい値を下回る場合の引き渡しに対する、特定のロールに限定した承認ゲート。
- しきい値を上回る場合の自動引き渡しなど、プロジェクト単位のポリシー。
- スコアの履歴。
- プロジェクト所有者が設定できる基準。
- マージリクエストがどの程度 Workplan に沿っているかを示す、別のスコア。

## 未解決の質問 {#open-questions}

- 計画生成前にもスコアリングするかどうか。独立した `readiness_score/v1` フロー、その `workItemGenerateReadinessScore` ミューテーション、および `readiness_score_on_workhorse` フラグを削除したため、スコアリングは `workplan/v1` 内でのみ実行します。独立したスコアリングが必要になれば、専用フローを再導入できます（[マージリクエスト 271836](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271836)）。
- Workplan フロー自体がフィードバックをどう反映するか。バージョン 2.0.0 では、`workplan_feedback_loop` フィーチャーフラグを有効にすると、人が計画を確認する前に、レビュー結果を再計画担当に 1 回戻します（[Issue 3609](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/work_items/3609)、[マージリクエスト 8642](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8642)）。最初のレビューにブロッキングの指摘があれば、再計画担当が計画を修正し、修正後の計画を再度レビューして採点します。対象範囲を広げるか、人にしか答えられない質問への回答を得なければ指摘に対応できない場合は、計画を維持し、その判断を「Assumptions」に記録します。フィードバックには計画で前提とした内容を列挙します。このバージョンは 1.3.0 を基にしています。前提とした内容をユーザーに表示する作業は、[Issue 3920](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/work_items/3920)で追跡しています。人の入力を必要とするフィードバックが残った場合にフローを一時停止することと、その判断にしきい値を用いるかどうかは、[Issue 4009](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/work_items/4009)で検討しています。
- 引き渡し前の警告に対するデフォルトのしきい値。
- スコアの履歴を保存するか、現在のスコアのみを保存するか。
