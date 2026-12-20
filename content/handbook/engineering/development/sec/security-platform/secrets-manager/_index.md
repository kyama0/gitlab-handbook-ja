---
title: "Secrets Manager グループ"
description: "Application チームと OpenBAO チームを扱う、GitLab Secrets Manager グループのハンドブックページ"
upstream_path: /handbook/engineering/development/sec/security-platform/secrets-manager/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
lastmod: "2026-12-04T14:03:09+02:00"
translated_at: "2026-12-09T13:05:28+00:00"
translator: codex
stale: false
---

Secrets Manager グループは、[Security Platform ステージ](/handbook/engineering/development/sec/security-platform/)の一部です。FY27 の Sec 再編以前は Pipeline Security という名称で、現在は 1 人の Engineering Manager、Connor Fleming（`@cfleming3`）の下で、2 つの機能別チームとして編成されています。

| チーム | Tech Lead | ラベル |
| --- | --- | --- |
| [Secrets Manager (Application)](application/) | Erick Bajao（`@iamricecake`） | `group::secrets manager application` |
| [Secrets Manager (OpenBAO)](openbao/) | Fabien Catteau（`@fcatteau`） | `group::secrets manager openbao` |

以下のページは両チームで共有しています。


## ビジョン

ソフトウェアサプライチェーンのプロセス全体にセキュリティを提供し、パイプラインとジョブに対する適切な可視性を確保します。これにより、組織は CI パイプラインを安全に運用できます。

当チームは以下のカテゴリーの提供を担当しています。

- [Secrets Management](https://about.gitlab.com/direction/software_supply_chain_security/pipeline_security/secrets_management/)
- [Artifact Security](https://about.gitlab.com/direction/software_supply_chain_security/pipeline_security/artifact_security/)

## ミッション

高い運用効率と高度なセキュリティを両立しながら、組織が大規模かつ安全にパイプラインを運用できる機能を提供することです。

## パフォーマンス指標 {#performance-indicators}

チームが生み出す価値は、[プロダクトパフォーマンス指標](https://internal.gitlab.com/handbook/company/performance-indicators/product/)を用いて測定しています。PI プロセスの目標の 1 つは、プロダクトチームとして将来の成功につながる先行指標を伸ばすために、戦略面および運用面の改善に確実に注力することです。
<!-- Our current PI for the Pipeline Security group is still to be determined. [View Sec Section performance indicators (internal handbook)](https://internal.gitlab.com/handbook/company/performance-indicators/product/sec-section/).-->

## チームメンバー

Software Supply Chain Security:Pipeline Security グループの常任メンバーは以下のとおりです。

{{< engineering/stable-counterparts role="Software Supply Chain Security:Pipeline Security" >}}

## ステーブルカウンターパート {#stable-counterparts}

当チームのステーブルカウンターパートについては、Pipeline Security の[製品カテゴリー一覧](/handbook/product/categories/#pipeline-security-group)を参照してください。

## JTBD

現在の [JTBD とジョブステートメントの一覧](/handbook/engineering/development/sec/security-platform/secrets-manager/jtbd/#jobs-to-be-done)を閲覧し、コントリビュートできます。

## テクノロジー

他の多くの GitLab バックエンドチームと同様に、メインの [GitLab アプリ](https://gitlab.com/gitlab-org/gitlab)における Rails 開発に多くの時間を費やしています。また、Docker や Kubernetes の知識も当チームの業務で役立ちます。

## 共通リンク

- [Issue トラッキングボード](https://gitlab.com/groups/gitlab-org/-/boards/364216?scope=all&utf8=%E2%9C%93&state=opened&label_name[]=group::pipeline+security)
- [Issue バックログ](https://gitlab.com/gitlab-org/gitlab/-/issues/?sort=updated_desc&state=opened&label_name%5B%5D=group%3A%3Apipeline%20security)
- [Slack チャンネル](https://gitlab.slack.com/archives/g_pipeline-security)
- [グループの方向性ページ](https://about.gitlab.com/direction/software_supply_chain_security/pipeline_security/)
- [GitLab Unfiltered YouTube プレイリスト](https://www.youtube.com/playlist?list=PL05JrBw4t0Kq53VUOvTk3VdXN79PA0SXT)

## リポジトリ

- [GitLab](https://gitlab.com/gitlab-org/gitlab)

## 働き方

### 計画

#### 一般的な計画

PM、EM、Product Design は共同で計画を立てます。それぞれの担当範囲は次のとおりです。

- PM は課題と成果を担当します。具体的には、顧客の課題、事業上の根拠、リリース後の利用定着です。
- EM はデリバリーを担当します。優先事項をタスクに分けて各タスクに担当者、受け入れ基準、期日を設定し、キャパシティとスケジュールを管理して、他チームとの依存関係を調整します。
- Product Designer はプロトタイプから本番コードの UI コンポーネントまで、ユーザー体験を担当します。

計画は主にリリース計画 Issue（下記）を使って非同期で進め、必要に応じて週次の 1:1 やチームミーティングでも議論します。こうすることで依存関係に早く対処でき、Product、Design、Engineering がロードマップについて認識を揃えられます。

#### リリース計画 Issue

各マイルストーンにおけるリリース単位の優先事項は、[リリース計画 Issue](https://gitlab.com/gitlab-org/ci-cd/pipeline-security-group/-/issues/new?issuable_template=ReleasePlan)を使って計画します。この Issue では、成果物（Deliverable）、キャパシティ、チームメンバーの休暇予定などを整理します。これにより、各リリースで何を達成しようとしているかの全体像をチームメンバーやマネージャーが把握でき、情報を集約する場としても機能します。なお、この計画 Issue はマイルストーン開始後に内容を固定し、マイルストーン途中の変更（例: 開始後により優先度の高い項目が追加され、計画されていた Issue が外れた場合など）を反映して更新することはありません。これにより、レトロスペクティブ Issue の一環として、当初のベースライン計画と最終的なリリース実績を比較できます。

#### Issue のウェイト設定とリファインメント {#issue-weighting-and-refinement}

Issue を `workflow::planning breakdown` ステータスから `workflow::ready for development` ステータスへ移動するには、事前に 0 より大きいウェイトを設定しておく必要があります。

見積もりは以下の 2 段階のプロセスで行います。

- フェーズ 1: 概算見積もり。複数のマイルストーンを見越してキャパシティに応じた計画を立てられるよう、EM が各 Issue に概算のウェイトを設定し、PM と合意した優先順位に従って特定のマイルストーンに割り当てます。
- フェーズ 2: リファインメント / 検証済み見積もり。エンジニアが担当となり、対象 Issue が予定されているマイルストーンの 1 つ前のマイルストーンの最初の 2 週間で内容を精査し、必要に応じて見積もりウェイトを調整します。

この段階的なプロセスには、アジャイルな計画立案を可能にするとともに、マイルストーン期間中に随時 Issue の調査・リファインメントを行うことで生じるエンジニアの頻繁なコンテキストスイッチの負担を軽減する狙いがあります。また、グループの方向性について四半期単位の見通しをチームに共有することにもつながります。

リファインメント時に詳細な実装計画を作成する際のサポートについては、[Issue リファインメント用 AI プロンプト](/handbook/engineering/development/sec/security-platform/secrets-manager/ai-prompts/#issue-refinement)を参照してください。

#### 実装テンプレート {#implementation-template}

リファインメントプロセス（フェーズ 2）では、一貫性と明確さを保つために [GitLab 実装 Issue テンプレート](https://gitlab.com/gitlab-org/gitlab/-/blob/master/.gitlab/issue_templates/Implementation.md)を使用する必要があります。このテンプレートでは以下の項目を重視しています。

- **なぜこの作業を行うのか**: 解決する課題の明確な言語化（「何を」と「なぜ」の両方を含む）
- **非機能要件**: 必要に応じて、ドキュメント、フィーチャーフラグ、パフォーマンス、テストなどに関する詳細
- **Implementation Plan（実装計画）**: 詳細な技術的アプローチと実装手順
- **Verification Steps（検証手順）**: 実装を検証するための具体的な手順

Issue のリファインメントを行う際、エンジニアは以下の点に沿うことが推奨されます。

1. Issue の説明欄で実装テンプレートの構成を使用する
2. すべてのセクションに関連情報を漏れなく記入する
3. どのエンジニアが見てもアプローチを理解し、すぐに開発に着手できるだけの十分な詳細を記載する
4. 信頼できる唯一の情報源（SSOT）として、必要な情報はすべて（コメントではなく）Issue の説明欄に記載する。コメントは必要に応じて補足コンテキストの共有に使用する

この標準化されたアプローチにより、内容が明確になってリファインメントの時間が短縮され、実装 Issue に対するチーム全員の認識が揃います。

#### Issue のウェイト体系 {#issue-weight-system}

Issue のウェイトは、以下の観点における複雑さに基づいて決定します。

- コード変更 - 必要なコード変更を行う難易度はどの程度か？
- 他チームとの連携と依存関係 - 他チームとのやり取りがどの程度必要になるか？
- 本番環境へのリリース手順 - コード変更を安全に本番環境へ投入するために何が必要か（例: フィーチャーフラグ、後方互換性の維持など）？
- パフォーマンスへの影響 - システムの高いパフォーマンスを維持するためにどのような対応が必要か？

これらの基準に基づき、Issue には以下のいずれかのウェイトを設定します。

| ウェイト | 説明  |
| --- | --- |
| 1: Trivial | 内容が十分に把握されている Issue。具体的な解決策がすでに判明しており単純明快で、変更範囲も局所的に限定されている。<br><br>例: ドキュメントの更新、軽微なリグレッション、数行のコードで修正できるバグや技術的負債。 |
| 2: Small | 内容がよく理解されており、解決策の方針が立っている Issue。想定外の問題は起きない見込みで、他チームや他メンバーとの調整も不要。<br><br>例: 既存のデータや機能を公開する新規 API エンドポイントのようなシンプルな機能、または一般的なバグやパフォーマンス課題。 |
| 3: Medium | 内容がよく理解されており、解決策の方針が立っている Issue。ただし、フィーチャーフラグの運用など、リリースにあたって他チームの関与や調整が必要になる。<br><br>例: バックエンドとフロントエンドの両方にまたがる一般的な機能、または大半のバグやパフォーマンス課題。 |
| 5: Large | 複雑であることが判明している Issue。解決策の方針は立っているが、考慮すべき主要なエッジケースが多数あり、想定外の事態も見込まれる。他チームとの広範な調整や、慎重なリリース手順の検討が必要になる。パフォーマンスへの悪影響や重大な障害につながるリスクがある場合や、複数のコンポーネント（backend、frontend、gitaly、workhorse、runner など）にまたがる変更、コンポーネント間の連携方法の変更を伴う場合もある。<br><br>例: 後方互換性が求められる API コントラクトの変更、安全なリリースに複数のフィーチャーフラグを要する Issue、チーム内に既存の知見がない領域の Issue、普段チームが扱わないコンポーネントの変更を伴う Issue。 |
| 8: Unknown | ウェイト 8 の Issue はそのままスケジュールせず、より小さな Issue に分割できるよう追加調査を行う。<br><br>例: 原因がよくわかっていない、または再現が難しいバグ、解決策の案がまだないバグや機能。 |

1 日以内に Issue のウェイトを判断できない場合は、詳細を調べるための[技術調査 Issue](/handbook/engineering/development/sec/security-platform/secrets-manager/#technical-investigation)を別途作成します。

#### デザインと開発のコラボレーション

デザイン提案が必要な Issue では、[プロダクト開発フロー](/handbook/product-development/how-we-work/product-development-flow/)に従います。価値があり使いやすい体験を提供しつつ [MLP ガイドライン](/handbook/product/product-principles/#the-minimal-lovable-product-mlp)に沿った内容になるよう、デザインと開発は初期段階から連携して進めます。

SSOT を維持するため、デザインと開発で同じ Issue を使用します。これにより両チームの重複作業を減らせます。Product Designer は [UX 完了の定義](https://docs.gitlab.com/development/contributing/merge_request_workflow/#definition-of-done)テンプレートを使用して、その Issue がプロダクト開発フローのどの段階にあるかを明示します。実際の例として https://gitlab.com/gitlab-org/gitlab/-/issues/33418/ を参照してください。

デザインが完了し、適切なワークフローラベルが付与されたら、必要に応じてデザイン、品質、開発（FE、BE、EM を含む）が協力して実装向けに Issue をさらに細分化します。

#### 技術調査 {#technical-investigation}

リファインメントの過程で、新機能に[ブループリント](https://gitlab.com/gitlab-com/gl-infra/readiness/-/blob/master/doc/workflow.md)が必要だと判明したり、問題のスコープの絞り込み・パフォーマンスの確保・将来の技術的負債の削減のためにメンテナーからの意見を得たいとチームが判断したりすることがあります。その場合、チームは技術調査（Technical Investigation）Issue を作成し、1 人のチームメンバーに割り当てます。担当メンバーは、課題へのアプローチを明確にするためのドキュメント、概念実証（PoC）、その他の成果物を最小限の時間（理想的には 5 営業日以内）で作成します。これは情報収集や他メンバーとの解決策の検証、実行計画の立案に役立ちます。機能本体の開発に着手する前に、技術調査 Issue に記載された具体的な疑問点への回答をまとめます。このプロセスは[スパイク](/handbook/product/product-processes/#spikes)の考え方に相当します。

可能な限り、担当メンバーは別の開発者と同期の時間を設けてペアで調査と結果の共有を行うことが推奨されます（技術調査 Issue の例: [gitlab#336617](https://gitlab.com/gitlab-org/gitlab/-/issues/336617)）。デフォルトでは、技術調査 Issue のウェイトは 2 とし、着手から結果共有までを 3 営業日にタイムボックス化しています。担当メンバーの裁量でこのウェイトや期間を変更しても構いません。

調査がデリバリーを圧迫しないよう、各マイルストーンに割り当てる技術調査 Issue は 2 件までとします。

#### Issue の分割

1 つの Issue に複数のコンポーネント（例: ~frontend、~backend、~documentation）が含まれる場合は、個別の実装 Issue に分割することを推奨します。分割後の Issue には `Frontend: [Issue title]` や `Backend: [Issue title]` のようなタイトルを付け、一方が他方の完了を待つ関係にある場合は `blocked by` を設定します。機能全体に関する議論は元の Issue に集約し、分割した実装 Issue は実作業の進捗追跡に使用します。Issue を分割することには以下のメリットがあります。

1. Issue ごとに DRI が 1 人に定まる。
1. ワークフローラベルやヘルスステータスが実態を正確に表すようになる。
1. より高い精度でウェイトを見積もれる。
1. ある実装を別の実装のブロッカーとして明示できる。
1. 各職種（FE・BE など）が着手可能な作業を把握しやすくなる。
1. 複数のマイルストーンにまたがって機能開発をスケジュールできる。
1. チームメンバーが[グループワークフローボード](https://gitlab.com/groups/gitlab-org/-/boards/4876910?label_name[]=group%3A%3Apipeline%20security)から作業を選ぶ際、どの Issue がどのコンポーネントに対応するのかが一目でわかる。

#### エラーバジェットの Issue

ステージグループごとの[エラーバジェット](/handbook/engineering/error-budgets/)は、顧客やインフラのパフォーマンスに影響を与えている課題を特定し、優先順位を付けるために設けられています。

Pipeline Security グループのエラーバジェット消費の要因となっている課題の特定には、[Pipeline Security グループのエラーバジェットダッシュボード](https://dashboards.gitlab.net/d/stage-groups-pipeline_security/stage-groups-pipeline-security-group-dashboard?orgId=1)を使用します。

Engineering Manager は毎週エラーバジェットダッシュボードを確認して、バジェット超過の有無やエラーバジェット消費の要因（該当するものがある場合）を特定し、根本原因に対処するための Issue を作成して Product Manager が優先順位を判断できるようにします。エラーバジェット消費への対策 Issue には適切なラベルを付与し、[技術的負債のプロセス](#prioritizing-technical-debt-and-deferred-ux)に従って優先順位を決定します。

#### 技術的負債と Deferred UX の優先順位付け {#prioritizing-technical-debt-and-deferred-ux}

技術的負債と [Deferred UX](/handbook/upstream-studios/operations/#ux-labels) の優先順位付けは、[全社のガイダンス](/handbook/engineering/development/principles/#prioritizing-technical-decisions)に従って行います。これらを効果的に管理するため、着手可能な状態にある技術的負債、Deferred UX、および機能メンテナンスの Issue は「~workflow::scheduling」列で追跡し、将来の開発ベロシティへの影響を踏まえたうえで Product が優先順位を決定します。各マイルストーンでは、ウェイトベースのキャパシティの一定割合（約 30%）を技術的負債と Deferred UX の解消に充てることを目指します。なお、バグは技術的負債とは見なさず、残りのウェイトベースのキャパシティの中で優先順位を付けます。

#### マイルストーンの成果物

Engineering Manager は、以下の基準を満たす Issue に `Deliverable` ラベルを付与します。

- ユーザーが目に見える価値を得られるもの
- Issue ボードの上位に位置している（優先度が高い）
- Issue の内容が明確に定義されている
- UX DoD が適用されている
- Issue にウェイトが設定されている
- 割り当てられたマイルストーン内で完了できるキャパシティがあると Engineering Manager が判断している
- チームがその Issue をマイルストーンに受け入れ、~"workflow::ready for development" ステータスへ移動している

#### 準備完了の定義 {#definition-of-ready}

チームが作業対象として Issue をマイルストーンに受け入れるには、事前に以下の基準を満たしている必要があります。

- ~"type::feature" ラベルが付いた Issue には、「なぜ行うのか」と顧客の課題が明確に記載されている
- ~"type::bug" ラベルが付いた Issue には、再現手順が記載されている
- 必要に応じて、デザインタブにデザインが添付されている
- Software Supply Chain Security:Pipeline Security のエンジニアが担当する Issue には、[ウェイト](/handbook/engineering/devops/create/source-code/backend/#weighting-issues)が設定されている
- デザイン提案が [UX 完了の定義 (DoD)](https://docs.gitlab.com/development/contributing/merge_request_workflow/#definition-of-done) を満たしている

#### ブロックの定義 {#definition-of-blocked}

`Canary` 環境での検証を行う前に別の Issue の完了を待つ必要がある Issue はブロック状態（blocked）と見なし、`~workflow::blocked` ラベルを付与します。あわせて、Issue の[関連 Issue セクション](https://docs.gitlab.com/ee/user/project/issues/related_issues.html#adding-a-related-issue)でもブロック関係を登録します。

#### フォローアップ Issue

他の Issue からの派生で作成され、かつ作成と同じマイルストーン内で対応する Issue には、`~follow-up` ラベルを付与して管理しています。チームが `~follow-up` ラベルを付けて作成する項目の例としては、機能のスコープ追加、コードレビューで出たブロッカーではない改善提案、UI の追加ブラッシュアップ、後回し可能なリファクタリング、優先度の低い（P2 以下の）バグ修正などが挙げられます。

#### リリース記事チェックリスト Issue

各マイルストーンでは、チームの[リリース記事](https://docs.gitlab.com/development/documentation/release_notes/)の進捗をチームメンバーが追跡できるよう、[リリース記事チェックリスト](https://gitlab.com/gitlab-org/ci-cd/pipeline-security-group/-/issues/new?issuable_template=Release-Post-Issue) Issue を作成します。このチェックリスト Issue では、リリース記事のマージリクエストと、実装 Issue へのリンク、更新されたドキュメントへのリンク、各 Issue の担当エンジニアを紐付けて一覧化します。これにより、必要な情報を 1 か所でまとめて確認できます。

### ワークフロー

以下に特記がない限り、Software Supply Chain Security:Pipeline Security グループは標準の[エンジニアリング](/handbook/engineering/workflow/)、[プロダクト](/handbook/product-development/how-we-work/product-development-flow/)、[プロダクトデザイン](/handbook/upstream-studios/product-design/workflow/)のワークフローに従います。

#### 新しい作業の開始 {#starting-new-work}

Software Supply Chain Security:Pipeline Security のチームメンバーには、[マイルストーンボード](https://gitlab.com/groups/gitlab-org/-/boards/364216?label_name[]=group%3A%3Apipeline%20security&milestone_title=Started)を **_右から左へ_** 見て着手する作業を探すことが推奨されています。これは _「右から引く（Pulling from the right）」_ とも呼ばれます。ボード上で前進を手助けできる Issue がある場合は、新しい作業を始めるよりもそちらを優先します。自分が担当に割り当てられていない Issue であっても、貢献してボード上の進捗を後押しできそうであればコードレビューを行うこともこれに含まれます。

具体的には、以下の順序で対応します。

- コードが staging、canary、または production に反映されたことの検証を行う
- `workflow::in review` の Issue のコードレビューを行う
- `workflow::in development` 列でブロックされているメンバーの解消を手伝う
- 上記をすべて確認したうえで、最後に `workflow::ready for development` 列から `Deliverable` を選ぶ

このプロセスの目的は WIP（仕掛かり作業）を減らすことです。WIP を減らすことで自然と「着手を減らし、完了を増やす（Start less, finish more）」動きになり、サイクルタイムも短縮されます。なお、マージリクエストの DRI はあくまでも **作成者** である点を忘れないでください。チームワークを重視するからといって、[GitLab のバリューで DRI が奨励されている](/handbook/people-group/directly-responsible-individuals/#dris-and-our-values)という原則が薄れるわけではありません。

##### 着手できる Deliverable Issue が残っていない場合はどうするか？

「右から引ける」`Deliverable` Issue がもう残っていない場合、チームメンバーは以下のいずれかに取り組めます。

- `workflow::ready for development` と `SSCS::P2` ラベルが付いた Issue を引き受ける。
- 今後のマイルストーンの準備を進めるため、`workflow::planning breakdown` と `needs weight` ラベルが付いた Issue のリファインメントを行う。
- 関心のある技術的負債や取り組みやすい改善 Issue（low-hanging fruit）に着手する。こうした Issue は成果物（Deliverable）として計画されるほどの優先度が付かないことが多いため、キャパシティに余裕があるときに主体的に取り組むことが推奨されます。

##### 優先順位

マイルストーン内で優先度の高い Issue を示すために、一連のラベルを使用しています。

- 各マイルストーンにおける最優先事項は、`Deliverable` および `SSCS::P1` ラベルが付いた Issue です。
- `Deliverable` の中に `bug::vulnerability` ラベルも付いた Issue がある場合は、他のどの成果物よりも最優先で対応します。
- 将来のマイルストーンの成果物として計画されている Issue の優先順位付けには、`SSCS::P2` および `SSCS::P3` ラベルを使用します。

特定の Issue を `Deliverable` にすべき、または優先度を引き上げるべきだと考える場合、チームメンバーは該当 Issue 上で Product Manager と Engineering Manager にメンションして議論・判断を仰ぐことが推奨されます。なお、`Deliverable` ラベルの対象として検討するには、Issue のリファインメントとウェイト設定が完了している必要があります。

#### コードレビュー

私たちは[コードレビューガイドライン](/handbook/engineering/workflow/code-review/)に従い、リスクに基づいてコードをレビューします。レビュアーとメンテナーの組み合わせを固定せず、マージリクエストのリスクに応じて必要なレビューを決めます。

- 低リスクの変更は、GitLab Duo の指摘に対応し、必須チェックに合格すれば、人によるレビューを経ずにマージされます。
- 中リスクの変更には、1 人のレビュアーによるレビューが必要です。
- 高リスクの変更には、独立した 2 人目のレビュアーによるレビューが必要です。

`gitlab-org/gitlab` では、[MR Risk Labeler](/handbook/engineering/architecture/non-linear-productivity/mr-risk-labeler/) が各マージリクエストを評価し、その結果に応じた承認手順を適用します。リスクは対象プロダクトの種類ではなく、変更が及ぼし得る影響で決まるため、Secrets Manager の変更がすべて高リスクになるわけではありません。[`gitlab-org/gitlab` のルール](https://gitlab.com/components/agents-and-flows/gitlab-merge-request/-/blob/main/instructions/278964/mr-risk-rules.yml)で常に高リスクと評価される変更の例は次のとおりです。

- データベースマイグレーション。
- ポリシーファイルやその他の認可関連ファイルの変更。
- シークレットの取り扱いの安全性を損なう変更や、トークンまたは認証情報をキャッシュする変更。

私たちの OpenBAO プロジェクトなど、ラベラーがまだ稼働していないプロジェクトでは、既存のレビュールールに従います。評価にかかわらず、人にレビューを依頼することもできます。

マージリクエストに人によるレビューが必要で、グループ外では把握しにくい背景知識が求められる場合は、Secrets Manager のチームメンバーに優先して依頼してください。Reviewer Roulette も引き続き利用できますが、任意です。

また、[GitLab のコードレビュープロセス](/handbook/engineering/workflow/code-review/#reviewer)にあるように、担当に割り当てられていなくてもチームメンバー同士でマージリクエストをレビューすることを推奨します。互いの作業をレビューすると、担当するプロダクト領域を理解でき、機能や修正を実装する際に必要な調査が減り、[同じ仕事を引き継げる人の数](https://en.wikipedia.org/wiki/Bus_factor)が増えます。ドラフトのマージリクエストでも早期レビューを頼みやすくなり、協働を通じて解決策を改善しながらチーム内で知識を共有できます。

##### UX レビュー

Product Designer は、自ら構築、変更する UI コンポーネントも含め、本番コードで実現するユーザー体験を担当します。ユーザーに見える変更を含むマージリクエストすべてに Product Designer のレビューが必要なわけではありません。変更がユーザーの操作の流れに影響する場合、デザイン上の決定に専門的な判断が必要な場合、または関連 Issue に ~UX ラベルがあり、まだデザインが確定していない場合に依頼してください。

ユーザーに見える変更については、マージリクエストの説明にスクリーンショットや画面録画を含めてください。レビュアーやデザイナーがブランチをチェックアウトせずに確認できます。

#### Issue ヘルスステータスの定義

- **On Track** - 現在のマイルストーン内で完了しリリースできる確信がある状態。あとは[山を下るだけ（方針が固まり実装を進めるだけ）](https://basecamp.com/shapeup/3.4-chapter-13#work-is-like-a-hill)の状態です。
- **Needs Attention** - 放置すると目標リリースに間に合わなくなる懸念事項、新たな複雑さ、または未解決の疑問がある状態。今週中に `On Track` へ戻すために協力が必要です。
  - このステータスに変更する際は、停滞を解消して `On Track` に戻すうえで力を貸してくれそうなメンバーに Issue 上でメンションしてください。
- **At Risk** - 現状のままでは予定リリースに間に合わず、今日中に `On Track` へ戻すための即時対応が必要な状態。
  - このステータスに変更する際は、Slack の [#g_pipeline-security](https://gitlab.slack.com/archives/CPANF553J) チャンネルへの投稿を検討してください。停滞を解消して `On Track` に戻すためにできることがあれば、メッセージに添えてください。
  - 注: 現在のマイルストーン内で軌道に戻す手立てが残っていないケースもあり得ます。その場合は、判明した時点で速やかにマネージャーへ知らせてください。

#### Issue の進捗アップデート {#issue-progress-updates}

エンジニアが現在 Issue の作業を進めている場合（現在のマイルストーンで ~workflow::"In dev" 以降のステータスにある場合）、または担当 Issue について共有すべき重要な情報がある場合は、週次のまとめとして Issue にトップレベルコメントで進捗アップデートを残します。

進捗コメントには以下の内容を含めることを推奨します。

- 最新のヘルスステータス
- ブロッカー（ある場合）
- 完了した作業のメモ
- レビューが開始されているかどうか
- その他、共有しておくと有益だと判断した情報
- コメント内で EM に cc（メンション）を付ける

1 つの Issue に複数人で取り組んでいる場合は、フロントエンドとバックエンドのどちらの進捗かも明記します。また、その Issue に紐付く各 MR の進捗も含めてください。あわせて、このタイミングで Issue の[ヘルスステータス](https://docs.gitlab.com/ee/user/project/issues/#health-status)も更新します。

フォーマットは厳密に決まっているわけではありませんが、以下のような形式が参考になります。

```text
Health status: (On track|Needs attention|At risk)
Notes: (Share what needs to be shared specially when the issue needs attention or is at risk)
```

```text
Health status: (On track|Needs attention|At risk)
What's left to be done:
What's blocking: (probably empty when on track)
```

```text
## Update <date>
Health status: (On track|Needs attention|At risk)
What's left to be done:

#### MRs
1. !MyMR1
1. !MyMR2
1. !MyMR3
```

このアプローチには以下のようなメリットがあります。

- ボード上で Issue を前に進めるために何を手伝えるかを、他のチームメンバーが判断しやすくなる
- アイデアを持つ他のエンジニアが議論に加わり、協力するきっかけになる
- 進捗を書き残すことが、疑問点を質問したり議論を始めたりする良い機会になる
- より広い GitLab コミュニティがプロダクト開発の状況をより追いやすくなる
- 振り返り（レトロスペクティブ）を行う際に、直面した障害の経緯をすぐに確認できる
- Product Manager と Engineering Manager が作業の進捗を把握しやすくなる

補足とヒント:

- 特別な事情がない限り、エンジニアは少なくとも週に 1 回は進捗アップデートを残すことが期待されます
- 作業の中断を最小限にするため、自身のワークフローの中で区切りの良いタイミングで記入するのが理想です
- 毎週決まった曜日や時刻に投稿する必要はありません
- 基本的に、進捗を残しやすい自然な区切りのタイミングが最適なタイミングです
- 作業を進める中での技術的なメモや思考の整理（考えを書き出す場）としても、このアップデートを積極的に活用してください

#### フィーチャーフラグ配下の変更の監視

[GitLab におけるフィーチャーフラグを使った開発](https://docs.gitlab.com/ee/development/feature_flags/)に記載されている手順に加え、Software Supply Chain Security:Pipeline Security のエンジニアは可能な限りダッシュボードやログを用いて、自身の変更がインフラに与える影響を監視します。フィーチャーフラグを使うことで本番環境でのコードの挙動をエンジニア自身が完全に制御できるため、変更が本番インフラに与える影響の監視についても主体的にオーナーシップを持てます。変更の監視には[監視用の便利なダッシュボード集](/handbook/engineering/monitoring/#selection-of-useful-dashboards-from-the-monitoring)、特に本番環境での変更監視には [Rails コントローラーダッシュボード](https://dashboards.gitlab.net/d/web-rails-controller/web-rails-controller)（社内専用）を使用します。変更で想定される影響や Issue で指摘された考慮事項に応じて、レイテンシ、スループット、CPU 使用率、メモリ使用率、データベース呼び出し回数などの指標を評価します。

このプロセスの目標は、変更が本番インフラに悪影響を及ぼし得る時間を最小限に抑えることです。副次的なメリットとして、エンジニアが監視ツールに習熟し、変更がインフラ指標にどのような結果をもたらすかを予測する経験を深められます。

#### Issue のクローズ

Issue が[完了の定義](https://docs.gitlab.com/ee/development/contributing/merge_request_workflow.html#definition-of-done)を満たしていることを確認したエンジニアが、責任を持ってその Issue をクローズします。完了確認の責任を持つのは、その Issue の DRI であるエンジニア、またはその Issue の作業を完了させる最終マージリクエストの DRI であるエンジニアです。

#### コミュニティコントリビューションの Issue

コード、ドキュメント、UX など、どのような形であれ GitLab へのコントリビュートに関心を持ってくれたすべての人を温かく迎える環境を作りたいと考えています。

[コミュニティコントリビューター](https://about.gitlab.com/community/contribute/)が作成したマージリクエストによって Issue の解決が進められている場合、状況を確実に把握できるよう Engineering Manager が関連 Issue を自分自身に割り当てます。Engineering Manager は、マージリクエストのプロセスを通じてコミュニティコントリビューターをサポート（コーチング）するか、チームメンバーのエンジニアにそのサポートを委任する責任を担います。

### ラベル

#### カテゴリーラベル

Pipeline Security グループは、以下のプロダクトマーケティングカテゴリーを担当しています。

| ラベル                 | |  | | |
| ----------------------| -------| ----|------------| ---|
| `Category:Secrets Management` | [Issue](https://gitlab.com/groups/gitlab-org/-/issues?sort=created_date&state=opened&label_name[]=Category:Secrets+Management) | [MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=Category%3ASecrets%20Management) | [方向性](https://about.gitlab.com/direction/software_supply_chain_security/pipeline_security/secrets_management/) | [ドキュメント](https://docs.gitlab.com/ee/ci/secrets/index.html) |
| `Category:Artifact Security` | [Issue](https://gitlab.com/groups/gitlab-org/-/issues?sort=created_date&state=opened&label_name[]=Category:Secure+Artifacts) | [MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=Category%3ASecure%20Artifacts) | [方向性](https://about.gitlab.com/direction/software_supply_chain_security/pipeline_security/artifact_security/) | ドキュメント - 未定 |

#### 機能ラベル

| ラベル                 | |  | 説明 |
| ----------------------| -------| ----|------------|
| `CI job token` | [Issue](https://gitlab.com/groups/gitlab-org/-/issues/?sort=updated_desc&state=opened&label_name%5B%5D=CI%20job%20token) | [MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=CI%20job%20token) | ビルド環境で利用可能な `CI_JOB_TOKEN` に関する機能。 |
| `secrets storage` | [Issue](https://gitlab.com/gitlab-org/gitlab/-/issues/?sort=popularity&state=opened&label_name%5B%5D=secrets%20storage) | [MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=secrets%20storage) | ビルド環境におけるシークレットマネージャーの利用（シークレットストレージプロバイダーとの連携を含む）に関する機能。 |
| `external authentication` | [Issue](https://gitlab.com/groups/gitlab-org/-/issues/?sort=updated_desc&state=opened&label_name%5B%5D=external%20authentication) | [MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=external%20authentication) | ビルド環境で利用可能な外部認証用トークンに関する機能。 |
| `SLSA` | [Issue](https://gitlab.com/groups/gitlab-org/-/issues/?sort=updated_desc&state=opened&label_name%5B%5D=SLSA) | [MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=SLSA) | [Supply-chain Levels for Software Artifacts (SLSA)](https://slsa.dev/)に関する機能。 |
| `ID tokens` | [Issue](https://gitlab.com/gitlab-org/gitlab/-/issues/?sort=popularity&state=opened&label_name%5B%5D=ID%20tokens) | [MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=ID%20tokens) | ID トークン（`id_token`）の利用に関する機能。ID トークンは GitLab CI/CD ジョブに付与できる JSON Web Token (JWT) であり、サードパーティサービスとの OIDC 認証に使用できる。 |

### ミーティング

#### Pipeline Security グループの週次ミーティング

この同期ミーティングでは、作業を妨げていることや過去 1 週間で特筆すべきことを議論します。チームが定期的に顔を合わせる場です。現在はチームが複数の地域にまたがっているため、毎週 APAC/EMEA 向けと AMER 向けの 2 回開催しています。非同期でも議論を確認できるように、それぞれ録画します。

各チームが 1 回のミーティングに集まれるように、チーム内の勤務時間帯を近づける取り組みを進めています。Application チームと OpenBAO チーム間の協働は、引き続き Issue、マージリクエスト、`#sec-secrets-manager` チャンネルを使って非同期で行います。

#### 非同期スタンドアップ

非同期スタンドアップには、Slack と連携した [geekbot](https://geekbot.com/)を使用しています。スタンドアップの目的は、各自が取り組んでいる作業をチーム内で共有し、ブロッカーを早期に可視化して解消できるようにすることです。スタンドアップボットは火曜日と金曜日の現地時間午前 10 時に実行され、以下の 3 つを質問します。

1. 前回のアップデート以降に完了したことは何ですか？
2. 現在取り組んでいることは何ですか？
3. 進捗の妨げになっていること（ブロッカー）はありますか？

毎週、チームメンバーは現在のマイルストーンで担当している Issue について簡潔な進捗を共有します。
進捗は [Issue の進捗アップデート](#issue-progress-updates)のガイドラインに従い、該当 Issue へのコメントとして共有します。
Engineering Manager が翌月曜日にグループの週次アップデートを公開できるよう、金曜日（またはその週の最終稼働日）に投稿することが推奨されます。

#### 非同期月次レトロスペクティブ {#async-monthly-retrospectives}

月次レトロスペクティブには、[こちらのプロジェクト](https://gitlab.com/gl-retrospectives/sscs/pipeline-security/-/issues)の GitLab Issue を使用します。この Issue は現在のマイルストーンの終盤に自動作成されます。月次レトロスペクティブ Issue の目的は、マイルストーンを振り返り、うまくいったこと、うまくいかなかったこと、今後改善できることについて話し合うことです。
マイルストーンの終わりまで待ってからまとめて書き込むのではなく、月間を通じて随時コメントを追加していくことを推奨しています。記入忘れを防ぐため、毎週金曜日に #g_pipeline-security チャンネルへ Slack リマインダーが届くよう設定しています。

レトロスペクティブのコメントを分析して具体的なアクションにつながる知見を抽出する際には、[レトロスペクティブ要約用 AI プロンプト](/handbook/engineering/development/sec/security-platform/secrets-manager/ai-prompts/#retrospective-summary)を活用できます。

## 当チームとの連携方法

### Issue での連絡

Pipeline Security グループが担当する Issue には ~"group::pipeline security" のグループラベルが付与されます。また、DevOps ツールチェーンの SSCS ステージに関連する Issue には ~"devops::software supply chain security" ラベルが付与されます。

特定のメンバーに連絡したい場合は、Issue 内で `@mention` を使ってメンションできます。グループ全体に知らせたい場合は、`@gitlab-com/pipeline-security-group` にメンションするとチーム全員に通知されます。

## AI プロンプト

日々の定常業務を効率化するため、GitLab Duo で利用できる AI プロンプト集を整備しています。これらのプロンプトは、当チーム固有のワークフローやプロセスに合わせて調整されています。

- [Secrets Manager グループ向け AI プロンプト](/handbook/engineering/development/sec/security-platform/secrets-manager/ai-prompts/)
