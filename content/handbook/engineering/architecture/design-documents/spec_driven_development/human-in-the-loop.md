---
title: "人の関与"
description: "非同期 Workplan フローがワークアイテムのディスカッションで明確化のための質問を行い、人が回答する方法の設計。"
status: ongoing
maturity: still defining
creation-date: "2026-09-29"
authors: [ "@vanessaotto" ]
owning-stage: "~devops::plan"
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/spec_driven_development/human-in-the-loop/"
upstream_sha: "60db84426cd8c717ff0748c78a8b0da9058ab5f0"
lastmod: "2026-12-16T11:29:59+11:00"
translated_at: "2026-12-17T06:13:53+09:00"
translator: "codex"
stale: false
---

SDD の詳細は、[Spec-Driven Development](_index.md)を参照してください。

**成熟度：定義中**

## 概要 {#summary}

[非同期 Workplan フロー](workplan-flow.md)で、単独では下すべきでない判断が必要になった場合、ワークアイテムのディスカッションで明確化のための質問をします。人がそこで回答すると、フローはその回答を取り込んで続行します。たとえば、無料か有料か、誰が閲覧できるか、変更が既存の動作を壊すかといった判断です。誤った推測に基づく計画は、計画がないよりも悪いものです。

エピック：[WS-4：HITL と通知](https://gitlab.com/groups/gitlab-org/-/work_items/22772)

デザイン：[Figma の SDD イテレーションパス](https://www.figma.com/design/uJb85wjoRaj7MMvjxAmdHf/SDD-Iteration-Path?node-id=46-27205)

## ワークアイテムのディスカッションを使う理由 {#why-work-item-discussions}

- ディスカッションの質問は永続的に残ります。チャットセッションはそうではありません。
- 他の人が質問を確認し、意見を述べられます。
- ワークアイテムには、その作業に関するその他すべての情報がすでにあるため、決定をその影響先のそばに置けます。
- Workplan の生成に限らず、何かを尋ねる必要があるすべてのフローで、同じ場所を利用できます。

## 操作 {#interaction}

1. フローは質問を含むコメントを投稿し、質問、選択肢、推奨する回答を記述した、小さな機械可読のペイロードを添付します。
1. ワークアイテムは、スレッド内に質問をカードとして表示します。カードには、最大 5 つの選択肢と、フローがどれを推奨しているかを表示します。カードは、Duo ボットが作成したノートでのみ表示します。カードは `workplan` フィーチャーフラグに依存しません。有効な質問のペイロードは、ボードのドロワー内も含め、カードとして表示します。フラグが有効な間に投稿された質問は、フラグを無効にした後も回答できますが、生成と再開は引き続きバックエンドでブロックします（[マージリクエスト 264177](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264177)）。
1. ユーザーは、選択肢を選んで回答します。一部の質問では、複数の回答を受け付けます。自由記述で回答することもできます。
1. 適切な選択肢がない場合、ユーザーはそれらを却下できます。フローが次に何をするかの判断材料となるため、説明が必要です。
1. 回答すると、選択内容を通常の返信として投稿し、スレッドを解決します。スレッドは、ユーザーが解決する権限を持っている場合にのみ解決します。選択した回答は表示されたままになります。選択しなかった選択肢は、解決後も無効な状態で展開できます（[マージリクエスト 260428](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/260428)）。
1. ユーザーは Implementation ウィジェットで **Continue** を選択し、回答を使ってフローを再開するとともに、Duo ドロワーでセッションを開きます。

質問が解決した後、スレッドへの返信と解決の権限を持つユーザーは、**Change answer** を選択して、提示された別の選択肢を選べます。これにより新しい回答の返信を投稿し、スレッドを解決済みに保ったまま、対応する決定を更新します。選択肢から入力した回答への変更には、まだ対応していません（[マージリクエスト 266042](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/266042)）。

再開する権限と、回答を提供する資格は別です。再開するには、再開するユーザー自身の GitLab Duo へのアクセス権を含め、フローの開始時と同じ権限が必要です。その確認後、フローは元の所有者の ID で再開します。[ライフサイクルと安全性](workplan-flow.md#lifecycle-and-safety)を参照してください。再開サービスは、Developer 以上のロールを持つユーザーの返信のみを取り込みます。それより下位のロールからの返信は、投稿者がそのスレッドを解決できる場合でも除外されます。

再開するために、スレッドを解決する必要はありません。サービスは、解決済みと未解決の両方のスレッドから、質問のペイロードに対する有効な返信を収集します。未回答の質問は再開を妨げません。有効な返信がない場合、フローには、最も妥当と考えられる仮定に基づいて続行するよう指示します。説明の追加を求めるリクエストは、別の経路に従います。ユーザーが説明を編集し、**Continue** によって元の目標で調査を再開します。

回答は通常のコメントであり、スレッドの解決も通常のものなので、すべてが見える状態で残ります。ノートの通知メールからは、ペイロードを取り除きます。

## 質問間の移動 {#question-navigation}

フローが入力を待っている間、Implementation ウィジェットは、未解決の質問の件数と、前後の質問への移動機能を表示します。固定ヘッダーにも、質問間の移動機能を表示します。解決済みのスレッドはスキップします。カードから回答すると、次のポーリングを待たずにウィジェットを更新します（[Issue 608855](https://gitlab.com/gitlab-org/gitlab/-/work_items/608855)、[Issue 628347](https://gitlab.com/gitlab-org/gitlab/-/work_items/628347)、[Issue 631032](https://gitlab.com/gitlab-org/gitlab/-/work_items/631032)）。スレッド内のボタンで質問を解決したり未解決に戻したりした場合も、ウィジェットが更新されます（[マージリクエスト 272214](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272214)）。

バックエンドは、すべての実行を通じて、フローが作成した解決可能なノートのうち、スレッドが未解決のものを数えます。前後の質問に移動するときも同じ一覧を使います。質問のペイロードで絞り込むのは、再開サービスがフローに渡す回答をまとめるときだけです。フローの開始時にトリガーが投稿する進捗ノートは、セッションイベントとしてセッションに紐付けられるため、件数には含まれなくなりました（[マージリクエスト 275447](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/275447)）。フローが投稿するノートはそれぞれ別のスレッドを開始します。そのため、背景情報のリクエストなど、質問のペイロードを持たない他のフローノートも、スレッドが解決されるまでは件数に含まれます。Developer より下位のロールのユーザーでも、自分の返信が再開時の目標から除外されるスレッドを解決できます。カウンターは質問間の移動を補助するもので、権限チェックや再開の前提条件ではありません。

## 通知 {#notifications}

フローが入力を求めて一時停止すると、ユーザーに通知します。これは、[マージリクエスト 6711](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/6711)で AI Gateway に実装されました。

## 意思決定ログとの関係 {#relationship-to-the-decision-log}

明確化のための質問とその回答を[意思決定ログ](decision_log.md)に自動記録する機能は、次の 2 つの部分で実装されています。

1. フローが明確化のための質問を投稿すると、バックエンドは、質問、選択肢、ディスカッション ID を持つ未解決の決定を作成します（[Issue 630439](https://gitlab.com/gitlab-org/gitlab/-/work_items/630439)）。
1. ワークアイテムの UI でスレッドを解決すると、フロントエンドはその決定を解決します。選択した選択肢または自由記述の理由を記録し、回答の返信にリンクします（[マージリクエスト 259195](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259195)）。

この連携には、ワークアイテムのライセンスとタイプで意思決定ログが利用可能である必要があります。古い質問など、対応する決定がない場合、フロントエンドは記録をスキップします。回答せずに解決すると、選択肢を選ぶ代わりに定型の理由を記録します。スレッドを再オープンして再度解決しても、最初の決定の解決は置き換えません。解決済みの質問で **Change answer** を選択すると、新しい返信を解決ノートとして使用し、対応する決定をその場で更新します（[マージリクエスト 266042](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/266042)）。この UI の外でスレッドを解決しても、その決定は自動的には解決しません。

未解決の決定は保存しますが、解決するまでは意思決定ログのパネルには表示しません。決定の記録とフローの再開は別です。**Continue** はスレッドや決定を解決しません。また、意思決定ログのミューテーションが失敗しても、回答の投稿は妨げられません。

## 未解決の質問 {#open-questions}

- **承認リクエスト**：1 回の実行で、実際の質問と、ツール呼び出しの承認リクエストの両方が生じる可能性があります。現在の考えでは、ディスカッションには質問のみを載せ、承認はフローを実行している人が確認できる場所に残します。
- **仕様の更新**：ユーザーが Duo の質問に回答して解決すると、その回答がワークアイテムの説明に反映されます（[Issue 633224](https://gitlab.com/gitlab-org/gitlab/-/work_items/633224)）。決定の解決イベントを購読するワーカーが、決定を解決したユーザーとして説明更新サービスを実行します（[マージリクエスト 262164](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/262164)）。このサービスはクイックアクションを除去し、新しいメンションをエスケープします（[マージリクエスト 262147](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/262147)）。AI Gateway のプロンプトでは回答の影響を受ける箇所だけを変更するよう指示し、新しい回答と矛盾する決定はその回答で置き換えます（[マージリクエスト 7873](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7873)）。同じワークアイテムの更新は排他リースを使って順番に処理します（[マージリクエスト 262164](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/262164)）。内部スレッドでの決定では説明を書き換えません（[マージリクエスト 274638](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274638)）。更新に成功すると、新しい説明のバージョンを決定に保存し、実験的な `descriptionVersion` フィールドで公開します。すでにバージョンがある決定はスキップするため、イベントが再配信されても説明は再度書き換えられません（[マージリクエスト 262120](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/262120)）。バックエンドの主要なフローは完成しています。すでに `workItemUpdated` サブスクリプションを通じて、開いているページに再読み込みなしで新しい説明が表示されます。回答すると、決定に説明のバージョンが記録されるまで、質問カードに **Updating the description…** が表示されます。表示時間は最長 3 分です（[マージリクエスト 279808](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279808)）。カードに説明の変更内容を表示する変更（[マージリクエスト 279832](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279832)）と、別々の決定による説明の変更をアクティビティフィードでまとめないようにする変更（[マージリクエスト 279849](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279849)）はどちらもレビュー中で、[Issue 629471](https://gitlab.com/gitlab-org/gitlab/-/work_items/629471)で追跡しています。現在、説明を更新するのは Duo の質問に対する回答だけです。ユーザーが自分で作成した決定にも今後対応する可能性があります。モデルが途中で切り詰めた出力を破棄する作業は、[Issue 643127](https://gitlab.com/gitlab-org/gitlab/-/work_items/643127)で追跡しています。
- **未回答の質問**：フローは、明示的な **Continue** アクションを待ちます。このアクションでは、回答なしでも再開できます。未回答の質問を追跡して回答を促したり、片付けたりする機能はありません。
- **返信せずに解決すること**：ワークアイテムの UI では、誰かが返信する前にディスカッションを解決できます。折りたたまれた返信ボックスに **Resolve thread** ボタンを表示し、返信フォームには **Resolve thread** チェックボックスを表示します（[マージリクエスト 259967](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259967)、[マージリクエスト 263718](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/263718)）。フローは各コメントを、個別に解決できるスレッドとして投稿します（[Issue 633575](https://gitlab.com/gitlab-org/gitlab/-/work_items/633575)）。質問として数えるのは解決可能なノートだけになったため、`workItemResolveWorkplanQuestions` ミューテーションは通常のコメントをスレッドに変換しなくなりました（[マージリクエスト 275447](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/275447)）。このミューテーションは、質問ノートを含むディスカッション全体を解決します。この処理でフローは再開しません（[マージリクエスト 263952](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/263952)、[マージリクエスト 270804](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270804)）。各質問は `userPermissions` を公開し、UI は誰に解決する権限があるかを確認できます。**Resolve all questions** はこの仕組みを利用します。未解決の質問があり、ユーザーにそれを解決する権限がある場合は、Implementation ウィジェットと固定ヘッダーで **Continue** の代わりにメニューが表示されます。この操作は未解決の質問とそれに対応する決定をすべて解決し、スキップした質問を回答のない解決済みの質問として記録します。フローは再開しません（[マージリクエスト 269982](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269982)、[Issue 631563](https://gitlab.com/gitlab-org/gitlab/-/work_items/631563)）。
- **回答の資格**：解決済みの質問の件数を、再開サービスの返信に関する権限と整合させることです（[Issue 631546](https://gitlab.com/gitlab-org/gitlab/-/work_items/631546)）。
