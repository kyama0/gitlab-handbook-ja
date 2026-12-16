---
title: "非同期 Workplan フロー"
description: "バックグラウンドでワークアイテムを詳細化して Workplan を生成する、Duo Agent Platform の非同期 Workplan フローの設計。"
status: ongoing
maturity: still defining
creation-date: "2026-09-29"
authors: [ "@vanessaotto" ]
owning-stage: "~devops::plan"
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/spec_driven_development/workplan-flow/"
upstream_sha: "60db84426cd8c717ff0748c78a8b0da9058ab5f0"
lastmod: "2026-12-16T11:29:59+11:00"
translated_at: "2026-12-17T06:13:53+09:00"
translator: "codex"
stale: false
---

SDD の詳細は、[Spec-Driven Development](_index.md)を参照してください。

**成熟度：定義中**

## 概要 {#summary}

非同期 Workplan フローは、Duo Chat を使わずに、バックグラウンドでワークアイテムを詳細化し、その [Workplan](workplan.md)を生成します。これは、計画を繰り返し改善するための Duo Chat とライブプレビューの UI である、対話型ビルダーの以前の計画に代わるものです。1 人のユーザーがチャットセッションで 1 つの計画を作り込む代わりに、ユーザーは複数のフローを並列に開始し、ページを離れ、フローが入力を必要とするときに戻れます。コラボレーションは、ワークアイテムのディスカッションで行います。[人の関与](human-in-the-loop.md)を参照してください。

エピック：[WS-3：Workplan の構築](https://gitlab.com/groups/gitlab-org/-/work_items/22702)。最初の[作業計画のリファインメントループ](https://gitlab.com/gitlab-org/gitlab/-/work_items/605157)は完了しています。フォローアップは、ワークストリームで継続しています。

## 要件 {#requirements}

1. **エージェントは自ら提案します。** 質問が生じても、フローは最初の不明点で止まりません。質問を一覧にし、それぞれに選択肢を示し、推奨する回答を述べます。これにより、エージェントの推奨を信頼するユーザーと、引き渡す前にレビューして繰り返し改善したいユーザーの両方に対応します。
1. **通知は必須です。** フローが入力を必要とするときは、ユーザーに通知する必要があります。
1. **調査は先に行います。** Workplan には可能な限り多くの調査結果を含め、低コストのモデルが実装でき、人が正確にレビューできるようにします。
1. **並列作業を考慮します。** 別々のサブエージェントが担当すべきタスクがある場合は、Workplan に明記します。

## フロー {#flow}

```mermaid
sequenceDiagram
    actor User
    participant WI as Work item
    participant Rails as GitLab Rails
    participant DAP as Duo Agent Platform (workplan/v1)

    User->>WI: Select Plan
    WI->>Rails: WorkItemGenerateWorkplan
    Rails->>DAP: Create and start workflow (CI or Workhorse)
    DAP->>WI: Read work item, comments, and project
    alt Decision needed
        DAP->>WI: Post clarifying question and mention user
        DAP-->>Rails: Status input_required (NEEDS_INPUT)
        User->>WI: Reply to question
        User->>WI: Select Continue
        WI->>Rails: WorkItemResumeWorkplan
        Rails->>DAP: Resume with eligible replies or best-assumptions instruction
    else More context needed
        DAP->>WI: Ask user to expand the description
        DAP-->>Rails: Pause at context_gate
        User->>WI: Update description and select Continue
        WI->>Rails: WorkItemResumeWorkplan
        Rails->>DAP: Resume research with the original goal
    end
    DAP->>WI: Write Workplan
    opt Readiness scoring available
        DAP->>WI: Read plan and context, write score and feedback
    end
    DAP-->>Rails: Status COMPLETED
```

1. ユーザーが **Plan** を選択します。フロントエンドは、`WorkItemGenerateWorkplan` ミューテーションを呼び出します。
1. `Ai::DuoWorkflows::GenerateWorkplanService` が、ワークアイテムのプロジェクトに対して `workplan/v1` の基盤フローを開始します。フローは、Duo Agent Platform を通じて、CI または Workhorse 上で実行します（[ランタイム](#runtime)を参照）。目標には、対象のワークアイテムのみを指定します。AI Gateway にあるフローのシステムプロンプトで、計画の形式、曖昧さへの対応、質問するタイミングを定義します。
1. 調査では、GitLab API ツールを通じて要件、コメント、リポジトリの背景情報を収集し、その結果を計画担当に渡します。どちらの段階でも、明確化のための質問を投稿してユーザーにメンションし、`input_required` 状態で一時停止できます。
1. 明確化のための質問には、ユーザーが返信して **Continue** を選択します。フロントエンドが `WorkItemResumeWorkplan` を呼び出すと、このミューテーションが Developer 以上のロールを持つユーザーからの有効な返信を転送します。質問として含めるのは、質問のペイロードを持つフローノートのみです。進捗ノートや背景情報のリクエストは除外します。再開にスレッドの解決は必要なく、未回答の質問が再開を妨げることもありません。有効な返信がない場合、フローには、最も妥当と考えられる仮定に基づいて続行するよう指示します。
1. 説明に調査に十分な背景情報がない場合、どちらの段階でも `context_gate` に進みます。ユーザーは説明を追加し、**Continue** を選択します。再開サービスは元の目標を送信するため、調査は、返信がないことを推測の許可と見なすのではなく、更新されたワークアイテムを読み取ります。これは、[マージリクエスト 257208](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/257208)で実装されています。
1. 計画担当は Workplan を書き込み、完了のコメントを投稿します。準備状況のスコアリングが利用可能な場合、同じフローが[スコアリング段階](readiness.md#computation)に進み、スコアとフィードバックを書き込みます。

ウィジェットは、`generationStatus` を通じて進捗を表示します。値は、`NOT_STARTED`、`GENERATING`、`NEEDS_INPUT`、`COMPLETED`、`CANCELED`、`FAILED` のいずれかです。キャンセルは失敗と区別します（[マージリクエスト 258021](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/258021)）。実行を開始または再開すると、そのセッションを Duo ドロワーで開きます。

Rails がフローのバージョンを選択します。デフォルトではすべてのプロジェクトがバージョン 1.3.0 を実行します（[マージリクエスト 278587](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278587)）。ユーザーに対して `workplan_feedback_loop` フィーチャーフラグを有効にした場合は、2.0.0 を実行します。フラグはデフォルトで無効です。プロジェクトやグループに対して有効にしても、バージョンは変わりません（[マージリクエスト 278589](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278589)、[フローの定義](https://gitlab.com/gitlab-org/gitlab/-/blob/master/ee/app/models/ai/catalog/foundational_flow/workplan/definition.rb)）。バージョン 1.3.0 と 2.0.0 では、Workplan の並列トラックを子タスクに変換し、依存関係のあるトラック間にブロッキングのリンクを設定します（[マージリクエスト 7807](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7807)）。トラック間の依存関係が直列につながる場合は分割せず、計画を 1 つのワークアイテムに残します（[マージリクエスト 8171](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8171)）。親が非公開のワークアイテムなら、子タスクも非公開で作成します（[マージリクエスト 8653](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8653)）。フローが計画の分割を試みても子タスクを 1 件も作成できなかった場合、結果を知らせるノートでは、部分的な成功ではなく分割の失敗として報告します。フローの実行自体は失敗扱いになりません（[マージリクエスト 8655](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8655)）。

## ランタイム {#runtime}

フローは GitLab API ツールを通じてのみリポジトリを読み取るため、`workplan/v1` はコーディング環境を宣言せず、リポジトリのクローンも必要としません。セッションのユーザーに対して `workplan_on_workhorse` フィーチャーフラグが有効な場合、フローはクローンなしで Workhorse 上で実行します。フラグが無効な間は、クローンを伴う CI で実行します。このフラグは `beta` フラグで、GitLab.com では有効、それ以外ではデフォルトで無効です。GA に先立ち `duo_workflow_execute_forward_client_ip` と同時にデフォルトで有効化するまでは、この設定を維持します。後者のフラグにより、IP 制限があるグループでもサーバー側のフローを実行できます。IP 制限を使う GitLab Self-Managed の管理者は、両方のフラグを有効にする必要があります（[マージリクエスト 279955](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279955)、[Issue 639778](https://gitlab.com/gitlab-org/gitlab/-/work_items/639778)）。Workhorse 上でも CI と同様に Agent Platform フローのモデルと設定を使うため、その設定が無効であれば実行を拒否します（[マージリクエスト 280032](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280032)）。`gitlab-org/gitlab` での実行時間の中央値は、CI の 8.2 分に対して Workhorse では 5.2 分でした。より小規模なプロジェクトでは、ほとんど差がありませんでした（[マージリクエスト 267832](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267832)、[展開を追跡する Issue 639663](https://gitlab.com/gitlab-org/gitlab/-/work_items/639663)）。

- どちらのランタイムでも、起動前に実行時の ID とサービスアカウントのプロジェクトメンバー資格を確定します。フローのサービスアカウントがプロジェクトメンバーでない場合に、Workhorse での実行がエラーを知らせずに失敗することはなくなりました（[マージリクエスト 268477](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268477)）。
- 再開時はセッション所有者のランタイムに従うため、チームメンバーが **Continue** を選択しても、同じランタイムを使用します。
- 再開の処理中に **Continue** をもう一度クリックすると、同じ返信を再びキューに入れず、拒否します。
- クローンなしの場合の計画の品質と API 負荷は、[Issue 636936](https://gitlab.com/gitlab-org/gitlab/-/work_items/636936)で評価しています。

## ライフサイクルと安全性 {#lifecycle-and-safety}

- **ワークアイテムごとに単一のフロー**：1 つのワークアイテムには、終了状態にない Workplan フローを 1 つだけ保持できます。排他的なリースにより、2 つの同時リクエストが両方ともフローを開始することを防ぎます。
- **ワークアイテム間でのフローの同時実行**：異なるワークアイテムのフローは同時に実行できるため、ユーザーは複数のワークアイテムを並列に詳細化できます。
- **権限**：生成時と再開時には、`generate_work_item_agent_plan` と `update_work_item` の両方を確認します（[マージリクエスト 259719](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259719)）。フローの開始に必要な `create_duo_workflow_for_ci` 権限がないユーザーには、`generate_work_item_agent_plan` は付与されません。そのため再開時にも、開始時と同様に、再開するユーザー自身に GitLab Duo のシートがあるか、Duo Agent Platform を利用できるか、フローを実行するための最低限のロールを持っているかを確認します（[マージリクエスト 277349](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277349)）。再開後のターンは、引き続き元のフロー所有者として実行します。
- **再開時のチェック**：開始時と同様に、プロジェクトで基盤フローが無効な場合、そのプロジェクトで `workplan/v1` が有効になっていない場合、またはルート名前空間でフローがブロックされている場合は再開を拒否します（[マージリクエスト 277402](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277402)）。回答が再開時の目標に収まる上限を超える場合は、最新の回答を途中で切らず、直近に回答した質問を優先して目標に含めます（[マージリクエスト 278622](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278622)）。
- **回答の資格**：再開サービスが取り込むのは、再開可能なロールと同じ、Developer 以上のロールを持つユーザーの返信だけです。スレッドが解決されたかどうかにかかわらず、有効な返信を収集します。一方、質問カウンターはスレッドの解決状況を使います。両者を整合させる作業は、[Issue 631546](https://gitlab.com/gitlab-org/gitlab/-/work_items/631546)で追跡しています。
- **プロジェクトのワークアイテムのみ**：フローはプロジェクトのコンテキストで実行するため、グループレベルのワークアイテムには対応していません。
- **ツールの承認**：フローが使用するツールは事前に承認する必要があるため、フローはツールの承認のために停止しません。承認するツールを限定するために、専用の Workplan ツールが必要になる可能性があります。バージョン 1.2.0、1.3.0、2.0.0 の計画担当から汎用の `gitlab_graphql` ツールを外したため、フローが GitLab のデータを読み取る手段はワークアイテム用とリポジトリ用のツールに限られます（[マージリクエスト 8668](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8668)）。Workplan セッションに内部ノートを渡さないようにする変更はレビュー中です（[マージリクエスト 279033](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279033)）。
- **人の入力を求めるゲート**：調査、計画、背景情報の各ゲートでは、外部でのやり取りを使います。ユーザーがワークアイテムで操作し、明示的に再開します。これらは、セッションドロワーでのツール呼び出しの承認や却下を求めるリクエストではありません。
- **可観測性**：フローには LangSmith による計測を組み込んでいます。追跡イベントは、[Issue 631134](https://gitlab.com/gitlab-org/gitlab/-/work_items/631134)で追跡しています。生成の実行には、独自のワークフローソースタイプである `work_item_workplan`（GraphQL では `WORK_ITEM_WORKPLAN`）を使います。これはフロートリガーや、`work_item_plan_to_merge_request` で追跡する **Implement** への引き渡しとは別です（[マージリクエスト 263691](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/263691)）。再開時には独自のイベントを送信します。このイベントには、実行を開始したユーザーではなく **Continue** を選択したユーザーを記録し、回答を送信したか、回答なしだったか、背景情報のリクエストだったかを示すラベルを付けます（[マージリクエスト 268657](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268657)）。

## 未完了の作業 {#open-work}

- [Workplan の調査を、計画担当が委任するサブエージェントにする](https://gitlab.com/gitlab-org/gitlab/-/work_items/621869)
- [起動時に未解決の質問をフローに渡す](https://gitlab.com/gitlab-org/gitlab/-/work_items/628043)
- [起動したユーザーを目標に含める](https://gitlab.com/gitlab-org/gitlab/-/work_items/628042)

## 決定 {#decisions}

| 日付 | 決定 | 決定者 |
| ---- | -------- | --- |
| 2026-09-08 | 一時停止中のフローは、明示的な **Continue** アクションと `WorkItemResumeWorkplan` ミューテーションで再開します。スレッドが解決されたときに自動では再開しません（[マージリクエスト 252945](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/252945)）。 | @stefanosxan |
