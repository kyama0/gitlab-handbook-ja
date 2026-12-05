---
title: "Build チームのワークフロー"
description: "Omnibus、Helm、その他のエンジニアリングプロジェクトで Build エンジニアがどのように作業するかを説明します。"
upstream_path: "/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/workflow/"
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T09:44:53+00:00"
translator: claude
stale: false
lastmod: "2026-12-03T19:05:34Z"
---

## 共通リンク

* [エンジニアリングチームワークフロー](/handbook/engineering/workflow/)

## まとめ

Build チームのメンバーには以下が期待されます。

* コミュニティや他のチームとのやり取りで親切であること
* プロジェクトの main ブランチでパイプラインが失敗した場合は、その修正を最優先にすること
* プロジェクトのスケジュールキューから作業項目を選ぶこと
* 統合テストでカバーされていない変更のテスト計画を定義すること
* [エンジニアリングメトリクス](/handbook/product/groups/product-analysis/engineering/dashboards/)を追跡するために Issue とマージリクエストにラベルを付けること
* エージェントを使ってコードを作成、テスト、改善し、時間のかかるタスクを丸ごと任せること

## グループ

このページでは、旧 Distribution:Build にあたる Build チームについて説明します。

### Build チームのタスク

* Build の全プロジェクトでチームが使うすべてのパイプラインのメンテナンス
* 新しいクラウド、プラットフォーム、アーキテクチャ、コンポーネントのサポートに関するリサーチ
* アクセス制御、権限、CVE パッチ
* チームインフラ/リソース管理
* 依存関係の更新
* ライセンス管理
* バリデーション/認定のためのパートナーへの提出

## 作業の優先順位付け {#work-prioritization}

現在 [Build DRI](#build-dri) を担当していない Build チームメンバーは、以下の優先順位で作業します。

| 優先度レベル | 作業項目 |
| -|- |
| 1 | レビュー中の`~priority::1`マージリクエストのブロックを解除する |
| 1 | `~priority::1`の[レビュー準備完了マージリクエスト](https://gitlab-org.gitlab.io/distribution/monitoring/mrs/)を引き受ける |
| 1 | 進行中の`~priority::1`[成果物に関する Issue](https://gitlab.com/groups/gitlab-org/-/boards/2415614?label_name[]=Deliverable&label_name[]=group%3A%3Abuild&assignee_id=None&milestone_title=Upcoming)に取り組む |
| 1 | 利用可能な`~priority::1`[成果物に関する Issue](https://gitlab.com/groups/gitlab-org/-/boards/2415614?label_name[]=Deliverable&label_name[]=group%3A%3Abuild&assignee_id=None&milestone_title=Upcoming)を引き受ける |
| 2 | 残りのレビュー中のマージリクエストのブロックを解除する |
| 3 | 進行中の`~priority::2`[成果物に関する Issue](https://gitlab.com/groups/gitlab-org/-/boards/2415614?label_name[]=Deliverable&label_name[]=group%3A%3Abuild&assignee_id=None&milestone_title=Upcoming)に取り組む |
| 3 | [マージリクエスト](https://gitlab-org.gitlab.io/distribution/monitoring/mrs/)のうち、[レビュー目標の 24 時間](merge_requests.md#service-level-objective)に近づいているものをレビューする。低リスクの MR は自動的にマージされる |
| 4 | 利用可能な`~priority::2`[成果物に関する Issue](https://gitlab.com/groups/gitlab-org/-/boards/2415614?label_name[]=Deliverable&label_name[]=group%3A%3Abuild&assignee_id=None&milestone_title=Upcoming)を引き受ける |
| 5 | 進行中の`~priority::3`[成果物に関する Issue](https://gitlab.com/groups/gitlab-org/-/boards/2415614?label_name[]=Deliverable&label_name[]=group%3A%3Abuild&assignee_id=None&milestone_title=Upcoming)に取り組む |
| 5 | 利用可能な`~priority::3`[成果物に関する Issue](https://gitlab.com/groups/gitlab-org/-/boards/2415614?label_name[]=Deliverable&label_name[]=group%3A%3Abuild&assignee_id=None&milestone_title=Upcoming)を引き受ける |
| 6 | 進行中の`~priority::4`[成果物に関する Issue](https://gitlab.com/groups/gitlab-org/-/boards/2415614?label_name[]=Deliverable&label_name[]=group%3A%3Abuild&assignee_id=None&milestone_title=Upcoming)に取り組む |
| 6 | 利用可能な`~priority::4`[成果物に関する Issue](https://gitlab.com/groups/gitlab-org/-/boards/2415614?label_name[]=Deliverable&label_name[]=group%3A%3Abuild&assignee_id=None&milestone_title=Upcoming)を引き受ける |

毎日何をするかを決めるための一般的なガイドとしてこの優先順位の概要を使用してください。このリストはチームマネージャーが設定したチームの全体的な優先事項と目標に向けて作業を向けるのに役立ちます。

## ワークフローサマリー

Build チームは原則として[GitLab 製品開発フロー](/handbook/product-development/how-we-work/product-development-flow/#workflow-summary)とラベルを使用しますが、作業の性質上、以下のフェーズは通常スキップします：

* [バリデーションフェーズ 4: デザイン](/handbook/product-development/how-we-work/product-development-flow/#validation-phase-4-design)
* [バリデーションフェーズ 5: ソリューションバリデーション](/handbook/product-development/how-we-work/product-development-flow/#validation-phase-5-solution-validation)

### 計画プロセス

すべての計画ダッシュボードは`#g_build`の`Issue dashboards`フォルダーにブックマークされています。

#### 四半期計画

四半期の 3 か月目に：

1. **PM & EM & Staff Engineer**: 第 1 週までに次の四半期の OKR 案を作成します。EM はデリバリー計画の DRI を務め、PM はお客様が抱える課題と期待される成果を提示します。
1. **OKR DRI**: 第 2 週から、OKR を引き受けて他のチームメンバーまたはステークホルダーとスコープを開始します。
1. **全エンジニア**: 第 2 週から、自分が興味を持つ OKR スコープに貢献し始めます。
1. **EM**: 第 2 週の終わりまでに、スコープの現状に基づいて計画日の確保が必要かどうかを判断します。
1. **全員**: 月末までに、OKR とそのスコープを確定します。

#### マイルストーン計画

[現在のマイルストーン](https://gitlab.com/groups/gitlab-org/-/milestones/)の末に、すべてのエンジニアは
アサインされた Issue を更新し、未完了のものをレビューのために次のマイルストーンにロールオーバーすることが
期待されます。

Build チームが直接責任を持つ作業では、EM がスケジュールとデリバリープログラムの管理を担当します。PM は優先順位を判断するための情報（お客様の課題、事業上の根拠、導入による成果）を担当します。

未アサインの Issue は誰でも取り組むことができます。特定のタスクに取り組む意欲を示すには、
Issue にコメントを残します。コメントには作業を開始する*日付*を含める必要があります。
コメントに日付が含まれていない場合、または日付が過ぎた場合は、そのアイテムを誰でも
引き受けることができます。

##### 現在のマイルストーンへの`Unplanned`作業の追加

緊急の対応が必要だが当初計画されていなかった作業が発生することがあります。誰でも合理的なものを
引き受けて作業できます。典型的なワークフローは以下のとおりです：

1. 自分の知識と経験に基づいて作業の緊急性を評価します。通常は、進行中のインシデント、社内外のお客様への影響、SLA、ポリシー、期限を基に判断できます。
1. 合理的なリクエストであれば、`Unplanned`とその他の必要なラベルをアサインし、
   [作業の優先順位付け](#work-prioritization)に従って作業します。
1. そうでない場合は、依頼者に理由を説明し、可能な代替案を提示します。必要に応じて、スケジュールは EM に、優先度やお客様への影響は PM にエスカレーションします。
1. 判断に迷う場合は、依頼者に詳しい説明を求めます。必要に応じて、スケジュールは EM に、優先度やお客様への影響は PM に助言を求めます。

#### バックログのレビュー

**更新予定**

### 必須ラベル

[GitLab 製品開発フロー](/handbook/product-development/how-we-work/product-development-flow/#workflow-summary)ラベルに加えて、エピック、Issue、マージリクエスト（アイテム）にいつでも適用される
いくつかの追加の**必須**ラベルがあります：

* `group::build` - Build チームに固有の項目、または Build チームが作成した項目を示します。新たな指示があるまで、Build チームのすべての項目に適用する[スコープラベル](https://docs.gitlab.com/ee/user/project/labels.html#scoped-labels)です。
* `FY(Year in two digitals)::*` (1-4) - 四半期内のリリースを目標とする努力を示す[スコープラベル](https://docs.gitlab.com/ee/user/project/labels.html#scoped-labels)。例：`FY24::Q2`。

特定のシナリオ下で追加される追加の**必須**ラベルもあります：

* `Unplanned` - 現在のマイルストーンで当初計画されていなかった緊急リクエスト。これらのアイテムへの
  作業は通常イベント駆動です。別のチームがサポートを必要としている、ユーザーに影響する回帰、
  またはチームの非効率を引き起こしている技術的負債などです。
* `spike` - 主にオプションを理解し、将来の成果物を分解するためのリサーチを含む Issue。[スパイク](/handbook/product/product-processes/#spikes)は、出力が追加の Issue と直列/並列作業の順序を定義する新しいエピックの最初の Issue であることがよくあります。

上記のラベルに加えて、[マージリクエストレビュー中に使用されるワークフローラベル](merge_requests.html#workflow)と[Issue トリアージ中に使用されるラベル](triage.html#label-glossary)も参照してください。

### 優先度の定義

**更新予定**

## Build DRI {#build-dri}

チームメンバーの中断とコンテキストの切り替えを最小化するために、Build チームは週替わりで 1 人のエンジニアを DRI（直接責任者）に指定し、通常の勤務時間中に以下の業務を担当します。それらの時間外の緊急リクエストは、[オンコールプロセス](/handbook/engineering/on-call/)で処理されます。

### 期待されること

DRI はリクエストの解決に単独で責任を持つわけではありません。適切な専門家（SME）を参加させ、必要に応じてエンジニアリングマネージャーおよび/またはプロダクトマネージャーにエスカレーションします。また、DRI が週中に同じ量の`Deliverable`作業を完了できるとは期待されません。特定の専門知識が必要なエスカレーションについては、[Tier 2 On-Call プログラム](/handbook/engineering/infrastructure-platforms/incident-management/on-call/tier-2/)を参照してください。

### 職務

Build DRI は次の順序で各業務に取り組みます。

#### 週中

1. プロダクションからエスカレーションされたインシデントをサポートする。
1. [お客様リクエストをサポートする](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/#for-support-requests)
    * [Build と Operate のサポートヘルプリクエスト](https://gitlab.com/gitlab-com/request-for-help/-/issues)
1. [#g_build](https://gitlab.enterprise.slack.com/archives/C09877TK878) Slack チャンネルの質問に回答またはリダイレクトする。
1. [Issue トリアージを実施する](triage.md)。
1. GitLab での`@gitlab-org/software-delivery/build`グループメンションに対応する。
1. 一次トリアージ、ログ分析、修正案の作成にエージェントを使う。DRI が出力を確認して次の対応を決める。
1. **任意:** 現在のマイルストーンの成果物、または Build に関するその他の作業に取り組む。

#### ハンドオーバー

1. アサインされた DRI Issue をクローズする。
1. [シフトアサインリスト](https://docs.google.com/document/d/1ny8dB9N_jlt9cGCkNXlN5GpjTkOePUKvi-lnON2jBdA/edit#bookmark=id.nzrf04qngt3n)の末尾に自分の名前をローテーションする。
1. リストの次のチームメンバーのために新しい Issue を作成してアサインする。Issue タイトルは`Build DRI rotation week of <starting date>`とします。説明を入力するために`Distribution-DRI`テンプレートを使用してください。
1. ハンドオフ時にまだアクティブなリクエストについては、DRI はベストジャッジメントを使用して以下の1つまたは複数のオプションを検討します：
    * 文書化された緩和策でリクエストをクローズし、フォローアップ Issue を作成する。
    * 翌週の DRI にリクエストを引き継ぐコメントを追加する。
    * SME として引き続き行動するが、知識を共有するための明確な文書と共に次の DRI へのハンドオフが強く推奨される。
    * 同期的な会話で次の DRI に情報を渡す。

### その他のチームメンバー

DRI 担当でない場合は、リクエストが[Stuff that should Just Work](https://gitlab.com/groups/gitlab-org/-/labels?subscribed=&search=Stuff+that+should+Just+Work)でない限り、以下を考慮してください：

1. [アクティブなインシデント](/handbook/engineering/infrastructure-platforms/incident-management/)と[デプロイメントブロッカー](/handbook/engineering/deployments-and-releases/deployments/#deployment-blockers)のリクエストを、Build DRI の勤務時間内であれば DRI に引き継ぐ。自分が最初に対応できるチームメンバーであれば引き受ける
1. Slack の DM をチャンネル[#g_build](https://gitlab.enterprise.slack.com/archives/C09877TK878)にリダイレクトする
1. GitLab の直接メンションを`@gitlab-org/software-delivery/build`グループにリダイレクトする
1. その他のリクエストを[Build チームのクイックスタートガイド](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/#quick-start-guide)にリダイレクトする

## イテレーション

イテレーションを使用してスコープをより良くコントロールし、各リリースで測定可能な価値を提供します。タイムボックス測定プロセスにより、期待される進捗が達成されない場合に従うべき手順が確保されます。

* 定義した MVC や Issue の成功基準を達成しないままプロジェクトが 2 マイルストーンを超えて続く場合は、詳細な評価・振り返りを行います。
* プロジェクトが成功基準を満たさずに3マイルストーン続く場合は、セクションリーダーとのより大きな評価が実施されます。

目標はスコープの拡大を検出し、測定可能な価値を提供する方法でイテレーションし、必要に応じて早期に対応するためのサーキットブレーカーを設置することです。

## Build チームの依存関係メンテナンスポリシー

Build チームは[テクノロジービジョン](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/#vision)を達成するために以下の依存関係メンテナンスポリシーに従います。

以下に別段の記載がない限り、Build チームが管理する依存関係に新しいリリースが出たら、そのリリースから 3〜5 マイルストーン以内にサポートを追加することを目指します。

## Kubernetes リリースサポートポリシー

Build チームは Kubernetes の各リリースをサポートするにあたり、[Kubernetes リリースサポートポリシー](k8s-release-support-policy.md)に従います。

Build チームは、Kubernetes の新しいバージョンがリリースされてから 3 か月以内に、そのサポートを追加することを目指します。

### OS

GitLab がサポートするすべてのオペレーティングシステムとその EOL ポリシーは、[サポートされている OS ドキュメントページ](https://docs.gitlab.com/ee/administration/package_information/supported_os.html)と[インストールページ](https://about.gitlab.com/install/)に記載されています。

OS の新しいリリースについて、Build チームは以下の期間内に Linux パッケージのサポートを提供することを目指します。

| OS | サポート予定時期 |
| ------ | ------ |
| Ubuntu LTS リリース | OS リリース日から 2 マイルストーン以内 |
| RHEL（および RHEL クローン）のメジャーおよびマイナーリリース | OS リリース日から 3 マイルストーン以内 |
| Debian LTS およびマイナーリリース | OS リリース日から 3 マイルストーン以内 |
| その他すべてのマイナーリリース | OS リリース日から 3 マイルストーン以内 |
| その他すべてのメジャーリリース | OS リリース日から 4 マイルストーン以内 |

## 採用面接

Build チームの採用面接の進め方については、[`hiring-process`](https://gitlab.com/gitlab-com/people-group/hiring-processes/-/tree/master/Engineering/Infrastructure/Platforms/Delivery/Build)プロジェクトを参照してください。
