---
title: "Authentication グループ"
upstream_path: /handbook/engineering/development/sec/software-supply-chain-security/authentication/
upstream_sha: 877082e5cd4baeabe3d6e802b3b4b1efdb6573f1
translated_at: "2026-05-23T00:00:00Z"
translator: claude
stale: false
lastmod: "2026-05-22T14:47:44+02:00"
---

### SSCS:Authentication{#welcome}

#### ミッション

GitLab のシステム管理者が、セキュリティと利便性の理想的なバランスを実現するために必要なツールキットを提供し、その運用を支えることが私たちのミッションです。認証（Authentication）は、新規顧客が新しい GitLab インスタンスをセットアップする際に最初に触れる領域であり、まさに第一印象を決める部分です。最初のログインの瞬間から、ユーザーのオンボーディング、そしてインスタンスの基本的なセキュリティルールを安全・柔軟・スケーラブルに管理する場面まで、あらゆる体験を可能な限りシームレスにすることを目指しています。

#### FY26 の最優先事項

優先事項の詳細な一覧は[方向性（Direction）ページ](https://about.gitlab.com/direction/software_supply_chain_security/authentication/#priorities)に掲載されていますが、大枠では以下の項目に注力します。

1. Auth の再設計
2. Cells への対応準備
3. サービスアカウントの UI とデフォルトのマシン ID 化
4. パスワードレス認証
5. 不安定な（flaky）テスト、古いフィーチャーフラグ（FF）、S3 バグ、およびサポート / CSM からの問い合わせに対する手動対応の削減。

#### 顧客に向けて推進している成果

上記のロードマップ項目を通じて、顧客に以下の成果を届けることを目指しています。

- Cells の取り組みを支援することで、GitLab.com における信頼性の向上と障害影響範囲の局所化を実現します。
- サービスアカウントを拡充することで、自動化ユースケースにおける認証情報の設定に伴う人手の介在を減らし、GitLab 利用時のセキュリティ態勢と運用効率を高めます。同時に、新しいサービスアカウント UI によって高権限アカウントの設定・管理・失効を容易にし、透明性と監査性を向上させます。さらにトークン管理の強化と組み合わせることで、顧客がアクセストークン関連のリスクを確実に管理・統制・軽減できるようにします。
- Enterprise ユーザー向けの管理コントロールを拡充して組織の運用負荷を軽減し、セキュリティポリシー管理を改善します。また、Credential Inventory の SaaS 展開により、すべての管理者が利用中の認証情報をより高い可視性と制御性のもとで管理できるようにします。
- SCIM グループ同期のサポートを拡張して顧客のユーザープロビジョニング設定を改善・一本化し、ユーザープロビジョニングとアクセス管理のために SAML と SCIM の両方を併用しなくても済むようにすることを目指します。

#### OKR 一覧

当チームの OKR は以下の領域に焦点を当てています。

- [サポートおよびヘルプリクエスト体験の改善](https://gitlab.com/gitlab-com/gitlab-OKRs/-/work_items/5858)
- [不安定な（flaky）テストや低速なテストの削減](https://gitlab.com/gitlab-com/gitlab-OKRs/-/work_items/5853)
- [Authentication チームメンバーのキャリア成長](https://gitlab.com/gitlab-com/gitlab-OKRs/-/work_items/5643)
- [Cells への対応と調査スパイクで得た知見の共有](https://gitlab.com/gitlab-com/gitlab-OKRs/-/work_items/6280)
- [GCP インテグレーション関連のロードマップ完了](https://gitlab.com/gitlab-com/gitlab-OKRs/-/work_items/6186)

#### チームが追跡している指標

ロードマップを着実に進めながら技術的負債を適切に管理し、セキュリティ脆弱性やバグに期限内に対処できるよう、チームでは以下の指標を追跡しています。

- エンジニアリング生産性の指標
  - 変更がイテレーションを重ねて継続的にデリバリーされていることを確認するための、チーム全体の MR レート。
  - S1、S2、S3 バグの件数とバーンダウン率（3 つすべてで減少傾向を維持できているかの確認）。現在、未解決の S1 はなく、S2 もごく少数にとどまっています。
  - 脆弱性の対応期限（特に SLO 超過のリスクがあるもの）。
  - Authentication API、ワーカー、Web ワークフローのエラー率。
  - Infradev Issue の SLO。
  - グループ内のメンテナー就任状況。
  - バス係数（bus factor）を追跡するための、各ドメイン知識領域とそのカバレッジ。
  - グループが管理するフィーチャーフラグ。
  - グループが担当する不安定な（flaky）テスト。

- プロダクトの指標
  - SAML、ID プロバイダー（IdP）、グループ同期などの認証連携機能の利用率
  - クレーム（管理下に登録）された Enterprise ユーザー数

#### 当グループの特徴

Authentication グループは GitLab プロダクトの中核を担っています！多くのグループがリポジトリ画面やマージリクエスト画面といった単一の領域に集中しているのに対し、当グループは非常に多くの領域にまたがる広範な影響範囲を持っています。そのため、他のグループ以上に日頃から強く意識している重要なトピックがいくつかあります。

##### セキュリティ脆弱性の Issue

権限や認証メカニズムのバイパスは、その性質上、常にセキュリティ攻撃の主要な標的となります。そのため、新しいセキュリティ脆弱性の Issue を常に注視し、[対応期限](/handbook/security/engaging-with-security/#due-date-on-security-issues)に基づいて可能な限り速やかにスケジュールへ組み込みます。セキュリティ Issue の計画には、[（フィルタリング済みの）マイルストーン計画 Issue ボード](https://gitlab.com/gitlab-org/gitlab/-/boards/4260654?label_name%5B%5D=sec%3A%3Asscs&label_name%5B%5D=group%3A%3Aauthentication&label_name%5B%5D=bug%3A%3Avulnerability)を使用しています。また、チームメンバー全員が[セキュリティ開発者ワークフロー](https://gitlab.com/gitlab-org/release/docs/-/blob/master/general/security/engineer.md#security-releases-critical-non-critical-as-a-developer)に従ってセキュリティ Issue を解決できることが求められます。

##### コードレビュー

当グループはアプリケーションの[広範囲に影響が及ぶ](/handbook/engineering/development/#reducing-the-impact-of-far-reaching-work)コンポーネントを扱っているため、本番インシデントのリスクを抑える目的で以下の追加ステップを設けています。

1. チーム全体でドメイン知識を蓄積するため、当チームのマージリクエストの一次レビューは別の Auth チームメンバーに割り当てます。このレビューは[レビュアー](https://docs.gitlab.com/ee/development/code_review.html#the-responsibility-of-the-reviewer)の立場で実施します。Auth メンバーによる承認は、そのレビュアーの職種に対応する承認としてカウントされます（例: Auth メンバーによるバックエンドレビューは、通常のバックエンドレビューとして扱われます）。承認後、Auth レビュアーは適切な[メンテナーカテゴリー](https://docs.gitlab.com/ee/development/code_review.html#approval-guidelines)のメンテナーへレビューを依頼します。
1. Auth のマージリクエストには、マージ前に回答必須のコメント「Should this be behind a feature flag?（フィーチャーフラグの配下に置くべきか？）」が自動挿入されます。これはエンジニアにフィーチャーフラグの活用を意識してもらうと同時に、フィーチャーフラグを使わない場合はその根拠を明確に言語化してもらうための仕組みです。
1. Auth 関連のマージリクエストには [Auth Engineer](https://gitlab.com/groups/gitlab-org/software-supply-chain-security/authentication/approvers/-/group_members?with_inherited_permissions=exclude) によるレビューが必須です。これは GitLab の [CODEOWNERS](https://docs.gitlab.com/ee/user/project/codeowners/) 機能によって強制されています。

##### トークン関連機能および破壊的なデータ更新のロールアウトと検証

トークン（PAT、PrAT、GrAT）やそれに紐付くボットアカウント・メンバーシップは極めて重要度が高いため、ロールアウトは慎重な手順に沿って進める必要があります。データベース内の大規模なデータセットを更新する機能変更についても同様です。機能完了の要件として、DRI のエンジニアはロールアウト計画を作成し、該当ドメインに詳しい他のエンジニア少なくとも 2 名からピアレビューを受ける必要があります。

ロールアウト計画では、変更のリスクを低減するために以下の仕組みを任意に組み合わせて活用できます。

1. 特定のグループやアクターに限定して機能をテストできるフィーチャーフラグを活用する。それが難しい場合は、少数のユーザーバッチに対してワーカーを実行し、問題ないことを確認してから対象を拡大する方法を検討する。
1. データベースの変更では、変更前後の想定レコード更新件数、最終更新日時、関連レコードを精査し、実装設計で見落としているリレーションがないかを確認する。
1. staging や staging-ref などの下位環境で変更を有効化し、想定どおりに動作することを検証する。その際、可能な限り GitLab.com に近いデータ構造を下位環境上に再現する。
1. Quality チームや Delivery チームなど、本番システム上に存在する社内グループで先行適用する。これにより、実ユーザーへ公開する前に悪影響を抑えつつ本番環境レベルでのユーザーテストを行える。
1. 万一想定外の変更が発生した際に追跡できるよう、操作の証跡を残す監査イベントやログデータを追加する。

メンテナーレビューやテストカバレッジは機能完了の基本要件ですが、ロールアウト計画で最も重視すべきなのは「想定外の事態（unknown-unknowns）への備え」、すなわち実装時の想定どおりに機能が動作しなかった場合に検知・防止・被害軽減を行うための仕組みです。

最後に、認証まわりの変更は GitLab へのアクセスや利用に直接影響するため、ほぼすべてのケースにおいて、マイルストーンの期日に間に合わせようと急ぐよりも時間をかけて慎重にロールアウトする方が適切です。顧客第一のバリューに基づき、利用可能なあらゆるツールを活用して段階的にテストとロールアウトを進めてください。判断に迷った場合は、[優先順位付けフレームワーク](/handbook/product/product-processes/#prioritization-framework)に立ち返り、セキュリティとデータ損失の防止を最優先に判断してください。

### 働き方

- [GitLab バリュー](/handbook/values/)に沿って行動します。
- 透明性の確保: ほぼすべての情報を公開し、ミーティングも可能な限り録画またはライブ配信します。
- 各自が取り組みたい課題に挑戦する機会があります。
- サイロを作らず、誰もがコントリビュートできます。
  - 方向性の策定や Issue の定義に、最初期からエンジニアリングとデザインが関われるようプロダクト側が機会をつくることを目指しています。
- グループのスタンドアップチャンネルで、任意参加の非同期デイリースタンドアップを実施しています:
  - SSCS:Authentication [#g_sscs_authentication_daily](https://gitlab.slack.com/archives/C01311Z0LDD)

#### カウンターパートとの連携

ステーブルカウンターパートとは、必要に応じて積極的に緊密な連携をとることが推奨されます。リリースのキックオフ前や、コードレビュー・Issue 検討時に懸念が生じた際には、Quality Engineering および Application Security のカウンターパートに随時加わってもらいます。

Quality Engineering は Quad Planning プロセスを通じて当チームのワークフローに参加しており、リリース計画時のバグの優先順位付けを担当します。また、誰でもコントリビュート可能ではありますが、新規の[エンドツーエンドテスト](https://docs.gitlab.com/ee/development/testing_guide/end_to_end/)追加における DRI も務めています。カウンターパートに相談すべき場面の例は以下のとおりです。

- [MR によって既存のエンドツーエンドテストが不安定（flaky）にならないか Quality の意見を求めたいとき](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/92333#note_1033648348)
- [テストを修正する最適な方法の判断に迷い、助言がほしいとき](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/93467#note_1042495993)
- [適切なテストを行うためのローカル環境構築についてガイダンスがほしいとき](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/56923#note_541368575)

Application Security はセキュリティ Issue のワークフローに関与するほか、通常の機能開発・バグ修正・メンテナンスの Issue であっても、事前に把握しておくべき懸念や潜在的リスクがある場合はスケジュール確定前に参加してもらうことが望ましいです。カウンターパートに相談する場面の例は以下のとおりです。

- [Issue や情報を機密（confidential）扱いにすべきか確認したいとき](https://gitlab.com/gitlab-org/gitlab/-/issues/460714#note_2026742446)
- [ある事象が脆弱性に該当するかどうかを確認したいとき](https://gitlab.com/gitlab-org/gitlab/-/issues/364526#note_1041178738)
- [機能提案にセキュリティ上の影響がないかを一緒に検討したいとき](https://gitlab.com/gitlab-org/gitlab/-/issues/227841#note_1025940760)

#### サポート優先リクエスト

顧客とエンジニアリングチームをつなぐ主要な窓口である Support チームは、顧客の手間や不満を減らし、Support チームによる手動対応の必要性を減らすためのプロダクト改善・プロセス改善に関して多くの知見を持っています。こうした機能要望や改善リクエストには `Support Priority` ラベルが付与され、マイルストーン計画時に各マイルストーンのグループ計画 Issue 内で Support チームのカウンターパートから提起されます。また、少なくとも年 1 回の年間ロードマップ策定時には、顧客およびサポート業務への影響度と照らし合わせて評価を行い、各マイルストーンの利用可能なキャパシティに応じてグループ内で優先順位を決定します。

#### 最新情報のキャッチアップ

- チェックしておきたい主な Slack チャンネルは、`#engineering-fyi`、`#team-member-updates`、`#g_sscs_authentication`、`#sec_section`、`#ceo`、`#cto` です。
- 全社やチームの最新情報の共有、重要なリンクの案内、チームの稼働状況の共有を目的として、週次 Issue を作成しています。この Issue の作成は Engineering Manager が担当し、[SSCS/Auth リポジトリ](https://gitlab.com/gitlab-org/software-supply-chain-security/authentication/discussion)にある Issue テンプレートを使用できます。過去の週次アップデートはすべて、同プロジェクトの Issue 一覧を[週次アップデートラベルでフィルタリング](https://gitlab.com/gitlab-org/software-supply-chain-security/authentication/discussion/-/issues/?sort=updated_desc&state=closed&label_name%5B%5D=weekly%20update&first_page_size=20)すると確認できます。

#### 休暇・不在時の計画

GitLab の PTO ポリシー https://handbook.gitlab.com/handbook/people-group/time-off-and-absence/time-off-types/ に従い、年間を通じて有給休暇（PTO）や休息を積極的に取得することが奨励されています。長期休暇の取得にあたって引き継ぎ用（カバレッジ）Issue を作成する際は、別のチームメンバーが作業を引き継ぐためのキャパシティを確保できるよう早めに（1 マイルストーン以上前に）EM と相談して引き継ぎ内容を固めるか、あるいは進行中の MR を安全に一時停止して復帰後に再開する形にできないかを検討してください。

理想としては、PTO の取得によってコミット済みのスケジュールが変わらないよう、あらかじめメンバーの不在を見込んで作業を計画します。これにより、複数の DRI がいて容易に引き継げるタスクでない限り、不在中は単純に作業を一時停止し、復帰後に元の DRI が再開できます。

#### MR のレビュー依頼

CODEOWNERS ファイルには、認証関連の挙動に影響を及ぼす可能性がある共通コード領域が登録されており、開発中に `group::authentication` へレビューを依頼する仕組みとして使われています。グループ内外を問わず認証機能に直接関わる変更のレビュー依頼であれば、その機能ドメインを所有するチームとして `backend` や `frontend` を含め総合的にレビューを行います。

一方、チーム外で行われている認証以外の開発が主目的でありながら、認証関連機能と一部領域が重なっているためにレビューが依頼されるケースも頻繁にあります。そのような場合は、認証固有のファイルに対する変更部分のみをレビューし、担当者へメンション付きのコメントで「認証固有の部分のみレビューしたため、`backend` または `frontend` のメンテナーレビューは別途依頼してほしい」旨を伝えます。`database` レビュアー宛てのレビューでも同様の運用が行われています。

- 認証機能の開発では、複数の DRI を立てることがよくあります。これはピア同士で迅速にレビューを回すための意図的な体制ですので、積極的にピアにレビューを依頼してください。
- 同様に、認証機能の開発では、レビュアーの空き状況を確認したうえで Authentication チーム内のメンバーに直接レビューを依頼できます。ドメイン知識があるため、より短い SLA でレビューを完了できるはずです。レビュアー側も、環境構築や背景把握に時間がかかりやすい認証以外の変更より、こうしたチーム内の認証関連レビューを優先するよう求められます。
- もちろん従来どおり、特に急ぎではない変更については Reviewer Roulette も活用できます。Authentication チームの全員があらゆるドメインに精通しているわけではないため、必要に応じて別の Authentication チームメンバーや Reviewer Roulette へ依頼を振り替えることもあります。レビューを依頼するドメインエキスパートを探す際は、DRI Issue を確認するか、チームの Slack で質問するか、EM に相談してください。

レビュアー側の優先順位は以下のとおりです。

| レビュー種別 | 優先順位 | 初回レビューの SLA |
| ------ | ------ | ------ |
| ~group::authentication 内のレビュー | 1 | 24 時間 |
| ドメインエキスパートとして他チームから依頼されたレビュー | 2 | 48 時間 |
| その他の BE レビュー | 3 | 48 時間 |

#### 計画

[Product Development Timeline](/handbook/engineering/workflow/#product-development-timeline) に沿って月次サイクルで計画を立てます。標準的な計画サイクルは以下のとおりです。

- 毎月はじめに、Product が次期リリース向けの[計画 Issue](https://gitlab.com/gitlab-org/software-supply-chain-security/authentication/discussion/-/issues/?sort=created_date&state=opened&label_name%5B%5D=group%3A%3Aauthentication&label_name%5B%5D=Planning%20Issue&first_page_size=20) を作成します。
  - この Issue には、そのリリースの全体テーマと、クアッド（PM・EM・UX・Quality）が優先順位付きの機能・バグ・メンテナンス一覧を記入するためのプレースホルダーを含めます。
  - 見積もりがまだ付いていない Issue は、月末に一度にウェイト付けしなくて済むよう、月間を通じてエンジニアリング側で随時調査します。マイルストーンの優先機能リストが固まったら、まだウェイトが付いていないリスト内の Issue にエンジニアリング側でウェイトを設定します。
- 毎月 12 日までに Issue の見積もりを行います。あわせて、バグ、メンテナンスタスク、新機能を含め、次期マイルストーンで対応すべきだとチームが考える重要 Issue を洗い出します。これにより、今後のマイルストーンで優先すべき重要 Issue のリストを全員の合意のもとで整備できます。
- 12 日目までに、次期リリース向けに提案されたすべての計画対象 Issue についてエンジニアリング側で見積もりを完了し、`~"workflow::ready for development"` に移動します。
  - 次期リリースへ持ち越し（スリップ）になる可能性がある Issue があれば EM が追加し、持ち越しが確実な Issue は前もって次期リリースへ自動的に再スケジュールします。
  - 見積もり完了後、Product は見積もり結果に基づいて提案スコープを必要に応じて調整します。この段階で、チームがデリバリーをコミットする Issue には Engineering Manager が `~Deliverable` ラベルを付与します。`~"bug::vulnerability"` をはじめ、確実に完了させるために最優先で着手すべき重要項目は、[こちら](https://gitlab.com/gitlab-org/gitlab/-/boards/4374016)のようなワークフローボードの `~Pick-first` 列で確認できます。

特定のマイルストーンが設定されていても、`~Deliverable` ラベルが付いていない項目もあります。それらはそのマイルストーンでの完了をコミットしていない項目であり、バックログへ戻すか将来のリリース向けに再検討します。この調整は Product Manager が主導します。

#### 見積もりプロセス

Issue の開発に着手する前に、予備調査を行って見積もりを実施します。対象 Issue の作業範囲が複数の職種（docs、design、frontend、backend など）にまたがり、それぞれで相応の複雑さを伴う場合は、職種ごとに個別の Issue へ分割することを検討してください（[例](https://gitlab.com/gitlab-org/gitlab/-/issues/9288)を参照）。

PM が次期リリース向けの[計画 Issue](https://gitlab.com/groups/gitlab-org/software-supply-chain-security/authentication/-/issues/?sort=popularity&state=opened&label_name%5B%5D=Planning%20Issue&first_page_size=20) を作成すると、クアッドが検討対象の優先 Issue リストを取りまとめます。続いて EM が、見積もりが必要な Issue のチェックリストを記載した「breakdown」Issue を作成します（[例](https://gitlab.com/gitlab-org/software-supply-chain-security/authentication/discussion/-/issues/45)）。グループの全エンジニアがこの Issue にアサインされ、リスト内の Issue のウェイト付けや分割に参加します。

開発作業を見積もる際は、以下の基準で Issue に適切なウェイトを設定してください。

| ウェイト | 説明（エンジニアリング） |
| ------ | ------ |
| 1 | 最も単純な変更。副作用がないと確信できるもの。 |
| 2 | 単純な変更（コード変更が最小限）で、要件をすべて把握できているもの。 |
| 3 | 変更内容は単純だが、コードの影響範囲が広いもの（例: 多数のファイルやテストに影響が及ぶ）。要件は明確。 |
| 5 | コードベースの複数領域に影響するやや複雑な変更で、リファクタリングを伴う場合もある。要件は理解できているものの、進める途中で考慮漏れが見つかりそうな感覚があるもの。より小さな単位に分割できないか積極的に検討する。 |
| 8 | コードベースの広範囲に及ぶ、または要件を固めるために多くの関係者からのインプットを要する複雑な変更。`~"workflow::ready for development"` にする前に追加調査や仕様検討が必要になることが多く、より小さな複数の Issue に分割した方が進めやすい。 |

8 を超える見積もりは設定しません。それより大きい Issue は分割するか、スコープを縮小します。

ウェイトが 5 以下の場合、見積もりを設定したエンジニアがそのまま `~"workflow::ready for development"` ラベルも付与します。

ウェイトが 5 を超える場合（または 5 でも複数の Issue に分割できそうな場合）、エンジニアは分割案を提案します。分割方法が明確であれば、エンジニア自身が主体的に Issue を分割し、子 Issue に見積もりを設定したうえで親 Issue にコメントを残します。複数の Issue に分かれる場合は、エピック化も検討してください。

見積もりを終えたら、別のチームメンバーにウェイトのレビューを依頼することが推奨されます。これにより Issue の重要な観点をより見落としにくくなります。ただし、見積もったエンジニアが十分な確信を持てる場合（対象領域に深い専門知識がある場合や、ごく単純な Issue の場合など）は、このステップを省略できます。

##### 見積もりの目的

見積もりを行う目的は、以下の点を確認することにあります。

- Issue のゴールを明確に理解していること
- 実装の細部までは詰めていなくても、解決策の方向性が見えていること
- ブロッカーの有無を評価できていること

見積もりの段階で実装の細部まで精査したり、あらゆるブロッカーを洗い出したり、提案されている解決策が絶対に正しいと証明したりすることまでは求めていません。それらはすべて開発の中で行うことです。開発を進めるなかで Issue の形を組み替えたり、解決策を変更したり、時には先送りしたりすることもありますが、私たちはそうした柔軟な軌道修正を誇りをもって行っています。

#### 見積もり時の考慮事項

上記を踏まえ、見積もり時には以下のような観点を考慮します。

- さらに小さなタスクへ分割する必要があるか？（調査・分割のためのスパイク追加を含む）
- ユニットテスト、フィーチャーテスト、QA テストへの影響。一見小さなコード修正でも、多数のテスト修正が必要になる場合がある。
- フロントエンドとバックエンドの間に、事前合意が必要な隠れた相互依存関係がないか？
- ブラウザ、Redis、データベースなどでのデータ永続化の要件があるか？
- どのようにデプロイするか、またロールアウト管理に複雑な手順が必要にならないか？
- セキュリティチームなど、他チームとの連携が必要か？

#### リリース期間中の進め方

エンジニアは、[現在のリリース](https://gitlab.com/gitlab-org/gitlab/-/boards/4406395?label_name[]=group%3A%3Aauthentication&label_name[]=Deliverable&milestone_title=Started)および ~Deliverable ラベルに基づいて担当 Issue を自分にアサインします。Issue には以下のワークフローラベルのサイクルを使用します。

1. `~"workflow::ready for development"` - 着手準備が整っているが、まだ作業を開始していない状態
1. `~"workflow::in dev"` - Issue に着手し、調査中・開発開始済み・ドラフト MR 作成済みのいずれかの状態
1. `~"workflow::in review"` - マージリクエストを提出し、レビューを依頼した状態
1. `~"workflow::verification"` - 変更がマージされ、動作確認（検証）待ちの状態
1. `~"workflow::complete"` - 検証担当者による確認が完了した状態（検証者が Issue をクローズし、このラベルを付与する）
1. `~"workflow::awaiting security release"` - （セキュリティ MR のみ）作業は完了し、[バックポート](https://gitlab.com/gitlab-org/release/docs/-/blob/master/general/security/engineers.md#backports)待ちの状態

見積もりとウェイト設定が完了していない Issue の開発には着手しないでください。

`~"workflow::verification"` または `~"workflow::awaiting security release"` ラベルが付いた Issue は、開発作業自体が完了しているため、リリース計画上はクローズ済み Issue と同等に扱います。

1 週間以上にわたる作業項目や優先度の高い成果物（重要な infradev Issue やバグなど）については、担当者が週次で Issue 内のタスク進捗を簡潔に共有します。直近で完了したことと次のステップを 2 〜 3 行でまとめる程度で構いません。これはカウンターパートに対して透明性をもって進捗を共有するとともに、ドメイン知識を共有し、着手後に判明した実装上の課題を早期に軌道修正するためです。

##### ラベルとその運用

Issue やマージリクエストに付与できる[ラベルは多数](https://docs.gitlab.com/ee/development/labels/index.html)あります。前述のワークフローラベルに加え、Issue およびマージリクエストには最低限以下の基本ラベルを付与します。

- 種別（`type::feature`、`type::bug`、`type::maintenance`）
- 対象領域を所有するステージ（`devops::software supply chain security`）
- 対象領域を所有するグループ（`group::authentication`）
- 専門領域（`frontend`、`backend`、`database`、`documentation`）
- Application Security に関連する場合は `security`、[破壊的変更](https://docs.gitlab.com/ee/update/terminology.html#breaking-change)に該当する場合は `breaking change`

#### スケジュール外の Issue への取り組み

前述のキャパシティ計画（EM）と見積もり（IC）のプロセスを組み合わせることで、エンジニアには ~"Stuff that should just work" や各自が関心を持つトピックに取り組む余力が残るはずです。もしスケジュール外の Issue を正式に優先対応すべきだと判断した場合は、計画 Issue で提起するか、マネージャーに相談して自身の割り当てキャパシティを調整してもらってください。

### リリースに向けた優先順位付け

優先順位付けフレームワークに沿って、[職種横断での優先順位付け](/handbook/product/product-processes/cross-functional-prioritization/)を行っています。Engineering Manager が `type::maintenance` の Issue、Product Manager が `type::feature` の Issue、Software Engineer in Test が `type::bug` の Issue の優先順位をそれぞれ決定します。そのうえで、[職種横断 Issue ボード](https://gitlab.com/groups/gitlab-org/-/boards/4453752?label_name[]=group%3A%3Aauthentication)を使い、所定の比率で上位の Issue をリリースの計画対象として選定します。**16.5 以降、1 リリースあたりの目標比率は機能 60%、バグ 20%、メンテナンス 20% としています**。なお、セキュリティ Issue はこの比率には含めず、全体のキャパシティから先に差し引きます。

### ロードマップ計画と T シャツサイジング

会計年度の初めに、プロダクトとエンジニアリングのカウンターパートが連携して注力領域を検討します。これにより、各マイルストーンに先立って priorities.yml に追加する Issue を準備し、年間計画が過大なコミットになっていないかを見極め、その年度のデリバリー目標を透明性をもって共有できます。この取り組みの一環として、計画立案を補助するためにエンジニアリング側で概算の T シャツサイジングも実施します。なお、このサイジングはマイルストーンの見積もりと同様、実際の所要期間ではなく想定される複雑さに基づいた大まかな見積もりです。使用するスケールの例は以下のとおりです。

1 マイルストーンあたりの平均完了ストーリーポイント: 48w（バグ、機能、メンテナンス、およびセキュリティ脆弱性対応をすべて含む）。

T シャツサイジングの基準:

- Small → < 5w
- Medium → < 8w
- Large → < 16 w
- X-large → 32 w

その後、ロードマップ項目に `Small` や `Medium` などのラベルと優先度を設定し、優先度の高い作業が確実にスケジュールされ適切にリソース配分されるようにします。

#### 月次の職種横断ダッシュボードレビュー

毎月、全カウンターパートをアサインした月次 Issue を作成します。この Issue は Engineering Manager が手動で作成する必要がありますが、[Authentication discussion リポジトリ](https://gitlab.com/gitlab-org/software-supply-chain-security/authentication/discussion)にテンプレートが用意されています。

このプロセスの詳細は[こちらのハンドブックページ](/handbook/product/product-processes/)を参照してください。

---

上記の方針に沿って計画を立てていますが、突発的な高優先度のセキュリティ、infradev、およびエスカレーション Issue の発生により、理想の比率を維持できないリスクが常にあることも認識しています。

### ミーティング

非同期コミュニケーションを基本としていますが、同期ミーティングが必要になる場面もあり、その際は[コミュニケーションガイドライン](/handbook/communication/#video-calls)に従って実施します。Authentication グループの主な定例ミーティングは以下のとおりです。

| 頻度 | ミーティング      | DRI    | 参加者 | トピック                                                              |
| ----- | ----- | ----- | ----- | ----- |
| 週次    | [Group-level meeting](https://docs.google.com/document/d/1xbwj81Rv2RfomqoQxbMGTxWsxoYczYfIbh_q74meot8/edit)（社内専用）       | Product Manager | PM/EM/UX、エンジニア（任意） | 現在および今後のロードマップに関する議論、注目すべきエピック / Issue の共有、優先イニシアチブの進捗確認 |

単発のトピック別ミーティングを開催する際も、常に録画して共有すること（または[公開ドキュメント](https://docs.google.com/document/d/1xbwj81Rv2RfomqoQxbMGTxWsxoYczYfIbh_q74meot8/edit)に議事メモを残すこと）を心がけてください。

アジェンダドキュメントと録画は、信頼できる唯一の情報源（SSOT）として[共有 Google ドライブ](https://drive.google.com/drive/u/0/folders/0ALpc3GhrDkKwUk9PVA)（社内専用）に格納できます。

すべてのミーティングおよび 1-1 には、事前にアジェンダを用意しておく必要があります。アジェンダがない場合、参加する義務はありません。開始時刻までにアジェンダが記入されていない場合は、ミーティングをキャンセルすべきか確認してください。

### グループメンバー

[Authentication グループ](https://gitlab.com/groups/gitlab-org/software-supply-chain-security/authentication/)に所属する Auth グループメンバーには、GitLab 上で `@gitlab-org/software-supply-chain-security/authentication` を使って `@` メンションできます。

当グループの常任メンバーは以下のとおりです。

{{< engineering/stable-counterparts role="SSCS:Authentication" >}}

### ダッシュボード

- [Error Budget](https://dashboards.gitlab.net/d/stage-groups-detail-authentication/749586f0-be5b-5af4-88ce-3e3bac20b45e?orgId=1&from=now-2d&to=now)

### リンクとリソース {#links}

<!-- include omitted: includes/engineering/software_supply_chain_security-shared-links.md (no localized version under content/ja/) -->

- [Milestone retrospectives](https://gitlab.com/gl-retrospectives/sscs/authentication/-/issues/53)
- Slack チャンネル
  - SSCS:Authentication [#g_sscs_authentication](https://gitlab.slack.com/archives/CLM1D8QR0)
  - Daily standups [#g_sscs_authentication_daily](https://gitlab.slack.com/archives/C01311Z0LDD)
- Issue ボード
  - [Milestone board](https://gitlab.com/gitlab-org/gitlab/-/boards/4374016?not%5Blabel_name%5D%5B%5D=Quality&label_name%5B%5D=group%3A%3Aauthentication&label_name%5B%5D=Deliverable&milestone_title=17.4)
  - [Task assignment board](https://gitlab.com/groups/gitlab-org/-/boards/4490634?label_name[]=Deliverable&label_name[]=group%3A%3Aauthentication&milestone_title=17.4)
