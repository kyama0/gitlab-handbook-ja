---
title: Growth セクションの仕組み
upstream_path: /handbook/product/groups/growth/
upstream_sha: d8f01edd369596a3b2897877d21a24d50e5b0550
translated_at: "2026-12-15T21:09:47+00:00"
translator: codex
stale: false
lastmod: "2026-12-15T14:09:57-05:00"
---

## 概要

[Growth ステージ](/handbook/product/categories/#growth-stage)は、GitLab のビジネス価値をスケールさせる責任を担います。これを達成するために、Growth は顧客の取得から複数の GitLab 機能にまたがるフロー、そして失われたユーザーの再アクティブ化まで、カスタマージャーニー全体を分析します。このミッションを支援するいくつかのグループがあります:

- Activation、Conversion、Expansion、Adoption は、迅速な実験によって、GitLab がすでに提供している既存の価値にユーザーを接続します。
- [Analytics Instrumentation](https://about.gitlab.com/direction/monitor/analytics-instrumentation/) は、他のグループが成功するために必要なデータの基盤を構築し、GitLab でのデータインフォームドな製品文化を可能にします。

Growth の究極の目標は、Single DevOps Platform としての GitLab の価値を私たちの顧客と接続することです。そのために、ズームインとズームアウトのアプローチを取ります。GitLab の成長モデル全体を分解し、現時点で焦点を当てるべき最高 ROI のレバーを特定します。[Growth direction ページ](/handbook/product/groups/growth/direction/)では、Growth セクションの長期的な方向性と短期的な焦点領域を概説しています。

## Growth セクションの仕組み

[Growth チームメンバー全員はこちらにリストされています](/handbook/product/categories/#growth-section)
私たちは[プロダクト開発フロー](/handbook/product-development/how-we-work/product-development-flow/)に従います。

### Growth のアイデア出しと優先順位付け {#growth-ideation-and-prioritization}

誰でも [experiment idea](https://gitlab.com/gitlab-org/gitlab/-/issues/new?issuable_template=Experiment%20Idea) テンプレートを使って、[実験アイデアバックログ](https://gitlab.com/groups/gitlab-org/-/boards/2028884?&label_name[]=experiment%20idea)にアイデアを提出することを歓迎します。

優先順位付けには、growth グループが [ICE フレームワーク](https://blog.growthhackers.com/the-practical-advantage-of-the-ice-score-as-a-test-prioritization-framework-cdd5f0808d64)を使用します。これは以下の要素から構成され、1 ～ 10 のスケールでスコアリングされます:

- Impact - インパクトが高いほど高スコア
- Confidence - 自信が高いほど高スコア
- Ease - 容易さが高いほど高スコア

### Weekly Growth Meeting

Growth Product Management Director は、実験のレビュー、優先順位付け、計画のための毎週の Growth Meeting を運営する必要があります。ミーティングは火曜日に 50 分で行われ、以下のアジェンダをカバーするべきです。

5 分: ソーシャルな質問

5 分: お知らせ

30 分: グループアップデート

- KPI & OKR (Live)
- Highlights & Learnings (Live)
- Activities (Read only)
- Next UP (Read only)

10 分: ディスカッション

ミーティングの準備のために、Growth PM と Growth Director は実験をチェックインし、結論を出せるものを特定し、レビューのためのデータを収集する必要があります。

### その他の定例 Growth ミーティング

Weekly Growth Meeting に加え、Growth チームメンバーは以下の定例ミーティングに参加します:

1. Weekly Growth Engineering
    1. 出席者: Growth チームメンバー
    1. 目標: Growth エンジニアリング関連のことを議論する。
    1. アジェンダ: [リンク](https://drive.google.com/drive/search?q=type:document%20title:%22Growth%20Engineering%20Weekly%22)
1. Weekly Analytics Instrumentation and Data Weekly Sync
    1. 出席者: Analytics Instrumentation and Data
    1. 目標: Analytics Instrumentation、Data Engineering、Data Analysis 全体の作業について状況を共有する。
    1. アジェンダ: [リンク](https://drive.google.com/drive/search?q=type:document%20title:%22Product%20Intelligence%20and%20Data%20Sync%22)
1. Weekly Growth & Threat Management EM
    1. 出席者: Growth & Threat Management EM
    1. 目標: Growth エンジニアリングの努力について状況を共有する。
    1. アジェンダ: [リンク](https://drive.google.com/drive/search?q=type:document%20title:Growth%20%26%20Threat%20Management%20EM%20Staff%20Weekly%20Agenda)
1. Weekly Growth PM sync
    1. 出席者: Growth PM
    1. 目標: PM チームとして同期し、PM 固有の課題やアイデアを議論する
    1. アジェンダ: [リンク](https://drive.google.com/drive/search?q=type:document%20title:%22Weekly%20Growth%20PM%20Team%20Call%22)
1. Analytics Instrumentation, Fulfillment, Data, Customer Success, and Sales Weekly Sync
    1. Analytics Instrumentation、Data、Customer Success、Sales
    1. 目標: Analytics Instrumentation、Data、Customer Success、Sales 全体の作業について状況を共有する
    1. アジェンダ: [リンク](https://drive.google.com/drive/search?q=type:document%20title:Product%20Intelligence,%20Data,%20Customer%20Success,%20and%20Sales%20Weekly%20Sync)
1. Data チームとの月次同期ミーティング
    1. 出席者: Growth PM と Data チーム
    1. 目標: 影響する可能性のある今後の変更について Data チームに認識してもらい、データやトラッキングのニーズをセットアップする方法について事前にフィードバックを得る
    1. アジェンダ: [リンク](https://drive.google.com/drive/u/0/search?q=type:document%20title:%20Data:Growth%20PM%20Sync)
1. Growth Marketing との月次同期
    1. 出席者: Growth PM と Growth マーケター
    1. 目標: 同期し、一緒に可能な限り効率的に作業する
    1. アジェンダ: [リンク](https://drive.google.com/drive/u/0/search?q=type:document%20title:%20%22Growth%20//%20Marketing%20Sync%22)
1. Product、Legal、Compliance、Data、Privacy との月次同期
    1. 出席者: Product、Legal、Compliance、Data、Privacy
    1. 目標: 法務、コンプライアンス、プライバシーの懸念事項に答える
    1. アジェンダ: [リンク](https://drive.google.com/drive/u/0/search?q=type:document%20title:%20%22Data%20Governance%20Monthly%20Sync%22)
1. Growth セクションと Application Security との月次同期
    1. 出席者: Product、Engineering、Application security
    1. 目標: Growth / Application Security の安定したカウンターパートの月次ディスカッション
    1. アジェンダ: [リンク](https://drive.google.com/drive/search?q=type:document%20title:%22Growth%20section%20and%20appsec%22)

## Growth が実験を開始する方法 {#how-growth-launches-experiments}

Growth セクションは製品実験と A/B テストを開始する最初のグループの一つであるため、実験に興味のある他のチームがより早く始められるように、現在のツーリングとプロセスを以下のガイドとドキュメントのリストにまとめました。

- [プロダクトマネージャー向け実験ガイド](https://gitlab.com/gitlab-org/growth/experimentation/-/issues/14)
- [実験のアイデア出しプロセス](https://gitlab.com/gitlab-org/growth/experiment-design-repo/-/issues/1)
- [実験の実行方法に関するエンジニアリングガイド](https://docs.gitlab.com/development/experiment_guide/)
- [実験の実行に関する Growth Engineering ハンドブックページ](/handbook/engineering/development/growth/experimentation/)
- [GitLab.com で現在アクティブな実験を GitLab チームメンバーが表示する方法](https://gitlab.com/gitlab-org/gitlab/-/issues/262725)

## Growth が他のグループと協力する方法

Growth が探求する仮説は、グループとステージにまたがります。他のグループはどのように Growth と相互作用するのでしょうか？

Growth は製品のエリアを所有しませんが、GitLab アプリケーション全体でユーザーが価値を発見し解放できるようにする方法を見つけます。彼らは自分たちで成果を出しやすい改善を出荷することと、専門知識や継続的な焦点を必要とするより大きなイニシアチブで他のステージと協業することを組み合わせて行います。

それぞれの製品エリアでコア価値を維持・拡大することは他のステージの責任です。Growth のミッションは、その価値をユーザーへ届けることを合理化することです。たとえば:

- [Manage](/handbook/product/categories/#manage-stage) はユーザー登録と管理に責任があります。このステージは、他のカテゴリと優先順位を含むロードマップを持って、GitLab でユーザーがどのように作成・維持されるかについて長期的なビジョンを維持します。
- Growth は、グループの[優先順位](#growth-ideation-and-prioritization)を進めるための機会としてユーザー登録を特定する可能性があります。Growth のエンジニアリングチームは、Manage の直接的な関与なしに小さな改善を出荷する場合があり ([ソフトメール確認](https://gitlab.com/gitlab-org/growth/product/issues/7)など)、しかし全く[新しいオンボーディング](https://gitlab.com/gitlab-org/gitlab-ce/issues/57832)体験のようなより大きな努力では Manage とパートナーする必要がある場合があります。
- 変更を最終的に所有するグループ - この場合は Manage - は、Growth の貢献を彼らの製品エリアにレビューし、より広いコミュニティからの貢献のように、最終的に最終結果を所有します。

### UX

#### UX がマイルストーン計画にどう参加するか

計画 Issue が作成されると、プロダクトデザイナーは以下のステップに従う必要があります:

- Issue ボードと優先順位付けダッシュボードをレビュー (Issue は優先度順に並べる必要があります)
- 優先順位付けされた Issue に同意するか、変更を提案するかを決定。たとえば、私たちが見落としていた SUS に影響する Issue はないか？
- 計画 Issue にコメントして提案された変更を議論。
- 優先度が決定したらボードを並べ替える。
- Issue に重みがあることを確認。

##### キャパシティ管理についての注意

すべてのマイルストーンには、コミットできる以上の作業があります。プロダクトデザイナーは、高い基準で作業を行うために引き受けられる Issue 重みのおおよその数を知っています。引き受けられる以上の Issue 重みを引き受けず、専門能力開発や UX 部署のイニシアチブなどの他の重要なタスクを犠牲にしないでください。これはバーンアウトにつながります。エスカレーションの指示に従って、引き受けられない Issue について、より広いチームに認識を持ってもらうことで、追加のオプションやトレードオフを探求できるようにします。

#### UX の働き方

ハンドブックの [Product Design セクション](/handbook/product/ux/)で説明されている [プロダクトデザイナーのワークフロー](/handbook/upstream-studios/product-design/workflow/)と [UX リサーチャーのワークフロー](/handbook/upstream-studios/experience-research/)に従います。Growth デザイナーとして、[実験ワークフロー](/handbook/engineering/development/growth/experimentation/)に従って、デザイン変更のインパクトを徹底的に測定します。Growth のデザイナーは、動作するプロトタイプを改良し、ユーザー体験の全体を形にします。エンジニアとデザイナーは合意したプロトタイプをもとに本番用のコードを作成し、本番環境のビジュアルコンポーネントにはデザイナーが責任を持ちます。さらに、次のように進めます。

- 全員が何をしているかを確認できるように Issue ボードがあります。計画 Issue で Issue ボードを参照してください。たとえば、これは [Acquisition Planning Issue のテンプレート](https://gitlab.com/gitlab-org/growth/team-tasks/-/blob/master/.gitlab/issue_templates/growth_acquisition_planning_template.md)です。
- Issue には `UX`、`devops::growth`、`group::` で**ラベル**を付けます。
- 実験でどのような知見が得られるかを示すため、[UX リサーチのワークフロー](/handbook/upstream-studios/operations/#ux-labels)の定義に従って、実験に `UX problem validation` と `UX solution validation` のラベルを付けます。
- 通常の Issue には [ワークフローラベル](https://gitlab.com/groups/gitlab-org/-/labels?utf8=%E2%9C%93&subscribed=&search=workflow%3A%3A) を、実験 Issue には [実験ワークフローラベル](/handbook/engineering/development/growth/experimentation/#overview) を使用します。
- Acquisition、Conversion、Expansion、Retention の 4 つの growth グループの計画と優先順位付けを支援するために**マイルストーン**を使用します。
  - PM は [実験用 ICE スコア](https://docs.google.com/spreadsheets/d/1yvLW0qM0FpvcBzvtnyFrH6O5kAlV1TEFn0TB8KM-Y1s/edit#gid=0)を提供し、他の Issue には [優先度ラベル](https://docs.gitlab.com/development/labels/#priority-labels)を使用します。
  - プロダクトデザイナーは、作業を提供する予定のマイルストーン (1-2 マイルストーン前、または数ヶ月先のアイテムについてはバックログ) を適用します。たとえば、現在のマイルストーンでデザイナーが実行できない Issue の場合、Issue に次のマイルストーンを追加することができ、これは PM に作業がいつ提供されるかを伝えます。
  - マイルストーン計画には Engineering Manager が責任を持ちます。計画したマイルストーンについて PM または EM に懸念があれば、Product Designer や他の Growth PM とトレードオフを議論します。
- キャパシティをよりよく見積もり、現実的に作業を分割し、マイルストーンでどれだけの作業を引き受けられるかを EM と PM が把握できるようにするために、UX 作業の Issue に設定した重みを使用します。
  - UX 作業用の Issue に `UX` のラベルを付け、Issue の重みを評価します。**8** より大きい Issue はさらに分割する必要があります。
  - UX 重みを Issue に追加するには、`design weight` で始まるスコープ付きラベルを使用します。
  - チームがユーザー体験について合意し、実装計画を立てる準備ができたら、ワークフローラベル `workflow::planning breakdown` を適用します。
- 実験のバリアントを検討する際は、必要に応じて [Figma テンプレート](https://www.figma.com/file/e8tj8XvblnhDlix83FUSij/Growth-Experiment-Design-Template?node-id=1%3A42)を使えます。使用する場合は、Figma デザインのタイトルを実験名と一致させ、実験 Issue を Figma ファイルにリンクする必要があります。バリアントの準備ができたら、「All the variants」ページに対照群と各バリアントを追加し、必要に応じてコンテキストを提供します。同じエリアで複数の実験を実施している場合、同じ Figma ファイルを使用することを検討しますが、実験設計ごとに異なるページを含めます。

#### UX Definition of Done (DoD)

プロダクトマネージャーと一緒に、プロダクトデザイナーはデザイン作業をより良く分解し、MVC が開発フェーズに移行する前にデザインワークフローのどのステップが完了する必要があるかについて、カウンターパートにより良い洞察を与えるために、epic に DoD を適用します。

プロダクト開発フローにリストされている [検証フェーズの成果](/handbook/product-development/how-we-work/product-development-flow/#validation-goals--outcomes)に加えて、以下も確認します:

- 実験の場合、仮説と実験計画を伴う実験 Issue が作成され、実験ラベルが適用されている
- クロスチームの依存関係が特定され、それらのチームに通知され、彼らのフィードバックが受領されている
- 選択された解決策のプロトタイプまたはモックが完了し、Issue のドキュメントとコンテンツを通じて、それらが開発の準備ができていることが明らかである
- 解決策の以前のバージョンとディスカッションは「Draft」とラベル付けされ、Epic の説明には表示されない
- 変更がコピーを含む場合、~"Technical Writing" と ~"UI text" ラベルが追加されている
- チームがプロトタイプに合意した後で Engineering と一緒に仕様を作成し、仕様から gitlab-ui の関連コンポーネントにリンクしている
- Pajamas にないデザインパターンを例外的に使用する場合は、共同で作成した仕様にその内容を記載し、Engineering がレビューしている
- 新しいデザインパターンやドキュメント更新のためのフォローアップ Issue がデザインシステムプロジェクトに作成されている
- UX Issue がクローズされ、SSOT (epic) が完成したデザインへのリンクとともに更新され、主要な決定のためのデザインの理由も含まれる
- MVC エンジニアリング Issue が更新され、~"workflow::planning breakdown" のラベルが付けられている

#### MR のビジュアルレビュー

エンジニアリングチームは、視覚的、相互作用的、またはフローの変更を導入する任意の MR に `UX` ラベルを適用します。これらの MR は、新しい Issue、バグ、フォローアップ、または任意のタイプの MR に関連する可能性があります。エンジニアが MR に UX が必要かどうか確信が持てない場合、関連 Issue で作業したデザイナー、および/またはそのステージグループに割り当てられたデザイナー、または Product Design Manager に相談する必要があります。

`UX` ラベルが付いた MR にはビジュアルレビューが必要です。MR が `workflow::In review` のとき、エンジニアはサイドバーの [レビュアー機能](https://docs.gitlab.com/development/code_review/#getting-your-merge-request-reviewed-approved-and-merged)を使用して、デザイナーにビジュアルレビューを割り当てます。これはメンテナーレビューと並行して行うことができますが、デザイナーはこれらのレビューを可能な限り早く完了することを優先する必要があります。

デザイナーが Review Apps や GDK を通じてビジュアルレビューを完了することが不可能または非現実的な場合があります。そのような場合、デザイナーとエンジニアはデモを調整するか、エンジニアが新機能を通じて自分自身の動画を録画して MR に追加することができます。ビデオの作成はレビュープロセスをスピードアップする方法ですが、これはオプションであり、完全なレビューの代用として常に適切とは限りません。

#### UX スコアカード

Growth のすべての計画中、進行中、完了した UX スコアカードは、この [epic](https://gitlab.com/groups/gitlab-org/-/epics/2015) で見つけることができます。
詳細については、[UX スコアカード](/handbook/product/ux/ux-scorecards/)について読んでください。

UX スコアカードはオンボーディング体験を評価するために使用でき、私たちの [UX ヒューリスティック](/handbook/product/ux/heuristics/)にもオンボーディング基準を含めています。

#### UX テーマとラベル

UX 改善をいくつかのテーマで追跡するためにラベルを使用します。これにより、UX 改善のために特定した大きな領域に対して、より全体的に作業を追跡することができます。

現時点では、これらのテーマ/ラベルは次のとおりです:

- [GitLab を試しやすくする](https://gitlab.com/groups/gitlab-org/-/issues?label_name%5B%5D=UX+Team%3A++Easy+to+Trial+GitLab+Theme)
- [機能の発見性](https://gitlab.com/groups/gitlab-org/-/issues?label_name%5B%5D=UX+Team%3A++Feature+Discoverability+Theme)
- [新規ユーザーのオンボーディング](https://gitlab.com/groups/gitlab-org/-/issues?label_name%5B%5D=UX+Team%3A+Easy+Onboarding+Theme)
- [簡単なアップグレードフロー](https://gitlab.com/groups/gitlab-org/-/issues?label_name%5B%5D=UX+Team%3A+Easy+Upgrades+Theme)

### 他の Product チームとのコラボレーションプロセス {#collaboration-process-with-other-product-teams}

[このプロセス](https://gitlab.com/gitlab-org/growth/team-tasks/-/issues/233)を使用して、growth と product チームがビジネスインパクトを最大化しながら、緊密なコラボレーションを確保するようにします。

#### 提案された Growth と Feature Product Owner のコラボレーションプロセス

1. Growth は、別の product チームが所有するエリアに潜在的に触れる可能性のあるフォーカス領域を特定します。たとえば、growth は FY21 Q4 から Create と Verify 機能の新規ユーザー採用に焦点を当てる予定です。

1. Growth は product チーム (理想的には PM、EM、UX を含む) と同期または非同期のキックオフ会話を持つために連絡を取ります。キックオフの目標は:

   - growth がこのエリアで実験を計画していることを Product feature オーナーに伝える
   - 衝突するロードマップや重複した努力を避けるために、growth の高レベルの計画とアイデアを共有する
   - 2 つのチームが互いに非同期で更新し合う方法 (関連する Issue または非同期/同期ミーティングで PM に ping するなど) のための計画を立てる
   - 理想的には、両チームの KPI と目的についての理解を確立する

1. Growth は、私たちが取り組んでいること、出荷したもの、進行中で次に来るもの、分析された実験の結果と学びを、Key Reviews、GC などのチャネル、および潜在的に月次サマリービデオに定期的にアップデートを投稿します。

1. ほとんどの growth 実験は最初は UX/copy フローの変更に焦点を当てており、これらは典型的な GitLab のコードレビュープロセスに従います。

1. growth 実験から多くの新しい「機能」が開発されることは予想していませんが、これが発生した稀なケース、または私たちが開発した UX フローに永続的なオーナーが必要だと感じる場合、Growth チームは適切な product オーナーを特定する作業を行い、典型的なコミュニティ貢献プロセスに従ってオーナーに引き渡します。

1. UX コラボレーションのために、プロダクトデザイナーは以下のことを行います
    - Growth プロダクトデザイナーは、デザイン Issue の作業を始めるときに、ステージグループのプロダクトデザイナーに認識と背景情報 (既存の制約、ユーザビリティの問題、既存の研究など) を収集するためにメンションします (Growth PM もステージ PM と同様の方法でコミュニケーションを取ります)
    - Growth プロダクトデザイナーは、フィードバックを得て一貫性を確保するために、ステージグループのプロダクトデザイナーをデザインレビューに追加します。デザインレビューは同期または非同期で行えます。例:
        - 定期的な月次の同期通話のスケジューリング。
        - 非同期キャッチアップ用のドキュメントの作成 ([テンプレート](https://docs.google.com/document/d/1r83O5AAo_o46ics-BF6NV_eIr1yR7KkKCarfc8kbFgM/edit?usp=sharing)) と、関係者全員に取り組んでいる内容を共有するように促すカレンダーイベント。
    - UX リサーチャーは、その研究がクロスステージで関連する場合、ステージグループと研究結果を共有する必要があります。

#### Learn GitLab プロジェクトへの貢献 {#contributing-to-the-learn-gitlab-project}

Learn GitLab プロジェクトは、新規ユーザーを GitLab にオンボードするために利用され、GitLab プラットフォーム内でユーザーとそのチームを成功に導くのに役立つセルフペースの Issue を含んでいます。現在、Learn GitLab プロジェクトには、新しい無料 SaaS サインアップ用と新しい SaaS トライアルサインアップ用の 2 つの別個のプロジェクトがあります。growth チームはこの体験への改善を引き続き積極的に実験しています。Learn GitLab プロジェクトのいずれかへの改善を貢献したい場合は、この [Issue](https://gitlab.com/gitlab-com/Product/-/issues/2239) で概説されている手順に従って行うことができます。

### Growth RADCIE と DRI {#growth-radcie-and-dris}

GitLab の [DACI](/handbook/people-group/directly-responsible-individuals/#dri-accountable-consulted-informed-daci) アプローチに合わせて、以下のタスクの DRI は次のようになります:

| タスク | DRI |
| ---- | --- |
| 仮説の生成 | Growth Product/Engineering |
| 実験設計 | Growth Product/Engineering |
| 実験実装 | Growth Product/Engineering |
| 貢献のレビュー | Stage Product/Engineering |
| 実験のランプ | Growth Product/Engineering |
| 実験後分析 | Data Team |
| 実験後決定 | Growth Product/Stage Product/Engineering |
| メンテナンス | Stage Product/Engineering |
| アラート作成 | Growth Product/Engineering |

Growth チームの権限内で、アプリケーションの任意のエリアで任意の実験を実行することができます。Growth がこのように実験できる能力は、より大きな GitLab チームの学習可能性を促進し、ビジネス優先事項をサポートするように設計されています。実験が別の product オーナー/チームのエリアに影響する場合、Growth は上記のコラボレーションモデルに従って彼らに通知します。Product オーナー/チームは、懸念を提起し、さらなるコンテキストを提供することが奨励されます。最終的に、Growth はデータと関連チームからの入力を使用して、実験が成功とみなされるかどうかを判断します。Product オーナー/チームには結果と次のステップが通知されます。
