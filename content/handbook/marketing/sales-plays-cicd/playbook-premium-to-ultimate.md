---
title: "Sales Play: Premium から Ultimate へのアップセル"
description: "このページには GTM-CICD sales play のすべての情報が含まれています。"
upstream_path: /handbook/marketing/sales-plays-cicd/playbook-premium-to-ultimate/
upstream_sha: "7a2e264cb798305fd5c92b586ef9fe633a730244"
translated_at: "2026-09-26T23:49:49.632104+00:00"
translator: claude
stale: false
lastmod: "2026-09-24T21:34:11+02:00"
---

注: セールスプレイはレシピのようなものだと考えてください。レシピどおりに進めれば、より予測しやすく一貫した成果を上げられます。また、最も効果的な（あるいはうまくいかない）アセットやアプローチが見つかれば、レシピを微調整して継続的に改善していけます。**改善案があれば、[この MR](https://gitlab.com/gitlab-com/marketing/strategic-marketing/product-marketing/-/issues/5095)にコメントして修正案を提案したり、他のメンバーの提案にアップボートしたりしてください。

* [Sales Play Tactics](#sales-play-tactics) に移動
* [Sales Play Quick Reference Guide](https://docs.google.com/presentation/d/1F0aZ4k9NutSwYDBCiXF4AcwprBPDcsISvAOYb7NgepM/edit?usp=sharing)（社内限定）

## 概要

**目標** - すでに [CI/CD](https://about.gitlab.com/topics/ci-cd/)を利用している導入済みアカウントに対し、GitLab Premium から GitLab Ultimate へのアップグレード（利用拡大）を実現する。

このセールスプレイの対象者:

* 主対象: 既存の GitLab Premium 顧客を 1 社以上担当している SAE および AE
* 副対象: 既存の GitLab Premium 顧客を 1 社以上支援している SA および CSM

*注: このプレイはシート数の拡大ではなくティアのアップセルを目的としているため、SDR にとっては参考情報（FYI）のみとなります。*

## アプローチ対象

**理想的な顧客プロファイル（ICP）** - すでに CI/CD を利用している既存の GitLab Premium 顧客

* さらに有望な条件:
  * 変革を進めている、または計画している成熟度の低い組織
  * チームがサイロ化して別々のツール（特にセキュリティツール）を使っており、現場レベルでも経営層レベルでも可視性が不足している組織
  * セキュリティやコンプライアンスに関する厳しい規制要件がある組織

**ターゲットバイヤーペルソナ**

| ペルソナの役割  | 想定される役職名|
| ------------- | ---------------------- |
| エコノミックバイヤー    | CISO または Security Manager、VP of Security、Director of Security、VP of IT または CTO、App/Dev Director |
| テクニカルインフルエンサー    | Chief Architect、App Dev Manager |
| 検討すべきその他のペルソナ | Infrastructure Engineering Director、Release and Change Management Director |

**ターゲットアカウントリスト**

* [アカウントリスト](https://docs.google.com/spreadsheets/d/1Wb1oumCp8vA7hwexQ-bKm37mDbj4rzwpLJ11TtJDh98/edit#gid=1408744602)

## はじめに

以下の点を確認してください:

* お客様がこれまで GitLab Ultimate への移行（またはその検討）に踏み切れなかった理由は何か？
* Ultimate へのアップグレードと親和性の高い戦略的イニシアチブや優先課題がお客様にあるか？
* 適切なペルソナやチーム（上記のターゲットバイヤーペルソナを参照）と関われているか？
* 決裁権者（ビジネス上の意思決定者）にアプローチできているか？
* アカウント内のチャンピオン（推進役）は誰か？
* GitLab Ultimate によって実現する機能やポジティブなビジネス成果（PBO）はお客様にとって重要か？重要である（または重要でない）理由は何か？また、その根拠は何か？

## バリューディスカバリー {#value-discovery}

### よくある課題

GitLab Premium を利用中のお客様は、以下の課題のうち 1 つ以上を抱えている可能性があります:

| 課題（「Before シナリオ」）  | それが何を招くか（「悪影響」）  |
| ------------- |-------------|
| セキュリティの専門家でなくても安全なコードを書くのが難しい   | リスクの増大  |
| SDLC の後半になって脆弱性が見つかる | 修正コストの増大、直前での本番リリース停止 |
| 脆弱性のトリアージや追跡に多大なコストがかかる    | 限られたセキュリティリソースの非効率な消費、修復プロセスの長期化 |
| 複雑なツールチェーン、プラグイン、壊れやすい自動化スクリプトの管理   | コスト、保守負担、管理オーバーヘッドの増加 |
|   スキャンの一貫した実行とポリシー適用をどう徹底するか          |      チームがスキャンをスキップしたり例外扱いで先に進めたりすることがあり、複数ツールにまたがっていると状況を把握しにくい      |
| DevOps の拡大に伴いセキュリティコストが予測不能になる、または懸念材料になる | アプリ数が増えるたびに追加予算を確保しなければならない |

セキュリティに関するペインポイントと深掘り用の質問の詳細については、[DevSecOps リソースページ](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/#discovery-questions)を参照してください。

### 主なメリット

GitLab Premium から GitLab Ultimate にアップグレードすることで、お客様は以下のメリットのうち 1 つ以上を得られます:

| 目指す将来の状態（「After シナリオ」） | それが何をもたらすか（「ポジティブなビジネス成果」）   |
| ------------- | ------------- |
| セキュリティと開発双方の効率向上    | リスクの低減と DevOps の開発スピード向上 |
| ポリシーへの一貫した準拠    | 本番環境での脆弱性リスクの低減と監査の簡素化 |
| セキュリティリスクの露出低減、スキャン拡大による脆弱性の早期発見    | 財務面およびレピュテーション面のリスク低減 |
| DevOps の拡大に合わせて予測できるセキュリティコスト | DevOps と AppSec の双方が拡大しても、確信を持って予測・予算策定ができる|

### 必要な機能

上記のポジティブなビジネス成果を達成するために、お客様はどのような機能要件を満たす必要があり、成功はどのように測定されるでしょうか？

| 必要な機能 |  顧客メトリクス  |
| ------------- | ------------- |
| 包括的な AppSec スキャン手法    | 複数のスキャン種別でスキャンされているアプリの割合  |
| CI パイプライン内で開発者に直接届くスキャン結果    | 本番リリース前に発見された脆弱性の数 |
| セキュリティガバナンス    | 監査に要した時間、コンプライアンス違反の減少 |
| サードパーティ製スキャナーを利用できる選択肢 | メトリクス？ |
| 脆弱性管理 | 平均解決時間（MTTR） |

## 顧客とのエンゲージメント {#engaging-the-customer}

注: まずは[こちらのリンクを MVC1 として](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/#discovery-questions)利用し、その後リソースページを提案フォーマットへ変更してはいかがでしょうか？

| お客様のニーズを深く理解するための観点  | ディスカバリー質問  |
| ------------- | ------------- |
| 現状    | 1. セキュリティのシフトレフトを目指していますか？進捗はいかがでしょうか？<br>2. 現在どのセキュリティツールを使用していますか？<br>3. 現在、コンテナや Kubernetes のセキュリティをどのように確保していますか？|
| 将来像    | 1. シフトレフトの取り組みをもっとシンプルにできるとしたらどうでしょうか？<br>2. 既存ツールにはどのような課題がありますか？また 2 年後のコストを予測できますか？<br>3. コンテナや K8s の保護をさらに強化したいですか？ |
| 必要な機能   | 1. CI に統合されたセキュリティ機能があれば、その目標に近づけそうでしょうか？<br>2. 予測可能な単一のコストで、あらゆるセキュリティスキャンを実行し、CI パイプライン内で開発者に結果を返し、さらにセキュリティ担当者向けの脆弱性管理まで行えるとしたらどうでしょうか？既存のセキュリティツールを廃止したり、利用範囲やコストを削減したりできるとしたらどうでしょうか？<br>3. コンテナのスキャンだけでなく、K8s クラスター内のホストやトラフィックまで監視できるとしたらどうでしょうか？ |

注: 相手が「シフトレフトは望んでいない」「開発者がセキュリティ上の欠陥を見つけて修正できるようにはしたくない」と答えた場合、おそらく話し相手はセキュリティアナリストです。その上司や、DevOps チーム、アプリケーション開発／エンジニアリングチームにアプローチしてください。

## 価値の訴求 {#positioning-value}

### エレベーターピッチ

> GitLab Ultimate を導入すれば、DevOps のスピードに遅れることなく、セキュリティの真のシフトレフト（さらにはシフトライトも！）を実現できます。開発者はより早い段階で脆弱性を見つけて修正でき、セキュリティチームは検知から修復まで一貫してリスクを管理できます。GitLab ならツール連携は最初から完了しているため、セキュリティツールを自力で CI パイプラインに組み込む必要はありません。最初から組み込まれています！しかも、組織が拡大しても予測可能な単一のコストで利用できます！

GitLab Ultimate は、優先順位、セキュリティ、リスク、コンプライアンスを適切に管理しながらデリバリーを最適化・加速することで、IT 変革を実現します。

*注: Premium の全機能に加え、すべてのセキュリティスキャナー、脆弱性管理、セキュリティ＆コンプライアンスダッシュボード、無料ゲストユーザー、50,000 コンピュートミニッツ、専任 CSM などが含まれます…*

### GitLab での実現方法

[GitLab がセキュリティの市場要件をどのように満たすか](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/#how-gitlab-meets-the-market-requirements)（リンク先にメリットや動画などが掲載されています）。

### GitLab の優位性

GitLab Ultimate を導入すれば、DevOps のスピードやクラウドネイティブアプリの新たな攻撃対象領域に対応しながら、セキュリティの真のシフトレフト（さらにはシフトライトも！）を実現し、脆弱性をより早期に発見・修正できます。GitLab ならツール連携は最初から完了しているため、セキュリティツールを自力で CI パイプラインに組み込む必要はありません。しかも、組織が拡大しても予測可能な単一のコストで利用できます！

**単一のコストで、以下のことが可能になります:**

* すべてのアプリのあらゆるコードコミットをスキャン（スキャン費用が高額だからと対象を絞り込む必要はもうありません）
* 複数のスキャン種別を組み合わせて、単一のスキャナーでは見逃しかねない脅威を検出
* 開発チームとセキュリティチームが一体となって協業し、検出されたすべての脆弱性を 1 か所で一元管理
* 修復の進捗状況を簡単に把握
* ポリシー適用を自動化し、個別の点検作業ではなく例外対応に注力

DevOps とセキュリティを単一アプリケーションに統合することで、他にはない可視性とインサイト／トレーサビリティが得られ、ポリシーや規制要件への一貫した準拠によって監査もよりスムーズかつ容易になります。

**[GitLab の主な差別化要因](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/#top-differentiators)**:

1. フィーチャーブランチから作成された MR 上に表示される、詳細かつ実用的なスキャン結果
   * Microsoft がこれに対応しているのは SAST と依存関係スキャンのみです。その他のスキャン種別には別途連携とライセンスの持ち込み（BYOL）が必要です。
   * Veracode、Fortify、Synopsis は CI パイプライン内での高速スキャンが難しく、自社での DIY 連携が必要になります。
1. セキュリティポリシーに基づく MR のブロック
   * Microsoft がこれに対応しているのは SAST と依存関係スキャンのみです。サードパーティ製スキャンでは CI パイプラインのカスタマイズが必要になる可能性が高いです。
1. コンプライアンス管理
   * GitLab は先日 [Compliance Pipeline Configurations](https://about.gitlab.com/releases/gitlab-com/#compliance-pipeline-configurations) をリリースしました。これにより、特定のコンプライアンスフレームワーク（PCI、HIPAA、またはカスタムフレームワーク）に対して単一のパイプライン定義を設定し、職務分掌をさらに強化できます。そのフレームワークを使用するすべてのプロジェクトには、事前定義されたパイプラインが自動的に組み込まれます。
   * GitLab の [Compliance Management](https://about.gitlab.com/solutions/compliance/) は、コードだけでなくソフトウェアファクトリー自体も保護します。これは [Solarwinds の情報漏洩事件](https://docs.google.com/document/d/1sGyjW2oJVR86d05UKzZ8iCusBqp3IICC1549-R5Hx1o/edit)以降、大きな懸念事項となっています。
   * GitLab は[コンプライアンス対応を容易にします](https://about.gitlab.com/blog/2020/07/02/compliance-made-easy/)
1. ファズテスト（API テストを含む）
   * ファジングと API テストの両方を CI パイプラインに統合しているベンダーは他にありません。
   * ファジングは、セキュリティ CVE（既知の脆弱性のシグネチャ）では特定できない欠陥の発見に役立ちます。
   * クラウドネイティブアプリや Infrastructure as Code の普及に伴い、ファジングの重要性が改めて高まっています。
1. オフライン環境への対応
   * 政府機関や金融サービスなどの規制業界にとって特に重要です。
   * ほとんどのスキャナーは、最新のセキュリティルールやアップデートを取得するために保護されたネットワークから外部へ接続する必要があります。GitLab ではこれらをコンテナ化し、外部から切り離された環境でも実行できます。
1. 脆弱性管理（ポイントソリューションとの比較）
   * 従来の AppSec ベンダー（Veracode、Fortify、Synopsis）は、各スキャナーで検出された脆弱性を管理するための Security Center を販売しています（しかもすべて別売りです！）。GitLab には脆弱性管理機能が標準で備わっているだけでなく、開発者が普段使っているのと同じツール上にあるため、チーム間で認識の齟齬が生じません。さらに、[ThreadFix](https://coalfire.com/services/security) と似た形でサードパーティ製スキャンの結果も CI パイプライン（MR）に簡単に取り込み、検出結果を比較できます。お客様はこうした作業のために別ツールへ費用を払っていないでしょうか？

*価値や動画などの詳細は、上記のリンク先を参照してください*

### 証跡（プルーフポイント）

[証跡（プルーフポイント）](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/#proof-points---customers)

## 反論への対応 {#objection-handling}

**よくある反論**

| 反論  | 回答    |
| ------------- | ------------- |
| GitLab のスキャン機能は主要スキャナーと比べてどうですか？精度はどの程度ですか？    | [精度に関するスライド](https://docs.google.com/presentation/d/1mLnmgQ5hqTzcwk3Vjh0BEIdx9SYgORV-2g7zPKmFKFc/edit#slide=id.g9e2080204d_0_1084)、[G2 SAST](https://www.g2.com/categories/static-application-security-testing-sast#grid) |
| 既存のスキャナーと連携できますか？ | [他社製スキャナーとの連携](https://docs.gitlab.com/ee/development/integrations/secure.html)も、[置き換え](https://docs.google.com/presentation/d/1mLnmgQ5hqTzcwk3Vjh0BEIdx9SYgORV-2g7zPKmFKFc/edit#slide=id.g9e2080204d_0_3374)も可能です |
| Ultimate は価格が 5 倍になります。       | [Ultimate を選ぶ理由](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/#ultimate)         |

その他の反論と回答は [FAQ デッキ](https://docs.google.com/presentation/d/1mLnmgQ5hqTzcwk3Vjh0BEIdx9SYgORV-2g7zPKmFKFc/edit#slide=id.g2823c3f9ca_0_9)で確認できるほか、[想定される反論](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/#potential-objections)にも詳しい情報があります。

## サービス

[プロフェッショナルサービス概要デッキ](https://docs.google.com/presentation/d/1CFR8_ZyE9r4Dk_mjoWGe4ZkhtBimSdN0pylIPu-NAeU/edit#slide=id.g2823c3f9ca_0_9)

GitLab（または GitLab パートナー）では、価値実現までの期間短縮とリスク軽減を支援するため、以下のサービスを提供しています:

* 受講者が [Security Specialist 認定資格](https://about.gitlab.com/services/education/gitlab-security-specialist/)を取得できるようになる [Security Essentials Training](https://about.gitlab.com/services/education/security-essentials/)。
* [Secure Advisory Services](https://gitlab.com/gitlab-com/customer-success/professional-services-group/global-practice-development/consulting/secure-advisory) では、シフトレフトや SDLC サプライチェーン保護に向けてセキュリティプロセスの再構築を目指すお客様にガイダンスを提供できます。対象は全社横断のセキュリティチームまたは SDLC ガバナンス／コンプライアンスチームです。料金は案件ごとに異なります。詳細は[プロフェッショナルサービスの Slack チャンネル](/handbook/customer-experience/professional-services-engineering/working-with/#slack)で @em までお問い合わせください。

## Sales Play Tactics {#sales-play-tactics}

以下は、既存の GitLab CI ユーザーを Premium から Ultimate へアップグレードするターゲット層に対してアプローチを開始するための、営業向け推奨アクションです。**戦略とアクションは市場セグメントによって異なります**。SMB ではマーケティング施策によってお客様からのインバウンド問い合わせを促す一方、ENT／MM では主に営業主導の対話を進めるガイドとして本プレイを活用します。

### エンタープライズおよびミッドマーケットアカウント

**戦略**

エンタープライズおよび MM では、以下の推奨メールテンプレートと対話フローを必要に応じて調整しながら、営業からお客様へ積極的にアプローチして対話を始めます。これらのアカウントは**自動**メールキャンペーンの対象には含まれ**ません**。これにより SAE は担当アカウント内の誰に連絡するかを柔軟にコントロールでき、よりパーソナライズされたアプローチが可能になります。

**ENT および MM 営業アクション**

1. [ ] [ターゲットリスト](https://docs.google.com/spreadsheets/d/1Wb1oumCp8vA7hwexQ-bKm37mDbj4rzwpLJ11TtJDh98/edit#gid=682218372)を確認し、アプローチ先の優先順位を付けます。
1. [ ] このプレイの背景情報（上記）、特に差別化要因と反論への対応を把握しておきます。
1. [ ] [推奨メールシーケンス](#recommended-email-sequence-email-templates)と次のステップ（下記）を把握しておきます。
1. [ ] 以下の [3 つのメールテンプレート](#recommended-email-sequence-email-templates)を使ってリードにアプローチします。
   * 推奨シーケンスを用意していますが、現在のやり取りを踏まえて最初に送るのに最適なメールを選んでください。
   * メール文面をそのまま Gmail にコピー＆ペーストしてください。
   * 文面はパーソナライズして構いませんが、**メールテンプレート内のハイパーリンクは編集しないでください。**各リンクは最適なユーザー体験が得られるよう推奨コンテンツをまとめた Pathfactory トラックに紐付けられています。
1. [ ] どの連絡先が反応したかを知らせるアラートメールが自分の受信トレイに届いていないか確認します（アラートメールの例: [Contact request](https://gitlab.com/gitlab-com/marketing/demand-generation/campaigns/-/issues/1120#white_check_mark-lead-alert)、[Email offer engagement](https://gitlab.com/gitlab-com/marketing/demand-generation/campaigns/-/issues/1135#sample-alert-email)）。
1. [ ] 相手が反応したメールに対応する推奨ミーティング（下記の 1、2、または 3）を実施します。
1. [ ] SFDC でセールスステージを更新します。
1. [ ] 初回ミーティングを踏まえ、次のステップへ進めるケイデンス（連絡頻度）を決めます。前回のメールに返信がなかった場合でも、7 〜 10 日後にシーケンスの次のメールを送ることをお勧めします。毎回電話で話せなくても、相手の検討を前に進められるフローになっています。
1. [ ] ミーティングのシーケンスを完了するか、POV または成約に至るまで、次の推奨メールで繰り返します。推奨メールとミーティングを最後まで実施しても進展が見られない場合は、[こちらの Issue](https://gitlab.com/gitlab-com/marketing/strategic-marketing/product-marketing/-/issues/5095) または Slack の #gtm-ci-cd でフィードバックをお寄せください。どこで行き詰まっているか、どのような支援が必要かをお知らせください。

### スモールビジネスアカウント

**戦略**

SMB のお客様に対しては、推奨メールシーケンスに沿ってマーケティングから配信される「営業へのお問い合わせ（contact sales）」メールへのインバウンド反応を活用します。このセグメントでは初回ミーティングの設定までをマーケティングが主導し、その後、関心を示した見込み客へのフォローアップを営業が以下のアクションで行います。

**SMB 営業アクション**

1. [ ] [ターゲットアカウント／連絡先](https://docs.google.com/spreadsheets/d/1Wb1oumCp8vA7hwexQ-bKm37mDbj4rzwpLJ11TtJDh98/edit#gid=1408744602)のリストを確認します。
1. [ ] 2021-04-23（金）までに、[こちらのターゲットリスト](https://docs.google.com/spreadsheets/d/1Wb1oumCp8vA7hwexQ-bKm37mDbj4rzwpLJ11TtJDh98/edit#gid=1408744602)の A 列と B 列に記入し、マーケティング配信メールから除外する必要がある個別の連絡先を特定します。原則として、進行中の商談に支障が出る場合のみ除外し、できる限り多くのアカウントとお客様を対象に含めてください。初回の自動配信メールは **4 月 27 日（火）より**送信され、以降は 7 日間隔で後続メールが配信されます。
1. [ ] このプレイの背景情報（上記）、特に差別化要因と反論への対応を把握しておきます。
1. [ ] メールシーケンスと次のステップ（下記）を把握しておきます。
1. [ ] どの連絡先が反応したかを知らせるアラートメールが自分の受信トレイに届いていないか確認します（アラートメールの例: [Contact request](https://gitlab.com/gitlab-com/marketing/demand-generation/campaigns/-/issues/1120#white_check_mark-lead-alert)、[Email offer engagement](https://gitlab.com/gitlab-com/marketing/demand-generation/campaigns/-/issues/1135#sample-alert-email)）。
1. [ ] 相手が反応したメールに対応する推奨ミーティング（下記の 1、2、または 3）を実施します。
1. [ ] SFDC でセールスステージを更新します。
1. [ ] 初回ミーティングを踏まえ、次のステップへ進めるケイデンスを決めます。前回のメールに返信がなかった場合でも、7 〜 10 日後にシーケンスの次のメールを送ることをお勧めします。毎回電話で話せなくても、相手の検討を前に進められるフローになっています。
1. [ ] 自動配信メール内の「contact sales」がクリックされた後は、用意されたテンプレートを使って**営業担当者自身**が手動で後続メールを送信する必要があります。これにより、初回ミーティングの内容に応じて連絡頻度や次のステップを柔軟に調整できます。相手の反応をアラート通知できるよう（またマーケティング側で効果の高いコンテンツを把握できるよう）トラッキングリンクが設定されているため、**必ずテンプレートを使用してください**。なお、個別のやり取りに合わせて Gmail 上で文面を調整しても構いません。
1. [ ] POV または成約に至るまで、次の推奨メールで繰り返します。推奨メールとミーティングを最後まで実施しても進展が見られない場合は、[こちらの Issue](https://gitlab.com/gitlab-com/marketing/strategic-marketing/product-marketing/-/issues/5095) または Slack の #gtm-ci-cd でフィードバックをお寄せください。どこで行き詰まっているか、どのような支援が必要かをお知らせください。

### 推奨メールシーケンスとメールテンプレート {#recommended-email-sequence-email-templates}

この推奨メールシーケンスは、見込み客の関心を引き上げて POV へと進めるためのものです。注:

* SMB ターゲットには、リード獲得のためにマーケティングからこれらのメールを配信します。
* MM および ENT の営業担当者は、現在のやり取りを踏まえて最初に送るメールを選び、テンプレートを使ってリスト記載の連絡先や追加の連絡先へ送信し、リードを創出します。

1. [メールテンプレート 1](https://docs.google.com/document/d/1uqRa9VUqFP0GVvuiqMOczjJOo8-OAd9d2q7pa04Orow/edit?usp=sharing)

   件名: **Interested in speed and security?**

   オファー 1: [From DevOps to DevSecOps: Automate your security tests with CI](https://docs.google.com/document/d/1uqRa9VUqFP0GVvuiqMOczjJOo8-OAd9d2q7pa04Orow/edit#bookmark=id.7jua79vyici7)

1. [メールテンプレート 2](https://docs.google.com/document/d/1uqRa9VUqFP0GVvuiqMOczjJOo8-OAd9d2q7pa04Orow/edit#bookmark=id.mpc3s9pyes5e)

   件名: **Learn how to deploy to production 6x faster**

   オファー 2: [How Chorus uses GitLab to power its development](https://learn.gitlab.com/c/chorus-gitlab?x=h7zzhf&utm_medium=email&utm_source=gmail&utm_campaign=premtoultimatesp&utm_content=choruscasestudy)

1. [メールテンプレート 3](https://docs.google.com/document/d/1uqRa9VUqFP0GVvuiqMOczjJOo8-OAd9d2q7pa04Orow/edit#bookmark=id.4dnnwki2f1vq)

   件名: **No more afterthought security**

   オファー 3: [Tired of afterthought security? Take a fresh look at GitLab Ultimate](https://learn.gitlab.com/c/security-features-in?x=6e4ppk&utm_medium=email&utm_source=gmail&utm_campaign=premtoultimatesp&utm_content=afterthoughtsecblog)

## 次のステップ

### 価値の合意に向けたミーティング {#meetings-to-get-to-value-alignment}

お客様がメール（マーケティング配信または営業からの送信）に反応すると、どのアセットをクリックしたか、「contact us」ボタンをクリックしたかを示すリード通知がメールで届きます。この情報とこれまでのやり取りを踏まえて、以下のステップのどこから始めるのが最適かを選んでください。

GitLab のセキュリティ機能に対する認知・関心から、具体的な検討、期待される価値とソリューションのすり合わせ、そして最終的な（Ultimate の）購入（ちょっとした言葉遊びです）へとお客様を進めるには、以下のステップがお勧めです。

#### ミーティング 1 - ビジネス目標を確認する

以下の推奨アセットと上記の[バリューディスカバリー](#value-discovery)を活用し、お客様のビジネス上の優先課題、既存のセキュリティツール、主なペインポイントを見極めます:

* [セキュリティとコンプライアンスの概要](https://docs.google.com/presentation/d/1WHTyUDOMuSVK9uK7hhSIQ_JbeUbo7k5AW3D6WwBReOg/edit#slide=id.g9d701d7d89_8_1931)（[望ましい成果](https://docs.google.com/presentation/d/1WHTyUDOMuSVK9uK7hhSIQ_JbeUbo7k5AW3D6WwBReOg/edit#slide=id.g9d701d7d89_8_1990)のスライドを中心に活用）
* [GitLab でコンプライアンスを管理する](https://youtu.be/QV2dIocn-hk)
* ソフトウェアサプライチェーンの保護（アセットは近日公開）。

**4 つの質問を確認します:**

1. シフトレフトを目指していますか？（「いいえ」の場合は、セキュリティ部門ではなく開発または DevOps チームにアプローチします）
1. 現在使用中または検討中のツールは何ですか？（SAST、DAST、依存関係スキャン、ライセンスコンプライアンス、コンテナスキャンのそれぞれについて）。Microsoft 中心の環境ですか？SFDC に必ず入力してください（非常に貴重な情報になります）。
1. コンテナや Kubernetes を利用していますか？利用している場合、コンテナのスキャンや Helm チャートのスキャン、API テストは実施していますか？
1. [望ましい成果](https://docs.google.com/presentation/d/1WHTyUDOMuSVK9uK7hhSIQ_JbeUbo7k5AW3D6WwBReOg/edit#slide=id.g9d701d7d89_8_1990)のうち、効率性、一貫性、リスク低減、コストの予測可能性のどれに最も関心がありますか？

**マイルストーン:** 主要なバリュードライバー、チャンピオン、エコノミックバイヤーを特定し、2 回目のミーティングに合意する

**メトリクス:** Opportunity Stage 0 - Pending Acceptance、Stage 1 - Sales Accepted Opp、または商談機会なし

#### ミーティング 2 - セキュリティ上の優先課題を見極める

ビジネス目標を踏まえて以下のトピックへの関心度合いを確認し、SA を交えた深掘りセッションを設定します（不明点があれば @cblake や Slack の #s_secure チャンネルに相談できます）。主要なバリュードライバー、チャンピオン、エコノミックバイヤーを特定します。

* **優先課題 = スピードと効率性の場合**:
  * [DevSecOps の簡素化](https://docs.google.com/presentation/d/1qdUgIZAh3Xdcu7yK8borN77hWiQLvMwkBhepeD1hVuY/edit?usp=sharing)
  * [セキュリティのシフトレフト](https://docs.google.com/presentation/d/1iH7DbyDMX9kvTWUz2rh0Da9xPTHqZdNfGY70DfiAMPY/edit?usp=sharing)
  * [HackerOne の導入事例](https://about.gitlab.com/customers/hackerone/)
* **優先課題 = 一貫性／コンプライアンスの場合**:
  * [監査とコンプライアンスレポート]、Sam Kerr（PM）
  * ソフトウェアサプライチェーンのセキュリティ（デッキは近日公開）、Cindy Blake（PMM）
* **優先課題 = スケール時の予測可能なコストの場合**: ROI の試算・議論を提案（ミーティング 3 を参照）
* **優先課題 = 脆弱性／リスク低減の場合**:
  * セキュリティ担当者向け: [GitLab Security Dashboard で AppSec の効率を加速](https://youtu.be/p3qt2z1rQk8)
  * 開発者向け: [セキュリティのシフトレフト](https://docs.google.com/presentation/d/1iH7DbyDMX9kvTWUz2rh0Da9xPTHqZdNfGY70DfiAMPY/edit?usp=sharing)
  * コンテナを活用したモダンアプリの保護向け: [コンテナセキュリティのブログ記事](https://about.gitlab.com/blog/2020/10/23/container-network-security-is-important/)および[スライドデッキ](https://docs.google.com/presentation/d/1xLBQljc6yRtG8ENGwjX9I7LgGj-ShtjaARZPY9WbtQs/edit#slide=id.g29a70c6c35_0_68)、Sam White（PM）

**マイルストーン:** 主要なバリュードライバー、チャンピオン、エコノミックバイヤーを特定し、エコノミックバイヤーとのミーティングに合意する

**メトリクス:** Opportunity Stage 1 - Discovery

#### ミーティング 3 - 価値を実感してもらう

用意されている ROI フレームワークのスライドを使い、現在、そして何より将来発生する明白なコストをすべて洗い出せるようお客様を支援します。組織が拡大しても GitLab ならいかに予測可能なコストで利用できるかを示しましょう。GitLab 最大の価値は、あらゆる種類のセキュリティスキャンを 1 つの統合 UI に組み込み、開発とセキュリティの双方に提供するオールインワンのアプローチにあることを明確に伝えてください。**ツール自体のコストだけでなく、この統合アプローチがもたらすメリットの価値も必ず盛り込んでください。**

* [Security CISO デッキ](https://docs.google.com/presentation/d/1MfdWk90O9N191MNpSvp3_GuJiAPiIQWovdPoYLeDJ9M/edit?usp=sharing)（[バリューフレームワークのスライド](https://docs.google.com/presentation/d/1MfdWk90O9N191MNpSvp3_GuJiAPiIQWovdPoYLeDJ9M/edit#slide=id.gca94c05912_0_1521)を含む）
* **より詳細な ROI 試算が必要な場合**は、[Darwin Sanoy 作成のモデル](https://docs.google.com/spreadsheets/d/1wVghmLv3E_IKs7rz-quc6jtjZW0p-u3h4iSaDqmm1Nc/edit?usp=sharing)も検討してください。モデルの精度向上のため、[こちらの Issue](https://gitlab.com/gitlab-com/marketing/strategic-marketing/product-marketing/-/issues/5096) にぜひフィードバックをお寄せください。
* ソリューションのすり合わせに追加ステップ（追加デモ、ハンズオンワークショップ、POV など）が必要かどうかを判断します。
* 営業側から POV を強く勧めないでください。まずはより効率的な進め方をお客様と模索し、お客様から POV の要望があった場合にのみ POV 合意ステップへ進みます。

**マイルストーン:** 次回ミーティングに合意する

**メトリクス:** Opportunity Stage 2 - Scoping または Stage 3 - Technical Evaluation

### POV の合意（POV が要望され、かつ必要な場合）

1. POV 要件を定義する（David Astor の SKO プレゼン資料または Cherry Han のパッケージへのリンクを参照）
1. POV を実施する。満たされた要件は Issue ボード上で完了に移動します。満たされていないニーズがあれば PM との連携を調整します。Slack の #s_secure チャンネルまたは機能一覧ページを使って POV Issue に巻き込むべき担当 PM を特定し、Issue 上でお客様と PM にやり取りしてもらいます。
1. POV の成否を評価する
1. ソリューションの提案／発注および事例協力の打診を行う

## 追加リソース

各アクション固有のリソースは上記に掲載しています。以下はその他の参考リソースです。

* [GitLab Ultimate 固有の機能と価値ページ](https://about.gitlab.com/pricing/ultimate/#ultimate-specific-features)
* [SKO Expanding to Ultimate スライドデッキ](https://docs.google.com/presentation/d/1oq7ODy9TJpuZqH_tvVtCm2t-C0QkTbuG4ZRlRzRNcUY/edit#slide=id.gb4749ff26b_0_85)
* [Why GitLab Ultimate スライドデッキ](https://docs.google.com/presentation/d/1TP5cXH5Nr0VkH7mE6M_-DFXT_Jnq7o5LPxuMUz2paI4/edit?usp=sharing)
* [Selling DevSecOps リソースページ](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/#ultimate)
* セキュリティ製品の販売（要リンク）John Blevin のオンライン研修資料を参照
* Plan 領域の新しい Gartner MQ（5 月公開予定）
* AST 領域の Gartner MQ（2021 年 5 月公開予定）

## 進捗の測定

以下のマイルストーンを参考に、進捗に合わせて商談ステージを更新してください。

**マイルストーン**

* [ ] GitLab チャンピオンとの作戦立案（MEDDPPICC）
* [ ] セキュリティチームまたはその他のエコノミックバイヤーとのミーティング
* [ ] POV 実施の合意
* [ ] POV 要件の定義
* [ ] POV の成功
* [ ] 提案

**メトリクス:**

* [ ] 各ステージの通過に要する平均日数
* [ ] 最も時間がかかるステップ（よくあるボトルネックは？）
* [ ] エコノミックバイヤーの役職名 - 共通点はあるか？
* [ ] セールスプレイの振り返り（レトロスペクティブ）

注: GTM モーション全体の進捗は、クリック数／開封数／ページ訪問数、および SAO を含めキャンペーン単位で測定されます。

## 関連マーケティングキャンペーン

マーケティングでは関連するデマンドジェネレーションキャンペーンを実施しています。

* 初期ローンチでは、[メッセージハウス](/handbook/marketing/sales-plays-cicd/message-house-premium-to-ultimate)を活用してリード獲得を促す、上記の SMB 向けメールキャンペーンを実施します。
* 「エアカバー（側面支援）」キャンペーンを通じて GitLab Ultimate の機能の認知度を高めます。まずはセキュリティ機能、次に計画機能を取り上げる予定です。
