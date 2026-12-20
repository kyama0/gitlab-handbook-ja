---
title: "Software Supply Chain Security:Pipeline Security グループ"
description: "GitLab Software Supply Chain Security:Pipeline Security グループのハンドブックページ"
upstream_path: /handbook/engineering/development/sec/software-supply-chain-security/pipeline-security/
upstream_sha: d92acb119be844b83eb2f76de26d722afea570c3
translated_at: "2026-07-21T06:59:28+09:00"
translator: codex
stale: false
lastmod: "2026-07-20T13:03:25-03:00"
---

## ビジョン

ソフトウェアサプライチェーンのプロセスにセキュリティを組み込み、パイプラインとジョブに対して適切なレベルの可視性を実現します。これにより、組織が CI パイプラインを安全に運用できるようにします。

当チームは以下のカテゴリーの提供を担っています。

- [Secrets Management](https://about.gitlab.com/direction/software_supply_chain_security/pipeline_security/secrets_management/)
- [Artifact Security](https://about.gitlab.com/direction/software_supply_chain_security/pipeline_security/artifact_security/)

## ミッション

当グループのミッションは、高い運用効率と高度なセキュリティを両立しながら、大規模なパイプラインを安全に運用できる機能を組織に提供することです。

## パフォーマンス指標 {#performance-indicators}

チームが生み出す価値は [Product Performance Indicator](https://internal.gitlab.com/handbook/company/performance-indicators/product/) を用いて測定しています。PI プロセスの目的の 1 つは、プロダクトチームとして将来の成功につながる先行指標（leading indicator）を伸ばすため、戦略面・運用面の改善に継続的に注力することにあります。
<!-- Our current PI for the Pipeline Security group is still to be determined. [View Sec Section performance indicators (internal handbook)](https://internal.gitlab.com/handbook/company/performance-indicators/product/sec-section/).-->

## チームメンバー

Software Supply Chain Security:Pipeline Security グループの常任メンバーは以下のとおりです。

{{< engineering/stable-counterparts role="Software Supply Chain Security:Pipeline Security" >}}

## ステーブルカウンターパート {#stable-counterparts}

当グループのステーブルカウンターパートは、Pipeline Security の[製品カテゴリー一覧](/handbook/product/categories/#pipeline-security-group)で確認できます。

## JTBD

現在の JTBD（Jobs to Be Done）およびジョブステートメントの一覧は[こちら](/handbook/engineering/development/sec/software-supply-chain-security/pipeline-security/JTBD/#jobs-to-be-done)で閲覧・コントリビュートできます。

## テクノロジー

他の多くの GitLab バックエンドチームと同様、メインの [GitLab アプリケーション](https://gitlab.com/gitlab-org/gitlab)における Rails 開発に多くの時間を費やしています。また、Docker や Kubernetes の知識も当チームの業務で大いに役立ちます。

## よく使うリンク

- [Issue Tracking Board](https://gitlab.com/groups/gitlab-org/-/boards/364216?scope=all&utf8=%E2%9C%93&state=opened&label_name[]=group::pipeline+security)
- [Issue Backlog](https://gitlab.com/gitlab-org/gitlab/-/issues/?sort=updated_desc&state=opened&label_name%5B%5D=group%3A%3Apipeline%20security)
- [Slack Channel](https://gitlab.slack.com/archives/g_pipeline-security)
- [Group Direction Page](https://about.gitlab.com/direction/software_supply_chain_security/pipeline_security/)
- [GitLab Unfiltered YouTube Playlist](https://www.youtube.com/playlist?list=PL05JrBw4t0Kq53VUOvTk3VdXN79PA0SXT)

## リポジトリ

- [GitLab](https://gitlab.com/gitlab-org/gitlab)

## 働き方

### 計画

#### 計画の全体的な進め方

当チームでは、PM・EM・UX の 3 者が連携して少なくとも 3 マイルストーン先までの作業を大枠で計画する「トリオプランニング」アプローチを採用しています。計画時には PM がチームの全体的な方向性を示し、EM と連携しながら、チームのキャパシティに照らして意欲的でありつつも現実的に達成可能な計画を立てます。これにより計画の議論に適切な牽制とバランスが働き、次期マイルストーンへの持ち越しを最小限に抑えるとともに、ロードマップ上の機能開発とエンジニアリング上の優先課題の双方にバランスよく対応できます。UX は PM と連携し、実装に間に合うようリサーチやデザインの Issue を準備します。計画作業は主に後述のリリース計画 Issue 上で非同期に進め、必要に応じて週次の 1on1 やチームミーティングで追加の議論を行います。この 3 者連携アプローチにより、依存関係に早期に対処し、プロダクトロードマップに対する Design と Engineering の足並みを揃えることができます。

#### リリース計画 Issue

各マイルストーンにおけるリリース単位の優先事項を計画するために、[リリース計画 Issue](https://gitlab.com/gitlab-org/ci-cd/pipeline-security-group/-/issues/new?issuable_template=ReleasePlan) を使用しています。この Issue には成果物（Deliverable）、キャパシティ、メンバーの休暇予定などをまとめます。これにより、各リリースで達成しようとしている全体像をチームメンバーやマネージャーが一目で把握でき、情報を集約する中心的な場所として機能します。なお、この計画 Issue はマイルストーン開始後に内容を固定し、途中の変更（開始後により優先度の高い項目が追加され、当初計画していた Issue が外された場合など）を反映するための更新は行いません。そうすることで、レトロスペクティブ Issue において当初のベースライン計画と最終的なリリース実績を比較できるようになります。

#### Issue のウェイト付けとリファインメント {#issue-weighting-and-refinement}

Issue を `workflow::planning breakdown` から `workflow::ready for development` へ進めるには、0 より大きいウェイトが設定されている必要があります。

見積もりは以下の 2 段階のプロセスで行います。

- フェーズ 1: 概算見積もり。PM がキャパシティに応じて複数マイルストーン先まで Issue をスケジュールできるよう、EM が大まかな見積もりウェイトを Issue に設定し、それをもとに PM が対象マイルストーンへ割り振ります。
- フェーズ 2: リファインメントと精緻化した見積もり。Issue が予定されているマイルストーンの直前マイルストーンの最初の 2 週間で、担当エンジニアが内容を精査し、必要に応じて見積もりウェイトを調整します。

このように段階を分ける目的は、アジャイルな計画を可能にしつつ、マイルストーン期間中に随時発生する Issue の調査・リファインメントによるエンジニアの頻繁なコンテキストスイッチ負担を軽減することにあります。さらに、グループの今後四半期の方向性をチーム全体で見通せるようにもなります。

リファインメント時に詳細な実装計画を作成する際の補助ツールとして、[Issue Refinement AI prompt](/handbook/engineering/development/sec/software-supply-chain-security/pipeline-security/ai-prompts/#issue-refinement) も活用できます。

#### Implementation テンプレート {#implementation-template}

リファインメント（フェーズ 2）では、一貫性と明確さを保つために [GitLab Implementation Issue テンプレート](https://gitlab.com/gitlab-org/gitlab/-/blob/master/.gitlab/issue_templates/Implementation.md)を使用する必要があります。このテンプレートでは以下の項目を重視しています。

- **Why are we doing this work（なぜこの作業を行うのか）**: 解決しようとしている課題について、「何を」「なぜ」の両面から明確に記述する
- **Non-functional requirements（非機能要件）**: 必要に応じて、ドキュメント、フィーチャーフラグ、パフォーマンス、テストなどに関する詳細を記載する
- **Implementation Plan（実装計画）**: 詳細な技術アプローチと実装手順
- **Verification Steps（検証手順）**: 実装を検証するための具体的なステップ

Issue のリファインメントを行う際、エンジニアは以下の点に沿って進めます。

1. Issue の概要欄に Implementation テンプレートの構成を適用する
2. すべてのセクションに関連情報を漏れなく記入する
3. どのエンジニアが読んでもアプローチを理解し、すぐに開発に着手できるだけの十分な詳細を記載する
4. 信頼できる唯一の情報源（SSoT）として、必要な情報はすべて（コメント欄ではなく）Issue の概要欄に集約する。コメント欄は補足的な背景情報のやり取りにのみ使用する

この標準化されたアプローチにより、内容が明確になり、リファインメントにかかる時間が短縮され、実装 Issue に求められる水準についてチーム全員が共通の認識を持てるようになります。

#### Issue のウェイト基準 {#issue-weight-system}

Issue のウェイトは、以下の観点における複雑さに基づいて決定します。

- コード変更 - 必要なコード変更を行う難易度はどの程度か？
- 他チームとの連携・依存関係 - 他チームとのやり取りがどの程度必要になるか？
- 本番環境への展開手順 - コード変更を安全に本番環境へ届けるために何が必要か（フィーチャーフラグ、下位互換性の維持など）？
- パフォーマンスへの影響 - システムの高いパフォーマンスを維持するためにどのような対応が必要か？

これらの基準に基づき、Issue には以下のいずれかのウェイトを設定します。

| ウェイト | 説明  |
| --- | --- |
| 1: Trivial | 内容が非常によく理解されている Issue。具体的な解決策がすでに明確かつ単純であり、変更範囲も極めて局所的である。<br><br>例: ドキュメントの更新、単純なリグレッション修正、数行のコードで修正できるバグや技術的負債。 |
| 2: Small | 内容がよく理解されており、解決方針の概略が固まっている Issue。想定外の問題は発生しない見込みであり、他チームや他メンバーとの調整も不要である。<br><br>例: 既存のデータや機能を公開する新しい API エンドポイントのような単純な機能、一般的なバグやパフォーマンス上の問題の修正。 |
| 3: Medium | 内容がよく理解されており、解決方針の概略が固まっている Issue。ただし、フィーチャーフラグの運用など、リリースにあたって他チームの関与や調整が必要になる。<br><br>例: バックエンドとフロントエンドの両方にまたがる一般的な機能開発、大半のバグやパフォーマンス上の問題の修正。 |
| 5: Large | 複雑であることが判明している Issue。解決方針の概略はあるものの、考慮すべき重要なエッジケースが多数あり、想定外の事態も起こり得る。他チームとの広範な調整や慎重なリリース手順の検討が必要であり、パフォーマンスへの悪影響や重大な障害につながるリスクを伴う場合もある。また、複数のコンポーネント（backend、frontend、Gitaly、Workhorse、Runner など）にまたがる変更や、コンポーネント間の連携方式自体の変更を含むことがある。<br><br>例: 下位互換性の維持を要する API 契約の変更、安全なリリースに複数のフィーチャーフラグを要する変更、チーム内に既存の知見がない領域の Issue、普段扱わないコンポーネントの変更を伴う Issue。 |
| 8: Unknown | ウェイト 8 の Issue はそのままスケジュールせず、より小さな Issue に分割できるよう追加調査を行う必要がある。<br><br>例: 原因がよくわかっていない、または再現が難しいバグ、解決策の方向性がまだ立っていないバグや機能。 |

1 日以内に Issue のウェイトを判断できない場合は、掘り下げた調査を行うための[技術調査 Issue](/handbook/engineering/development/sec/software-supply-chain-security/pipeline-security/#technical-investigation) を別途作成します。

#### デザインと開発のコラボレーション

デザイン提案が必要な Issue では、[Product Development Flow](/handbook/product-development/how-we-work/product-development-flow/) に従って進めます。価値があり使いやすい体験を実現しつつ [MVC ガイドライン](/handbook/product/product-principles/#the-minimal-valuable-change-mvc)に沿った内容にできるよう、デザインと開発は初期段階から密に連携することが望ましいです。

SSoT を維持するため、デザインと開発で同じ Issue を使用します。これにより両チームの重複作業を減らせます。プロダクトデザイナーは [UX Definition of Done](https://docs.gitlab.com/development/contributing/merge_request_workflow/#definition-of-done) テンプレートを用いて、その Issue がプロダクト開発フローのどの段階にあるかを明示します（実例: https://gitlab.com/gitlab-org/gitlab/-/issues/33418/）。

デザインが完了し適切なワークフローラベルが付与されたら、デザイン、Quality、開発（FE、BE、EM を含む）が協力し、必要に応じて実装向けに Issue をさらに細かく分割します。

#### 技術調査（Technical Investigation） {#technical-investigation}

リファインメントを進めるなかで、新機能に[ブループリント](https://gitlab.com/gitlab-com/gl-infra/readiness/-/blob/master/doc/workflow.md)が必要だと判明したり、問題のスコープ絞り込みやパフォーマンス確保、将来の技術的負債の抑制に向けてメンテナーから意見を聞くべきだと判断したりすることがあります。その場合、調査用の Technical Investigation Issue を作成し、チームメンバー 1 名にアサインします。担当者はできる限り短時間（理想的には 5 営業日以内）で、課題へのアプローチを明確にするドキュメントや概念実証（PoC）、その他の成果物を作成します。これにより必要な情報を集め、他メンバーと解決策を検証し、実行計画を提案できるようになります。機能本体の開発に着手する前に、Technical Investigation Issue に記載された具体的な問いに対する回答をまとめます。このプロセスは[スパイク](/handbook/product/product-processes/#spikes)の考え方に相当します。

可能な限り、担当メンバーは他の開発者と同期セッションの時間を設け、ペアで調査と結果のまとめを行うことが推奨されます（Technical Investigation Issue の例: [gitlab#336617](https://gitlab.com/gitlab-org/gitlab/-/issues/336617)）。デフォルトでは Technical Investigation Issue のウェイトは 2 とし、着手から調査結果の共有までを 3 営業日にタイムボックス化します（担当者の判断でウェイトや期間を調整しても構いません）。

チーム全体のベロシティと [MR Rate](../engineering/metrics/#merge-request-rate) を維持するため、1 マイルストーンあたりに割り当てる Technical Investigation Issue は最大 2 件までに制限しています。

#### Issue の分割

1 つの Issue に複数のコンポーネント（`~frontend`、`~backend`、`~documentation` など）が含まれる場合は、個別の実装 Issue に分割します。分割した Issue には `Frontend: [Issue title]` や `Backend: [Issue title]` のようなタイトルを付け、一方の完了が他方の前提となる場合は `blocked by` を設定します。機能全体に関する議論は元の Issue に集約し、分割した実装 Issue は実際の作業進捗の追跡に使用します。Issue を分割することには以下のメリットがあります。

1. 1 つの Issue につき DRI が 1 人に定まる。
1. ワークフローラベルやヘルスステータスが実態をより正確に表すようになる。
1. より高い精度でウェイトを見積もれる。
1. ある実装を別の実装のブロッカーとして明示できる。
1. 各職能グループが着手可能な作業を把握しやすくなる。
1. 複数マイルストーンにまたがる機能開発をスケジュールしやすくなる。
1. [グループワークフローボード](https://gitlab.com/groups/gitlab-org/-/boards/4876910?label_name[]=group%3A%3Apipeline%20security)から作業を選ぶ際、どの Issue がどのコンポーネントに対応するのかが一目でわかる。

#### エラーバジェットに関する Issue

お客様やインフラのパフォーマンスに影響を与えている問題を各ステージグループが特定し、優先順位を付けて対処できるよう、ステージグループごとの[エラーバジェット](/handbook/engineering/error-budgets/)が設けられています。

Pipeline Security グループのエラーバジェット消費要因となっている問題の特定には、[Pipeline Security グループ Error Budget ダッシュボード](https://dashboards.gitlab.net/d/stage-groups-pipeline_security/stage-groups-pipeline-security-group-dashboard?orgId=1)を使用します。

Engineering Manager は毎週エラーバジェットダッシュボードを確認し、バジェット超過の有無や消費要因（存在する場合）を特定したうえで、Product Manager が優先順位付けできるよう根本原因に対処する Issue を作成します。エラーバジェット消費への対策 Issue には適切なラベルを付与し、[技術的負債の優先順位付けプロセス](#prioritizing-technical-debt-and-deferred-ux)に従って優先順位を決定します。

#### 技術的負債と Deferred UX の優先順位付け {#prioritizing-technical-debt-and-deferred-ux}

技術的負債および [Deferred UX](/handbook/product/ux/performance-indicators/#deferred-ux) の優先順位付けについては、[全社ガイダンス](/handbook/engineering/development/principles/#prioritizing-technical-decisions)に従います。これらを効果的に管理するため、着手準備の整った技術的負債、Deferred UX、および機能メンテナンスの Issue を `~workflow::scheduling` 列で追跡し、将来のベロシティへの影響を踏まえたうえで Product が優先順位を付けています。各マイルストーンでは、ウェイトベースのキャパシティの一定割合（約 30%）を技術的負債と Deferred UX の解消に充てるよう努めています。なお、バグは負債とは見なさず、残りのウェイトベースのキャパシティのなかで優先順位付けを行います。

#### マイルストーンにおける Deliverable

Engineering Manager は、以下の基準を満たす Issue に `Deliverable` ラベルを付与します。

- ユーザーの目に見える価値を提供するものであること
- Issue ボードの上位に位置していること（優先度が高いこと）
- 要件が明確に定義されていること
- UX DoD が適用されていること
- ウェイトが設定されていること
- 対象マイルストーン内に完了できるキャパシティがあると Engineering Manager が判断していること
- チームがその Issue をマイルストーンに受け入れ、`~"workflow::ready for development"` ステータスへ移動済みであること

#### 着手準備完了の定義（Definition of Ready） {#definition-of-ready}

チームが作業対象として Issue をマイルストーンに受け入れるには、以下の基準を満たしている必要があります。

- `~"type::feature"` ラベル付きの Issue には、明確な「理由（why）」と顧客課題が記載されていること
- `~"type::bug"` ラベル付きの Issue には、再現手順が記載されていること
- 必要に応じてデザインタブにデザインが添付されていること
- Software Supply Chain Security:Pipeline Security のエンジニアが担当する Issue には、[ウェイト](/handbook/engineering/devops/create/source-code/backend/#weighting-issues)が設定されていること
- デザイン提案が [UX Definition of Done（DoD）](https://docs.gitlab.com/development/contributing/merge_request_workflow/#definition-of-done)を満たしていること

#### ブロック状態の定義（Definition of Blocked） {#definition-of-blocked}

`Canary` 環境での検証に進む前に別の Issue の完了を待つ必要がある Issue はブロック状態と見なし、`~workflow::blocked` ラベルを付与します。あわせて、Issue の[関連 Issue セクション](https://docs.gitlab.com/ee/user/project/issues/related_issues.html#adding-a-related-issue)でもブロック関係を登録します。

#### フォローアップ Issue

他の Issue からの派生（フォローアップ）として作成され、同じマイルストーン内で対応する Issue には `~follow-up` ラベルを付与しています。`~follow-up` として切り出す対象の例としては、機能のスコープクリープ、コードレビューでの非ブロッキングな改善提案、UI の細かなブラッシュアップ、ブロッカーではないリファクタリング、優先度の低い（P2 以下の）バグ修正などが挙げられます。

#### リリース記事チェックリスト Issue

各マイルストーンで [Release Post Checklist](https://gitlab.com/gitlab-org/ci-cd/pipeline-security-group/-/issues/new?issuable_template=Release-Post-Issue) Issue を作成し、チームの[リリース記事（Release Post）](https://docs.gitlab.com/development/documentation/release_notes/)の進捗管理に活用しています。このチェックリスト Issue 上で、リリース記事の MR、実装 Issue へのリンク、更新されたドキュメントへのリンク、および各 Issue の担当エンジニアを紐付けて一覧化することで、必要な情報を 1 か所で確認できるようにしています。

### ワークフロー

以下に特記がない限り、Software Supply Chain Security:Pipeline Security グループは標準の[エンジニアリング](/handbook/engineering/workflow/)、[プロダクト](/handbook/product-development/how-we-work/product-development-flow/)、および[プロダクトデザイン](/handbook/upstream-studios/product-design/workflow/)の各ワークフローに従います。

#### 新しい作業への着手

Software Supply Chain Security:Pipeline Security のチームメンバーには、[マイルストーンボード](https://gitlab.com/groups/gitlab-org/-/boards/364216?label_name[]=group%3A%3Apipeline%20security&milestone_title=Started)の**_右から左へ_**向かって着手すべき作業を探すことが推奨されています。これは*「右から引く（Pulling from the right）」*とも呼ばれます。ボード上で前進を手伝える既存の Issue がある場合は、新規の作業に着手するよりもそちらを優先します。自分がアサインされていない Issue であっても、価値を提供してボード上の進行を後押しできると判断した場合は、コードレビューを行うことなどもこれに含まれます。

具体的には、次の優先順で対応します。

- コードが staging、canary、または production に反映されたことの検証を行う
- `workflow::in review` にある Issue のコードレビューを行う
- `workflow::in development` 列でブロックされているメンバーの解消を支援する
- 最後に、`workflow::ready for development` 列から `Deliverable` を選んで着手する

このプロセスの目的は仕掛かり作業（WIP）を減らすことにあります。WIP を減らすことで「着手を減らし、完了を増やす（Start less, finish more）」という動きが自然と促され、サイクルタイムも短縮されます。なお、チームワークを重視するからといって、[GitLab のバリューが推奨する DRI の責任](/handbook/people-group/directly-responsible-individuals/#dris-and-our-values)が薄まるわけではありません。マージリクエストの DRI はあくまで**作成者**であることを忘れないでください。

##### 着手できる Deliverable Issue が残っていない場合はどうするか？

「右から引ける」`Deliverable` Issue が残っていない場合、以下のいずれかに取り組みます。

- `workflow::ready for development` かつ `SSCS::P2` ラベルが付いた Issue に着手する。
- 次期以降のマイルストーンに向けた準備として、`workflow::planning breakdown` かつ `needs weight` ラベルが付いた Issue のリファインメントを行う。
- 関心のある技術的負債の解消や、すぐ着手できる小規模な改善（low-hanging fruit）に取り組む。こうした Issue は Deliverable として計画に入るほど優先度が高くないことが多いため、キャパシティに余裕があるときにエンジニアが主体的に取り組むことが推奨されます。

##### 優先順位

マイルストーン内で優先度の高い Issue を示すため、以下のラベル体系を使用しています。

- 当該マイルストーンの最優先対象は、`Deliverable` および `SSCS::P1` ラベルが付いた Issue です。
- `Deliverable` のなかに `bug::vulnerability` ラベルが付いた Issue がある場合は、他のどの Deliverable よりも最優先で対応します。
- 将来のマイルストーンの Deliverable 候補となる Issue の優先順位付けには、`SSCS::P2` および `SSCS::P3` ラベルを使用します。

特定の Issue を `Deliverable` に指定すべき、あるいは優先度を引き上げるべきだと考える場合は、該当 Issue 上で Product Manager と Engineering Manager にメンションして相談してください。なお、`Deliverable` ラベルの対象とするには、リファインメントとウェイト付けが完了している必要があります。

#### コードレビュー

コードレビューは、レビュアールーレットでレビュアーとメンテナーを選出する標準プロセスに従います。ただしルーレットの使用は**任意**であるため、グループ外のメンバーでは背景まで深く把握しにくい変更を含む MR の場合は、課題が適切に解決されているかを重点的に確認する一次レビューを Software Supply Chain Security:Pipeline Security チーム内のメンバーに依頼することが推奨されます。最終的な判断は担当エンジニアの裁量に委ねられますが、実装する機能の影響範囲を最もよく理解できるのは同じチームのメンバーである場合が多いという点を意識してください。その後のメンテナーレビューでは、コード品質とコーディング規約の観点が中心となります。

また、[GitLab のコードレビュープロセス](/handbook/engineering/workflow/code-review/#reviewer)に記載されているとおり、レビュアーとしてアサインされていなくても、チームメンバー同士でお互いの MR を積極的にレビューすることを推奨しています。MR には最初のドメインレビュアー以外を明示的にアサインする必要はありません。これは、アサインされていない MR にもチームメンバーが自発的に目を通す文化を促すための運用です。新しいチームとしてお互いの MR をレビューし合うことで、担当プロダクト領域への理解が深まり、機能追加や修正時の調査コストが減り、チームの[宝くじ係数（バス係数）](https://en.wikipedia.org/wiki/Bus_factor)も高まります。チーム内で事前にレビューを重ねるほど、メンテナーが MR を仕上げるための負担も軽減されます。

さらにこの取り組みにより、協力して解決策を練り上げたい WIP 段階の MR に対しても早い段階で気軽にレビューを求めやすい雰囲気が生まれ、チーム全体の知識共有も進みます。

##### UX レビュー

コードレビューの一環として、規模の大小を問わずユーザーの目に触れる変更を含む MR は、プロダクトデザイナーのレビューを受ける必要があります。判断に迷う場合でも、`~UX` ラベル付きの Issue に関連する MR であればプロダクトデザイナーを巻き込んでください。全員がスムーズにレビューできるよう、MR の概要欄には可能な限り変更箇所のスクリーンショットや画面録画を添付してください。

フィーチャーフラグで制御されている機能のイテレーションについても、変更がすぐにはユーザーに公開されない段階であってもプロダクトデザイナーに共有してください。プロダクトデザイナー側の判断で、機能が完成に近づくまでレビューを後回しにした方が効率的だと考える場合は、レビューのタイミングを遅らせることができます。これにより、プロダクトデザイナーは自身の業務優先度を柔軟に調整し、途中の MR レビューによる細かな通知ノイズを抑えることができます。

#### Issue のヘルスステータスの定義

- **On Track** - 現在のマイルストーン内で確実に完了・リリースできる見込みがある状態。未知の課題が解消され、[あとは着実に実装を進めるだけの段階（downhill）](https://basecamp.com/shapeup/3.4-chapter-13#work-is-like-a-hill)にある。
- **Needs Attention** - 放置すると目標リリースに間に合わなくなる懸念、新たな複雑さ、または未解決の疑問が生じている状態。その週のうちに `On Track` へ戻すために周囲との連携が必要である。
  - このステータスへ変更する際は、停滞を解消して `On Track` に戻すうえで力を貸してくれそうなメンバーへ Issue 上でメンションしてください。
- **At Risk** - 現状のままでは予定リリースに間に合わず、今日中に `On Track` へ戻すための即時対応が必要な状態。
  - このステータスへ変更する際は、Slack の [#g_pipeline-security](https://gitlab.slack.com/archives/CPANF553J) チャンネルへの投稿も検討してください。停滞を解消して `On Track` に戻すために周囲が協力できることがあれば、メッセージに添えてください。
  - 注: 現在のマイルストーン内ではどうしても軌道修正できないケースもあり得ます。その場合は、判明した時点で速やかにマネージャーへ知らせてください。

#### Issue の進捗アップデート {#issue-progress-updates}

現在進行形で Issue に取り組んでいる場合（現在のマイルストーンで `~workflow::"In dev"` 以降にある場合）、または担当 Issue について共有すべき重要な進展がある場合は、週末のサマリーとして Issue のトップレベルコメントに進捗アップデートを投稿します。

進捗コメントには以下の内容を含めます。

- 最新のヘルスステータス
- ブロッカー（ある場合）
- 完了した作業のメモ
- レビューに入っているかどうか
- その他、共有しておくと有益だと考える情報
- EM への cc メンション

複数人で 1 つの Issue に取り組んでいる場合は、フロントエンドとバックエンドのどちらの進捗かも明記します。また、その Issue に紐づく各 MR の状況もコメントに含め、あわせて Issue の[ヘルスステータス](https://docs.gitlab.com/ee/user/project/issues/#health-status)も更新します。

フォーマットは厳密に決まっているわけではありませんが、以下のような形式を参考にしてください。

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

この運用には以下のメリットがあります。

- Issue を前に進めるために自分が何を手伝えるかを、他のチームメンバーが把握しやすくなる
- アイデアを持つ他のエンジニアが議論に加わり、協力するきっかけが生まれる
- 進捗を書き残すこと自体が、疑問点を質問したり議論を始めたりする良い契機になる
- 社外の幅広い GitLab コミュニティもプロダクト開発の状況を追いやすくなる
- Issue の進行中にぶつかった障壁の履歴がそのまま残るため、レトロスペクティブ時に振り返りやすい
- Product Manager と Engineering Manager が作業の進捗を把握しやすくなる

運用上の補足とヒント:

- 特別な事情がない限り、少なくとも週 1 回の進捗アップデート投稿を基本としています
- 作業の中断を最小限にするため、自身のワークフローの区切りの良いタイミングで投稿するのが理想的です
- 毎週決まった曜日・時刻に投稿する必要はありません
- 区切りの良いタイミングがあれば、そのときに残すのが一番です
- 作業を進めるなかでの技術メモや気づきをまとめたり、思考の過程をそのまま書き出したりする場としても気軽に活用してください

#### フィーチャーフラグ配下の変更のモニタリング

Software Supply Chain Security:Pipeline Security のエンジニアは、[GitLab におけるフィーチャーフラグを用いた開発手順](https://docs.gitlab.com/ee/development/feature_flags/)に加え、可能な限りダッシュボードとログを用いて自身の変更がインフラに与える影響をモニタリングします。フィーチャーフラグを使えば本番環境でのコードの挙動をエンジニア自身が完全に制御できるため、変更が本番インフラに与える影響の監視についても自らオーナーシップを持つことができます。本番環境での変更監視には、[モニタリング用ダッシュボード集](/handbook/engineering/monitoring/#selection-of-useful-dashboards-from-the-monitoring)、とりわけ [Rails controller dashboard](https://dashboards.gitlab.net/d/web-rails-controller/web-rails-controller)（社内限定）を活用します。想定される影響や Issue 内で挙げられた考慮事項に応じ、レイテンシ、スループット、CPU 使用率、メモリ使用率、データベースクエリ数などの指標を評価します。

このプロセスの目的は、変更が本番インフラに悪影響を及ぼし得る時間枠を最小限に抑えることにあります。また副次的な効果として、エンジニアがモニタリングツールに習熟し、変更がインフラ指標にどう影響するかを予測する経験値を高められるというメリットもあります。

#### Issue のクローズ

Issue が [Definition of Done](https://docs.gitlab.com/ee/development/contributing/merge_request_workflow.html#definition-of-done) を満たしていることを確認したエンジニアが、責任を持ってその Issue をクローズします。完了確認の責任を担うのは、その Issue の DRI であるエンジニア、またはその Issue の作業を完結させる最終 MR の DRI であるエンジニアです。

#### コミュニティコントリビューションに関する Issue

コード、ドキュメント、UX など、どのような形であれ GitLab へのコントリビュートに関心を持ってくださるすべての方を温かく迎える環境を作りたいと考えています。

[コミュニティコントリビューター](https://about.gitlab.com/community/contribute/)による MR で Issue の解決が進められている場合、状況を確実に追跡できるよう Engineering Manager が該当 Issue を自身にアサインします。そして Engineering Manager 自身が MR プロセスを通じてコントリビューターをサポートするか、チームのエンジニアにそのサポートを委任します。

### ラベル

#### カテゴリーラベル

Pipeline Security グループは以下のプロダクトマーケティングカテゴリーを担当しています。

| ラベル                 | |  | | |
| ----------------------| -------| ----|------------| ---|
| `Category:Secrets Management` | [Issues](https://gitlab.com/groups/gitlab-org/-/issues?sort=created_date&state=opened&label_name[]=Category:Secrets+Management) | [MRs](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=Category%3ASecrets%20Management) | [Direction](https://about.gitlab.com/direction/software_supply_chain_security/pipeline_security/secrets_management/) | [Documentation](https://docs.gitlab.com/ee/ci/secrets/index.html) |
| `Category:Artifact Security` | [Issues](https://gitlab.com/groups/gitlab-org/-/issues?sort=created_date&state=opened&label_name[]=Category:Secure+Artifacts) | [MRs](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=Category%3ASecure%20Artifacts) | [Direction](https://about.gitlab.com/direction/software_supply_chain_security/pipeline_security/artifact_security/) | Documentation - TBD |

#### 機能ラベル

| ラベル                 | |  | 説明 |
| ----------------------| -------| ----|------------|
| `CI job token` | [Issues](https://gitlab.com/groups/gitlab-org/-/issues/?sort=updated_desc&state=opened&label_name%5B%5D=CI%20job%20token) | [MRs](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=CI%20job%20token) | ビルド環境で利用可能な `CI_JOB_TOKEN` 周辺の機能に関連する項目。 |
| `secrets storage` | [Issues](https://gitlab.com/gitlab-org/gitlab/-/issues/?sort=popularity&state=opened&label_name%5B%5D=secrets%20storage) | [MRs](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=secrets%20storage) | ビルド環境におけるシークレットストレージプロバイダー連携を含む、シークレットマネージャーの利用周辺の機能に関連する項目。 |
| `external authentication` | [Issues](https://gitlab.com/groups/gitlab-org/-/issues/?sort=updated_desc&state=opened&label_name%5B%5D=external%20authentication) | [MRs](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=external%20authentication) | ビルド環境で利用可能な外部認証用トークン周辺の機能に関連する項目。 |
| `SLSA` | [Issues](https://gitlab.com/groups/gitlab-org/-/issues/?sort=updated_desc&state=opened&label_name%5B%5D=SLSA) | [MRs](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=SLSA) | [Supply-chain Levels for Software Artifacts (SLSA)](https://slsa.dev/) の機能に関連する項目。 |
| `ID tokens` | [Issues](https://gitlab.com/gitlab-org/gitlab/-/issues/?sort=popularity&state=opened&label_name%5B%5D=ID%20tokens) | [MRs](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=ID%20tokens) | ID トークン（`id_token`）の利用周辺の機能に関連する項目。ID トークンとは GitLab CI/CD ジョブに付与できる JSON Web Token（JWT）であり、サードパーティサービスとの OIDC 認証に利用できる。 |

### ミーティング

#### Pipeline Security グループ週次ミーティング

ブロッカーになっている課題や、直近 1 週間の特筆すべきトピックを話し合う同期ミーティングであり、チームメンバー同士の接点として機能しています。毎週、APAC/EMEA タイムゾーン向けと AMER タイムゾーン向けの 2 セッションを開催しています。全員が非同期でも議論の内容を確認できるよう、各回とも録画しています。

#### 非同期スタンドアップ

非同期スタンドアップには、Slack と連携した [geekbot](https://geekbot.com/) を使用しています。誰が何に取り組んでいるかをチーム全体で共有し、ブロッカーを早期に可視化して解消することが目的です。ボットは火曜日と金曜日の現地時間午前 10 時に起動し、以下の 3 つの質問を投げかけます。

1. 前回のアップデート以降に完了したことは何ですか？
2. 現在取り組んでいることは何ですか？
3. 進捗の妨げ（ブロッカー）になっていることはありますか？

また毎週、現在のマイルストーンで担当している Issue について簡潔な進捗を共有します。
アップデートは [Issue の進捗アップデート](#issue-progress-updates)のガイドラインに従い、各 Issue へのコメントとして投稿します。
Engineering Manager が翌月曜日にグループ全体の週次アップデートを公開できるよう、金曜日（またはその週の最終営業日）までに投稿してください。

#### 非同期の月次レトロスペクティブ {#async-monthly-retrospectives}

月次レトロスペクティブには、[こちらのプロジェクト](https://gitlab.com/gl-retrospectives/sscs/pipeline-security/-/issues)に作成される GitLab Issue を使用しています。この Issue は現在のマイルストーンの終盤に自動作成され、マイルストーンを振り返って「うまくいったこと」「うまくいかなかったこと」「今後改善できること」を話し合う場となります。
マイルストーン終了時まで待ってからまとめて書き込むのではなく、月を通じて随時コメントを追加していくことを推奨しています。記入忘れを防ぐため、`#g_pipeline-security` チャンネルでは毎週金曜日に Slack リマインダーを流しています。

レトロスペクティブのコメントを分析して具体的なアクションにつながる知見を抽出する際は、[Retrospective Summary AI prompt](/handbook/engineering/development/sec/software-supply-chain-security/pipeline-security/ai-prompts/#retrospective-summary) を活用できます。

## 当グループとの協働方法

### Issue でのやり取り

Pipeline Security グループが担当する Issue にはグループラベル `~"group::pipeline security"` が付与されます。DevOps ツールチェーンの SSCS ステージに関わる Issue には `~"devops::software supply chain security"` ラベルが付与されます。

特定のメンバーに連絡したい場合は、Issue 内で `@mention` を付けてメンションしてください。グループ全体に知らせたい場合は、`@gitlab-com/pipeline-security-group` をメンションするとチーム全員に通知されます。

## AI プロンプト

日常の定型業務を支援するため、GitLab Duo 向けの AI プロンプト集を整備しています。いずれも当チーム固有のワークフローやプロセスに合わせて最適化されています。

- [AI Prompts for Pipeline Security Group](/handbook/engineering/development/sec/software-supply-chain-security/pipeline-security/ai-prompts/)
