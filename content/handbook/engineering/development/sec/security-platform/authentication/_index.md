---
title: "Authentication グループ"
upstream_path: /handbook/engineering/development/sec/security-platform/authentication/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
lastmod: "2026-12-04T11:39:43Z"
translated_at: "2026-12-09T13:09:35+00:00"
translator: codex
stale: false
---

Authentication グループは [Security Platform ステージ](/handbook/engineering/development/sec/security-platform/)の一部です。作業は `group::authentication` ラベルで追跡します。


### Authentication{#welcome}

#### ミッション {#mission}

当グループのミッションは、GitLab システム管理者がセキュリティと利便性の理想的なバランスを実現できるよう、必要なツール群を提供して支援することです。認証は、新しいお客様が真新しい GitLab インスタンスをセットアップする際に最初に触れる領域です。初回のログインからユーザーのオンボーディング、さらにはインスタンスの基本的なセキュリティルールを安全・柔軟かつスケーラブルに管理するところまで、できる限りシームレスな体験を実現することを目指しています。

#### 優先事項 {#priorities}

現在の優先事項は、[方向性のページ](https://about.gitlab.com/direction/software_supply_chain_security/authentication/#priorities)に優先度順に掲載しています。情報が古くならないよう、このページとの二重管理を避け、情報源を 1 か所にまとめています。

#### GitLab におけるお客様向けの成果目標 {#customer-outcomes-we-are-driving-for-gitlab}

ロードマップを通じて、お客様に次の成果を届けることを目指しています。

- Cells の取り組みを支援することで、GitLab.com における信頼性の向上と障害影響範囲の局所化を実現します。
- サービスアカウントを拡充することで、自動化ユースケースにおける認証情報セットアップ時の人手による作業を減らし、GitLab 利用時のお客様のセキュリティ態勢と業務効率を高めます。あわせて、新しいサービスアカウント UI によって高権限アカウントの設定・管理・失効を容易にし、透明性と監査性を向上させます。さらにトークン管理機能の強化と組み合わせることで、アクセストークンに関わるリスクをお客様が確信を持って管理・統制・軽減できるようにします。
- Enterprise ユーザー向けの管理機能を拡充して組織の運用負荷を軽減し、セキュリティポリシー管理を改善します。同時に、Credential Inventory を SaaS にも対応させることで、使用中の認証情報に対する可視性と制御性をすべての管理者に提供します。
- SCIM グループ同期のサポートを拡大してお客様のユーザープロビジョニング設定を改善・統一し、ユーザープロビジョニングとアクセス管理のために SAML と SCIM の両方を併用しなくて済むようにします。

#### OKR の一覧 {#list-of-okrs}

当グループの OKR は以下の領域に重点を置いています。

- [サポートおよびヘルプリクエスト体験の改善](https://gitlab.com/gitlab-com/gitlab-OKRs/-/work_items/5858)
- [不安定（flaky）なテストおよび低速なテストの削減](https://gitlab.com/gitlab-com/gitlab-OKRs/-/work_items/5853)
- [Authentication チームメンバーのキャリア成長](https://gitlab.com/gitlab-com/gitlab-OKRs/-/work_items/5643)
- [Cells への対応と調査スパイクで得た知見の共有](https://gitlab.com/gitlab-com/gitlab-OKRs/-/work_items/6280)
- [GCP 統合に関するロードマップの完遂](https://gitlab.com/gitlab-com/gitlab-OKRs/-/work_items/6186)

#### チームが追跡する指標 {#metrics-the-team-tracks}

技術的負債を適切に管理しながらロードマップを前進させ、セキュリティ脆弱性やバグに遅滞なく対応するため、チームでは次の指標を追跡しています。デリバリー指標はチームのキャパシティと作業の流れを測るためのものであり、個人のノルマではありません。また、いずれの指標も単独で人事評価の判断材料にすることはありません。

- デリバリー指標
  - チームのスループット（開発者 1 人あたりの週次マージ済み MR 数）と MR のサイクルタイム。
  - レビューのサイクルタイム（Engineering 全体の目標である 24 時間以内を基準に確認）。
  - 当グループの変更に起因するリバートおよび本番インシデント。
  - チームにおけるエージェント活用開発の導入状況。
- エンジニアリングの健全性指標
  - S1、S2、S3 バグの件数とバーンダウン率（3 つすべてで減少傾向を維持できているかを確認します。現在、未解決の S1 はなく、S2 もごく少数にとどまっています）。
  - 脆弱性の対応期限（特に SLO 超過のリスクがあるもの）。
  - Authentication API、ワーカー、Web ワークフローのエラー率。
  - Infradev Issue の SLO 達成状況。
  - バス係数を把握するためのドメイン知識領域と各領域のカバレッジ。
  - グループに関連するフィーチャーフラグ。
  - グループが担当する不安定なテスト（flaky test）。

- プロダクト指標
  - SAML、ID プロバイダー、グループ同期といった認証連携機能の利用状況
  - クレーム（申請・紐付け）済みの Enterprise ユーザー数

#### 当グループの特徴 {#what-makes-us-different}

Authentication グループは GitLab 製品の中核を担う存在です。リポジトリビューやマージリクエストビューのように特定の領域に集中するグループが多いなか、当グループの変更は多岐にわたる領域へ広範な影響を及ぼします。そのため、他のグループ以上に日頃から強く意識している重要トピックがいくつかあります。

##### セキュリティ脆弱性の Issue {#security-vulnerability-issues}

権限チェックや認証機構のバイパスは、その性質上、常にセキュリティ攻撃の主要な標的となります。そのため、新しいセキュリティ脆弱性 Issue を常に注視し、[対応期限](/handbook/security/engaging-with-security/#due-date-on-security-issues)に基づいてできる限り速やかにスケジュールへ組み込みます。セキュリティ Issue の計画には、[フィルタリング済みのマイルストーン計画 Issue ボード](https://gitlab.com/gitlab-org/gitlab/-/boards/4260654?label_name%5B%5D=sec%3A%3Asscs&label_name%5B%5D=group%3A%3Aauthentication&label_name%5B%5D=bug%3A%3Avulnerability)を使用します。すべてのチームメンバーが、[セキュリティ開発者ワークフロー](https://gitlab.com/gitlab-org/release/docs/-/blob/master/general/security/engineer.md#security-releases-critical-non-critical-as-a-developer)に沿ってセキュリティ Issue を解決できることが求められます。

##### コードレビュー {#code-review}

当グループでは Engineering 全体のリスクベースコードレビュープロセスに従っています。[広範囲に影響が及ぶ](/handbook/engineering/devops/#reducing-the-impact-of-far-reaching-work)アプリケーションコンポーネントを扱っているため、変更の大半は高リスクに該当します。

1. 認証ロジック、トークンおよび認証情報、セッション、ID プロバイダー連携に関わる変更は高リスクです。1 人目のレビュアーに加え、独立した 2 人目のレビュアーが必要です。変更を作成したエージェントを操作・指示したエンジニアは 1 人目のレビュアーにはなれますが、2 人目は務められません。2 人目のレビュアーには認証ドメインの知識を持つメンバーを優先します。
1. ドキュメント、文言、認証の挙動を変えないテストなどリスクの低い変更は、標準のレビュー区分に従います。低リスクの変更は Duo レビューの指摘事項に対応してチェックがすべてグリーンになればマージでき、中リスクの変更にはレビュアーが 1 人必要です。
1. すべての変更において、パイプラインがグリーンであること、セキュリティスキャンで問題がないこと、変更行のテストカバレッジがほぼ 100% であること、そして新しい挙動に対する機能テストが含まれていることが必須です。
1. Auth 関連のマージリクエストには、マージ前に回答必須のコメント「Should this be behind a feature flag?（フィーチャーフラグで制御すべきですか？）」が自動投稿されます。これはフィーチャーフラグの活用をエンジニアに意識してもらうとともに、フィーチャーフラグを使わない場合にもその根拠を改めて検証してもらうための取り組みです。
1. 認証関連のパスは [CODEOWNERS](https://docs.gitlab.com/ee/user/project/codeowners/) に登録されており、認証領域の文脈を把握しているエンジニアへレビューが割り当てられるようになっています。すべてのエンジニアがコードオーナーになる資格を持っています。

##### トークン関連機能および破壊的なデータ更新のロールアウトと検証 {#rollout-and-validation-for-token-related-features-or-destructive-data-updates}

トークン（PAT、PrAT、GrAT）やそれに紐づくボットアカウント・メンバーシップは極めて重要度が高いため、慎重なロールアウト手順を踏む必要があります。データベース上の大規模なデータセットを更新する機能変更についても同様です。機能完了の要件として、DRI を務めるエンジニアはロールアウト計画を作成し、同ドメインに精通した他のエンジニア少なくとも 2 名によるピアレビューを受けなければなりません。

ロールアウト計画では、変更リスクを低減するために以下の仕組みを組み合わせて活用できます。

1. 特定のグループやアクター群に限定して機能をテストできるフィーチャーフラグを活用する。それが難しい場合は、小規模なユーザー群（バッチ）に対してワーカーを実行し、問題がないことを検証してから対象範囲を広げる方法を検討する。
1. データベースの変更では、変更前後に想定されるレコード件数、最終更新日時、関連レコードを精査し、実装設計で見落としているリレーションシップがないかを確認する。
1. staging や staging-ref などの下位環境で先に変更を有効化し、期待どおりに動作することを検証する。下位環境でも可能な限り GitLab.com のデータ構造を再現するよう努める。
1. Quality チームや Delivery チームなどの社内グループを活用する。これらは本番環境上で稼働しつつも社内利用に限定されているため、本番同等の環境で悪影響を抑えながら、一般ユーザーへの展開前に実践的なユーザーテストを行える。
1. 監査イベントやログ出力を追加し、予期せぬ変更が発生した際に追跡できるよう操作の証跡を残す。

コードレビューとテストカバレッジは機能完成の基礎要件ですが、ロールアウト計画では「想定外の事態（unknown-unknowns）」への備えに重点を置くことが重要です。すなわち、実装時点の想定どおりに機能が動作しなかった場合に、問題を検知・防止し、影響を軽減するための仕組みを用意しておく必要があります。

最後に、認証周りの変更は GitLab へのアクセスや利用可否に直結するため、ほぼすべてのケースにおいて、マイルストーンの期日に間に合わせようと急ぐよりも、慎重に時間をかけてロールアウトする方が賢明です。お客様第一というバリューに基づき、利用できるあらゆるツールを活用して段階的に機能をテスト・展開してください。判断に迷った場合は[優先順位付けフレームワーク](/handbook/product/product-processes/#prioritization-framework)に立ち返り、セキュリティとデータ損失の防止を最優先に判断してください。

### 働き方 {#how-we-work}

- GitLab のバリューに沿って行動します。
- 透明性を重視し、ほぼすべての情報を公開するとともに、ミーティングは可能な限り録画・ライブ配信します。
- 自分が取り組みたい課題に取り組む機会があります。
- 誰もがコントリビュートでき、サイロを作りません。
  - Engineering、Product、Design が最初から方向性の検討や Issue の定義に携わります。
  - 全員が手を動かして構築します。Product や Design のカウンターパートも実際に動くコードでプロトタイプを作成し、エンジニアと並んで本番コードの変更にコントリビュートします。
- エージェントファーストで進めます。コードの作成、テスト、改善にエージェントを活用し、時間のかかるまとまったタスクもエージェントに委任します。手作業でのコード編集は例外的なケースにとどめます。
- グループのスタンドアップチャンネルで、任意参加の非同期デイリースタンドアップを実施しています。
  - SSCS:Authentication [#g_sscs_authentication_daily](https://gitlab.slack.com/archives/C01311Z0LDD)

#### カウンターパートとの協働 {#with-our-counterparts}

ステーブルカウンターパートとは、必要に応じて積極的に密な連携を取ることが推奨されます。リリースキックオフ前や、コードレビュー・Issue 検討時に懸念が生じた際には、Quality Engineering および Application Security のカウンターパートに随時加わってもらいます。

Quality Engineering は Quad Planning プロセスを通じてワークフローに参加し、リリース計画時のバグの優先順位付けを担います。また、新しい[エンドツーエンドテスト](https://docs.gitlab.com/ee/development/testing_guide/end_to_end/)追加時の DRI も務めています（もちろん誰でもコントリビュート可能です）。カウンターパートに相談する場面の例は以下のとおりです。

- [MR によって既存のエンドツーエンドテストが不安定になるおそれがないか Quality の意見を聞きたいとき](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/92333#note_1033648348)
- [テストを修正する最善の方法を判断するうえで助言がほしいとき](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/93467#note_1042495993)
- [適切なテストを行うためのローカル環境構築についてガイダンスがほしいとき](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/56923#note_541368575)

Application Security はセキュリティ Issue のワークフローに関与するほか、その他の機能・バグ・メンテナンスの Issue についても、把握しておくべき懸念や潜在的リスクがある場合にはスケジュール確定前に参加してもらうことが望ましいです。カウンターパートに相談する場面の例は以下のとおりです。

- [機密（confidential）扱いにすべきかどうかを確認したいとき](https://gitlab.com/gitlab-org/gitlab/-/issues/460714#note_2026742446)
- [脆弱性に該当するかどうかを確認したいとき](https://gitlab.com/gitlab-org/gitlab/-/issues/364526#note_1041178738)
- [機能提案にセキュリティ上の影響がないか一緒に検討したいとき](https://gitlab.com/gitlab-org/gitlab/-/issues/227841#note_1025940760)

#### サポート優先リクエスト {#support-priority-requests}

お客様とエンジニアリングチームをつなぐ最前線の窓口であるサポートチームは、お客様の手間やサポートチームによる手作業の介入を減らすうえで有効な、製品・プロセスの改善に関する豊富な知見を持っています。こうした機能追加や改善のリクエストには `Support Priority` ラベルが付与され、マイルストーン計画時に各マイルストーンのグループ計画 Issue 内でサポートチームのカウンターパートから提起されます。また、少なくとも年 1 回、年間ロードマップの策定時にお客様およびサポートへの影響度と照らし合わせて評価し、各マイルストーンで利用可能なキャパシティに応じてグループ内で優先順位を決定します。

#### 情報収集と共有 {#keeping-yourself-informed}

- 注目すべき主な Slack チャンネルは `#engineering-fyi`、`#team-member-updates`、`#g_sscs_authentication`、`#sec_section`、`#ceo`、`#cto` です。
- 全社やチームの最新情報の周知、重要リンクの共有、チームの稼働状況の把握を目的として、毎週 Issue を作成しています。この週次 Issue の作成は Engineering Manager が担当し、[SSCS/Auth リポジトリ](https://gitlab.com/gitlab-org/software-supply-chain-security/authentication/discussion)にある Issue テンプレートを利用できます。過去の週次アップデートはすべて、同プロジェクトの Issue 一覧を [weekly update ラベルでフィルタリング](https://gitlab.com/gitlab-org/software-supply-chain-security/authentication/discussion/-/issues/?sort=updated_desc&state=closed&label_name%5B%5D=weekly%20update&first_page_size=20)して確認できます。

#### 休暇・不在時の計画 {#out-of-office-planning}

GitLab の PTO ポリシー https://handbook.gitlab.com/handbook/people-group/time-off-and-absence/time-off-types/ に従い、年間を通じて有給休暇（PTO）や休息を積極的に取得することが推奨されています。長期休暇に向けて引き継ぎ（カバレッジ）用の Issue を作成する際は、早めに（1 マイルストーン以上前に）EM と相談して引き継ぎ内容を明確にし、他のチームメンバーが作業を引き継げるようキャパシティを確保しておくか、進行中の MR を安全に一時停止して復帰後に再開できるようにしておくかを検討してください。

理想的には、メンバーの休暇取得によってコミット済みのスケジュールが変わらないよう（あらかじめ不在を見込んだスケジュールで）作業を計画します。そうしておけば、複数の DRI がいて容易に引き継げるタスクでない限り、不在中は作業を一時停止し、復帰後に元の DRI がそのまま再開できます。

#### MR レビューリクエスト {#mr-review-requests}

CODEOWNERS ファイルには認証関連の挙動に影響し得る共通コード領域が定義されており、開発時に `group::authentication` へレビューを依頼するために使われます。レビュー依頼には、グループ内外のメンバーによる認証機能そのものの変更に関するケースがあり、その場合は当グループが機能ドメインを所有しているため、`backend` や `frontend` を含め総合的にレビューを完了させる必要があります。

一方で、チーム外で行われている認証以外の開発であっても、認証関連機能と一部重複するためにレビューが依頼されるケースも頻繁にあります。その場合は認証固有のファイルに対する変更のみをレビューし、担当者（assignee）へメンション付きのコメントで「認証固有の部分のみをレビューしたため、変更のリスクレベルに応じたその他のレビューは別途依頼してほしい」旨を伝えます。`database` レビュアー宛てのレビュー依頼でも同様の運用が行われています。

- 認証機能の開発では、複数の DRI を立てることがよくあります。これは同じ領域を担当するピアから迅速にレビューを受けられるようにするための意図的な体制ですので、積極的にピアへレビューを依頼してください。
- 同様に、認証機能に取り組む際は、レビュアーの稼働状況を確認したうえで Authentication チーム内のメンバーにレビューを依頼できます。ドメイン知識がすでにあるため、レビュー SLA の短縮につながります。この場合、レビュアーは環境構築や背景把握に時間がかかりがちな認証以外の変更よりも、チーム内の認証関連レビューを優先するよう求められます。
- 資格のあるレビュアーであれば誰に依頼しても構いません。Authentication チームのメンバー全員があらゆる領域に精通しているわけではないため、必要に応じてチーム内の別メンバーへレビューが転送されることもあります。レビューを依頼すべきドメインエキスパートがわからない場合は、DRI 一覧の Issue を確認するか、チームの Slack チャンネルまたは EM に相談してください。

レビュアー側の優先順位は以下のとおりです。

| レビュー種別 | 優先順位 | 初回レビューの SLA |
| ------ | ------ | ------ |
| ~group::authentication からのレビュー | 1 | 24 時間 |
| ドメインエキスパートとして他チームから依頼されたレビュー | 2 | 24 時間 |
| その他のバックエンドレビュー | 3 | 24 時間 |

#### 計画プロセス {#planning}

[プロダクト開発タイムライン](/handbook/engineering/workflow/#product-development-timeline)に沿って月次サイクルで計画を立てています。標準的な計画サイクルは以下のとおりです。

- 毎月初めに、Engineering Manager が次期リリース向けの[計画 Issue](https://gitlab.com/gitlab-org/software-supply-chain-security/authentication/discussion/-/issues/?sort=created_date&state=opened&label_name%5B%5D=group%3A%3Aauthentication&label_name%5B%5D=Planning%20Issue&first_page_size=20)を作成します。
  - この Issue には、そのリリースの全体テーマと、クアッド（PM・EM・UX・Quality）が優先度順の機能・バグ・メンテナンス一覧を記入するためのプレースホルダーを含めます。
  - 見積もり未了の Issue は、一度にまとめてウェイト付けしなくて済むよう、月を通じてエンジニアリング側で順次調査を進めます。マイルストーンの優先機能リストが固まったら、まだウェイトが付いていないリスト内の Issue にエンジニアリング側でウェイトを設定します。
- 毎月 12 日までの間に Issue の見積もりを行います。あわせて、バグ、メンテナンスタスク、新機能を含め、次期マイルストーンで対応すべきだとチームが考える重要 Issue も洗い出します。これにより、今後のマイルストーンで優先すべき重要 Issue のリストをチーム全員の合意のもとで整備できます。
- 12 日までに、次期リリース向けに提案されたすべての計画対象 Issue の見積もりを完了させ、`~"workflow::ready for development"` に移行させます。
  - 期日超過（スリップ）の可能性がある Issue も EM が計画に加えます。次期リリースへ確実に持ち越しになると判断できる Issue は、前もって自動的に次期リリースへ再スケジュールします。
  - 見積もり完了後、見積もり結果をもとに Engineering Manager と Product Manager が提案スコープの調整を協議・合意します。この段階で、チームとしてデリバリーを確約する Issue に Engineering Manager が `~Deliverable` ラベルを付与します。`~"bug::vulnerability"` などの重要項目や、完了確度を高めるために真っ先に着手すべき項目は、[こちらのボード](https://gitlab.com/gitlab-org/gitlab/-/boards/4374016)のようなワークフローダッシュボードの `~Pick-first` 列で確認できます。

特定のマイルストーンが設定されていても `~Deliverable` ラベルが付いていない項目は、そのマイルストーンでの提供を確約していないものを意味します。これらはバックログへ戻すか、将来のリリースでの対応を再検討します。この整理は Engineering Manager が推進します。

#### 見積もりプロセス {#estimation-process}

Issue の開発に着手する前に、予備調査を行ったうえで必ず見積もりを実施します。対象 Issue の作業範囲が複数の専門領域（ドキュメント、デザイン、フロントエンド、バックエンドなど）にまたがり、それぞれに相当な複雑さが伴う場合は、専門領域ごとに Issue を分割することを検討してください（[分割例](https://gitlab.com/gitlab-org/gitlab/-/issues/9288)を参照）。

EM が次期リリース向けの[計画 Issue](https://gitlab.com/groups/gitlab-org/software-supply-chain-security/authentication/-/issues/?sort=popularity&state=opened&label_name%5B%5D=Planning%20Issue&first_page_size=20)を作成した後、クアッドが検討対象の Issue を優先度順にリストアップします。続いて EM が、見積もりが必要な Issue のチェックリストを記載した「分解（breakdown）」用 Issue を作成します（[例](https://gitlab.com/gitlab-org/software-supply-chain-security/authentication/discussion/-/issues/45)）。グループの全エンジニアがこの Issue にアサインされ、ウェイト付けや Issue の分割作業に参加します。

開発作業を見積もる際は、以下の基準で Issue に適切なウェイトを設定してください。

| ウェイト | 説明（エンジニアリング基準） |
| ------ | ------ |
| 1 | 考えられる限り最も単純な変更。副作用がないと確信できるもの。 |
| 2 | 最小限のコード変更で済む単純な変更であり、要件をすべて理解できているもの。 |
| 3 | 変更内容は単純だが、コードの影響範囲が広いもの（多数のファイルやテストに影響するなど）。要件は明確である。 |
| 5 | コードベースの複数領域に影響するやや複雑な変更であり、リファクタリングを伴う可能性もあるもの。要件は理解できているものの、進めるなかでいくつか不明点が出てきそうだと感じる状態。より小さな単位に分割できないか積極的に検討することが望ましい。 |
| 8 | コードベースの広範囲に及ぶ、または要件確定のために他チーム・他メンバーからの多くのインプットを要する複雑な変更。`~"workflow::ready for development"` にする前に追加の調査やディスカバリーが必要になることが多く、複数の小さな Issue に分割した方が進めやすいケースが大半である。 |

8 を超えるウェイトは設定しません。それより大きい Issue は分割するか、スコープを縮小します。

ウェイトが 5 以下の場合、見積もりを行ったエンジニアはあわせて `~"workflow::ready for development"` ラベルも付与します。

ウェイトが 5 を超える場合（またはウェイト 5 でも複数の Issue に分割できそうな場合）、エンジニアは分割案を提示します。分割方法が明確であれば、自ら率先して Issue を分割し、子 Issue に見積もりを設定したうえで親 Issue にコメントを残してください。複数の Issue に分かれる場合は、エピックの作成も検討します。

見積もりを終えたら、別のチームメンバーにウェイトのレビューを依頼することが望ましいです。これにより、Issue の重要な観点の見落としを防ぎやすくなります。最初に見積もったエンジニアが確信を持てる場合（対象領域に深い専門知識がある場合や、内容が自明な場合など）は、このレビュー手順を省略して構いません。

##### 見積もりの目的 {#purpose-of-estimation}

見積もりを行う目的は、以下の点を確認することにあります。

- Issue のゴールを明確に理解していること
- すべての実装詳細までは踏み込まなくとも、解決策の方向性を把握できていること
- ブロッカーの有無を評価できていること

見積もりの段階で実装の細部まで精査したり、すべてのブロッカーを漏れなく洗い出したり、提案されている解決策が最適であると証明したりすることまでは求めていません。それらはすべて開発を進めるなかで行うことです。開発の過程で Issue の形を練り直したり、解決策を変更したり、場合によっては先送りしたりすることもありますが、そうした柔軟な軌道修正を私たちは誇りにしています。

#### 見積もり時の考慮事項 {#considerations-for-estimation}

上記を踏まえ、見積もり時には以下のような観点を考慮します。

- より小さなタスクへ分割する必要があるか（その調査・分割のためのスパイク Issue の追加を含む）。
- ユニットテスト、機能テスト、QA テストへの影響。一見小さなコード修正でも、多数のテスト修正が必要になることがある。
- フロントエンドとバックエンドの間に、事前合意が必要な隠れた相互依存関係がないか。
- ブラウザ、Redis、データベースなどにおけるデータ永続化の要件があるか。
- その機能やバグ修正をどのようにデプロイするか。またロールアウト管理に複雑さが伴わないか。
- セキュリティチームなど、他チームとの横断的な連携が必要か。

#### リリース期間中の進め方 {#during-a-release}

エンジニアは、[現在のリリースボード](https://gitlab.com/gitlab-org/gitlab/-/boards/4406395?label_name[]=group%3A%3Aauthentication&label_name[]=Deliverable&milestone_title=Started)および `~Deliverable` ラベルに基づいて担当する Issue を自分にアサインします。Issue には以下のワークフローラベルのサイクルを使用します。

1. `~"workflow::ready for development"` - 着手準備が整っているが、まだ作業を開始していない状態
1. `~"workflow::in dev"` - Issue に着手しており、調査中・開発進行中・ドラフト MR 作成済みのいずれかの状態
1. `~"workflow::in review"` - マージリクエストを提出し、レビューを依頼している状態
1. `~"workflow::verification"` - 変更がマージされ、動作確認・検証が必要な状態
1. `~"workflow::complete"` - 検証担当者による確認が完了した状態（検証者が Issue をクローズし、このラベルを付与します）
1. `~"workflow::awaiting security release"` - （セキュリティ MR のみ）作業は完了しており、[バックポート](https://gitlab.com/gitlab-org/release/docs/-/blob/master/general/security/engineers.md#backports)待ちの状態

見積もりとウェイト付けが完了していない Issue の開発には着手しないでください。

`~"workflow::verification"` または `~"workflow::awaiting security release"` ラベルが付いた Issue は、開発作業自体は完了しているため、リリース計画上はクローズ済み Issue と同等に扱います。

1 週間以上にわたる作業項目や優先度の高い成果物（重要な infradev Issue やバグなど）については、担当者が該当 Issue 内でタスクの進捗に関する簡潔な週次アップデートを共有します。直近で完了したことと次のステップを 2 〜 3 行でまとめる形で構いません。これはカウンターパートと進捗を透明性高く共有するためだけでなく、ドメイン知識を共有し、着手後に判明した実装上の課題に対して早めに軌道修正できるようにするためでもあります。

##### ラベルとその使い方 {#labels-and-how-we-use-them}

Issue やマージリクエストに付与できる[ラベルは多数用意されています](https://docs.gitlab.com/ee/development/labels/index.html)。前述のワークフローラベルに加え、Issue およびマージリクエストには最低限、以下の基本ラベルを付与します。

- 種別（`type::feature`、`type::bug`、または `type::maintenance`）
- 対象領域を所管するステージ（`devops::security platform`）
- 対象領域を所有するグループ（`group::authentication`）
- 専門領域（`frontend`、`backend`、`database`、`documentation`）
- アプリケーションセキュリティに関連する場合は `security`、[破壊的変更](https://docs.gitlab.com/ee/update/terminology.html#breaking-change)に該当する場合は `breaking change`

#### 未スケジュールの Issue への取り組み {#working-on-unscheduled-issues}

前述のキャパシティ計画（EM）と見積もり（IC）のプロセスを組み合わせることで、エンジニアには `~"Stuff that should just work"` や関心のあるトピックに取り組む余力が確保されるはずです。未スケジュールの Issue を正式に優先対応すべきだと考える場合は、計画 Issue で提起するか、マネージャーに相談して割り当てキャパシティをさらに調整してもらってください。

### リリースに向けた優先順位付け {#how-we-prioritize-for-a-release}

[方向性のページ](https://about.gitlab.com/direction/software_supply_chain_security/authentication/#priorities)に掲げた優先順位に基づき、[機能横断 Issue ボード](https://gitlab.com/groups/gitlab-org/-/boards/4453752?label_name[]=group%3A%3Aauthentication)を使って計画を立てます。機能、バグ、メンテナンスの比率は固定していません。リリースする製品の品質、セキュリティ、信頼性にはチーム自身が責任を持つため、セキュリティ脆弱性への対応や信頼性・品質の改善を最優先とし、必要に応じて品質基準を下げるのではなくスコープを調整します。

### ロードマップ計画と T シャツサイジング {#roadmap-planning-and-t-shirt-sizing}

会計年度の初めに、Product と Engineering のカウンターパートが連携して注力領域をすり合わせます。これにより、各マイルストーンに先立って `priorities.yml` に追加する Issue を準備し、年間計画が過大なコミットになっていないかを見極め、その年度のデリバリー目標を透明性高く共有できます。この取り組みの一環として、計画策定を支援するためにエンジニアリング側で大まかな T シャツサイジングも実施します。なお、このサイジングはマイルストーン見積もりと同様、想定される複雑さに基づいた概算見積もりであり、実際の所要期間を示すものではありません。使用しているスケールの例は以下のとおりです。

マイルストーンあたりの平均消化ストーリーポイント: 48w（バグ、機能、メンテナンス、およびセキュリティ脆弱性対応のすべてを含む）。

T シャツサイジングのスケール:

- Small → < 5w
- Medium → < 8w
- Large → < 16 w
- X-large → 32 w

その後、ロードマップ項目に `Small` や `Medium` などのラベルと優先度を付与し、優先度の高い作業が確実にスケジュールされ、適切なリソースが配分されるようにします。

#### 月次の機能横断ダッシュボードレビュー {#monthly-cross-functional-dashboard-review}

毎月、すべてのカウンターパートにアサインする月次レビュー用 Issue を作成しています。この Issue は Engineering Manager が手動で作成する必要がありますが、[Authentication discussion リポジトリ](https://gitlab.com/gitlab-org/software-supply-chain-security/authentication/discussion)にテンプレートが用意されています。

このプロセスの詳細は[ハンドブックの該当ページ](/handbook/product/product-processes/)を参照してください。

---

上記の方針で計画策定に努めていますが、優先度の高いセキュリティ対応、infradev、エスカレーション Issue が突発的に発生し、計画に影響が及ぶリスクは常に存在します。

### ミーティング {#meetings}

基本的には非同期コミュニケーションを優先していますが、同期ミーティングが必要になる場面もあります。その際は[コミュニケーションガイドライン](/handbook/communication/#video-calls)に従います。Authentication グループの主な定例ミーティングは以下のとおりです。

| 頻度 | ミーティング      | DRI    | 参加者 | トピック                                                              |
| ----- | ----- | ----- | ----- | ----- |
| 週次    | [グループレベルミーティング](https://docs.google.com/document/d/1xbwj81Rv2RfomqoQxbMGTxWsxoYczYfIbh_q74meot8/edit)（社内限定）       | Product Manager | PM/EM/UX、任意でエンジニア | 現在および今後のロードマップに関する議論、注目すべきエピック／Issue の共有、優先イニシアチブの進捗状況の確認 |

単発のトピック別ミーティングを開催する際も、可能な限り通話を録画して共有する（または[公開ドキュメント](https://docs.google.com/document/d/1xbwj81Rv2RfomqoQxbMGTxWsxoYczYfIbh_q74meot8/edit)に議事メモを残す）ようにしてください。

アジェンダドキュメントと録画データは、信頼できる唯一の情報源（SSoT）として[共有 Google ドライブ](https://drive.google.com/drive/u/0/folders/0ALpc3GhrDkKwUk9PVA)（社内限定）に保管できます。

すべてのミーティングおよび 1on1 には、事前にアジェンダを用意しておく必要があります。アジェンダがない場合、出席する義務はありません。開始時刻までにアジェンダが記入されていない場合は、ミーティングをキャンセルすべきか確認してください。

### グループメンバー {#group-members}

[Authentication グループ](https://gitlab.com/groups/gitlab-org/software-supply-chain-security/authentication/)に所属するメンバーには、GitLab 上で `@gitlab-org/software-supply-chain-security/authentication` を使って `@` メンションできます。

当グループの常任メンバーは以下のとおりです。

{{< engineering/stable-counterparts role="SSCS:Authentication" >}}

### ダッシュボード {#dashboards}

- [エラーバジェット](https://dashboards.gitlab.net/d/stage-groups-detail-authentication/749586f0-be5b-5af4-88ce-3e3bac20b45e?orgId=1&from=now-2d&to=now)

### リンクとリソース {#links}

<!-- include omitted: includes/engineering/software_supply_chain_security-shared-links.md (no localized version under content/ja/) -->

- [マイルストーンレトロスペクティブ](https://gitlab.com/gl-retrospectives/sscs/authentication/-/issues/53)
- Slack チャンネル
  - SSCS:Authentication [#g_sscs_authentication](https://gitlab.slack.com/archives/CLM1D8QR0)
  - デイリースタンドアップ [#g_sscs_authentication_daily](https://gitlab.slack.com/archives/C01311Z0LDD)
- Issue ボード
  - [マイルストーンボード](https://gitlab.com/gitlab-org/gitlab/-/boards/4374016?not%5Blabel_name%5D%5B%5D=Quality&label_name%5B%5D=group%3A%3Aauthentication&label_name%5B%5D=Deliverable&milestone_title=17.4)
  - [タスク割り当てボード](https://gitlab.com/groups/gitlab-org/-/boards/4490634?label_name[]=Deliverable&label_name[]=group%3A%3Aauthentication&milestone_title=17.4)
