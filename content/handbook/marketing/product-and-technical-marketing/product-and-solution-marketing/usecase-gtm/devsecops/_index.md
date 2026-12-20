---
title: "DevOps ソリューションリソース: DevSecOps"
description: "GitLab が DevSecOps ソリューションをどのように実現するか、メッセージングや、マーケティングと営業を支援する主要リソースを含めて解説します。"
upstream_path: /handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/
upstream_sha: "d717b9da633f2989a0b1854384a69a0c31bae680"
translated_at: "2026-11-07T01:08:38+00:00"
translator: codex
stale: false
lastmod: "2026-11-06T14:26:17-06:00"
---

**GitLab の DevSecOps 機能に関するお客様向けの概要をお探しですか？[DevSecOps ソリューション](https://about.gitlab.com/solutions/security-compliance/)をご覧ください**

**GitLab フィールドチームの方は、最新情報についてこちらの [Security and Governance highspot ページ](https://gitlab.highspot.com/items/61f415455b20d8eb224750a3)を参照してください**

このページは、DevSecOps に関する Go-to-Market 活動において、GitLab の営業とマーケティングの足並みを揃えるための単一の情報源（Single Source of Truth）です。

### 連絡先 {#who-to-contact}

|     Product Marketing    |    Developer Advocate    |
| ------------------------ | ------------------------- |
| Brian Mason ( @BrianMason )  | Fernando Diaz ( @fjdiaz ) |

## 市場の視点 {#the-market-viewpoint}

## DevSecOps {#devsecops}

DevSecOps ユースケースは、DevOps の開発手法の中でセキュリティの脆弱性をより早期に発見しようと「シフトレフト」に取り組んでいるものの、期待どおりの成果を上げられていないお客様に適しています。

セキュリティが DevOps のフローから切り離されていると、アプリケーションセキュリティの徹底は困難になります。従来、セキュリティは開発ライフサイクルの「最後の関門」として扱われてきましたが、反復型の開発ワークフローではセキュリティチェックがリリースのボトルネックになりかねません。すべてのコードをテストできるだけのセキュリティ人材を抱えているお客様は少なく、セキュリティアナリストを増員したところで AppSec チームとエンジニアリングチームの間の摩擦が自然に解消するわけでもありません。かといってメジャーリリース時だけテストしたり、対象アプリを限定したりすれば、攻撃者に悪用されかねない死角が残ってしまいます。求められているのは、リスク管理とビジネスの俊敏性（アジリティ）を両立させる仕組みです。開発プロセスの最終盤までセキュリティチェックを待つのではなく、DevOps ワークフローの中にセキュリティを組み込むアプローチが、一般に DevSecOps と呼ばれています。

DevSecOps では、自動化されたセキュリティスキャンとコンプライアンス統制を CI パイプラインに統合します。GitLab はこのアプローチをさらに一歩進め、セキュリティとコンプライアンスを DevOps プラットフォームにシームレスに組み込むことで、シンプルさ・可視性・統制を実現します。

### なぜ DevSecOps が必要なのか？ {#why-is-devsecops-needed}

セキュリティ担当者の人数は、常に開発者より圧倒的に少ないのが現実です。アプリケーションセキュリティの取り組みをスケールさせるには、開発者がコードを書いているまさにその場で、自らソフトウェアの脆弱性を見つけて修正できるようにする必要があります。さらに、コンプライアンスと監査対応の重要性は以前から高かったものの、ソフトウェアサプライチェーンを狙った大規模攻撃の続発や、それを受けた米国大統領の[サイバーセキュリティ強化に関する大統領令](https://www.whitehouse.gov/briefing-room/presidential-actions/2021/05/12/executive-order-on-improving-the-nations-cybersecurity/)を機に、こうした要件への注目は一段と高まっています。

アプリケーションセキュリティテストが土台であることに変わりはありませんが、現在では「ソフトウェアファクトリー」全体にわたる可視性と統制がそれ以上に重要になっています。いわば DevSecOps 2.0 です。DevOps に対する GitLab のプラットフォームアプローチは、こうした広範かつ新たな DevSecOps 要件を満たす上で明確な優位性を発揮します。

### 期待されるビジネス成果 {#desired-business-outcomes}

- シフトレフトにより、修正コストが低いうちに早期段階で脆弱性を発見・修正する
- 既存ツールでのシフトレフトがスケールせず行き詰まっている状況に対し、よりシンプルなソリューションを導入する
- 本番環境へ脆弱性を持ち込まないことで、リスクと技術的負債を低減する
- 高速かつ反復的な DevOps 環境において、AppSec コストの予測可能性を高める
- エンドツーエンドのガバナンス強化によりソフトウェアサプライチェーンの安全性を高め、セキュリティおよびコンプライアンスリスクを低減する

### ペルソナ {#personas}

#### ユーザーペルソナ {#user-personas}

主なユーザーは開発者とセキュリティ担当者の双方です。ソフトウェアの脆弱性と解決に向けた進捗状況を、両者が同じ統合ビューで把握できることが GitLab の強みです。

**開発者**は、主に MR パイプラインのレポート画面で GitLab を利用します。

開発者はセキュリティの重要性を理解してはいるものの、セキュリティの専門家になりたいわけではありません。セキュアなコードを書こうとする一番の動機は、自身の評価とキャリアを守ることです。自分が書いた脆弱なコードのせいで会社に深刻な被害をもたらす事態だけは避けたいと考えています。しかし同時に、開発者に課せられている主な目標はユーザー要件を満たすコードを迅速にリリースすることであり、セキュリティ上の欠陥の有無で評価されることはあまりありません。そのため、セキュリティはどうしても「避けて通れない面倒ごと」のように感じられがちです。受け入れられやすいのは、コンテキストスイッチなしに普段のワークフローの中で完結するツールであり、コードコミット時点で脆弱性をわかりやすく提示する GitLab の仕組みは大いに役立ちます。

**[Application Security Engineer の Amy](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/roles-personas/user-personas/#amy-application-security-engineer)** は、主に Security Dashboard と脆弱性レポートで GitLab を利用します。

セキュリティ担当者が最も重視するのは、企業・組織全体のリスク管理です。プロセス全体を俯瞰し、リスクを減らして同じ過ちを繰り返さないための改善ポイントを探っています。リスクを管理するため、未解決の脆弱性やその深刻度、修復状況を正確に把握したいと考えており、時系列での傾向や全体としての改善度合いを注視します。主な評価指標は平均修復時間（MTTR）であることが一般的です。ただし、セキュリティ担当者自身がコードを修正できるケースはまれで、実際の修正は開発者に頼らざるを得ません。この目標や立場の違いが、両チーム間の対立を生む要因になりがちです。SDLC の最終段階でテストを行う従来の AppSec 環境では、脆弱性のステータス追跡やレポート作成、検出結果の精査、開発チームへのトリアージに多くの時間を奪われます。一方、開発の自動化が進んでいる環境では、ポリシーの策定とツールによる自動適用に注力できるようになります。多くの場合、Critical や High の新たな脆弱性が本番環境に流出するのを防ぎたいと考えており、それを徹底するためにビルドを失敗させて止める運用を好みます。

開発者や DevOps チームはセキュリティ用途でも GitLab を好んで使う傾向がありますが、セキュリティ担当者は懐疑的な目を向け、使い慣れた既存スキャナーと比較することが少なくありません。独自の複雑なダッシュボードを作り込んでいたり、特定のスキャナーの運用実績を自らのキャリアの軸にしていたりする場合、たとえ開発者と自身の双方の業務がシンプルになるとわかっていても、置き換えには慎重になりがちです。

#### バイヤーペルソナ {#buyer-personas}

**Ultimate ティアのバイヤーとなるのは、通常 Security Manager または CISO（Sam の上司）です**

セキュリティ部門のリーダーは、Fortify や Veracode といった高額なスキャナーの導入妥当性を訴えることにキャリアを懸けてきたケースもあり、開発とセキュリティ双方の業務を簡素化できるとしても置き換えに消極的な場合があります。

こうしたリーダーの心を動かす鍵は、**シンプルさと統制（コントロール）**に焦点を当てることです。

- 「複雑さ」は CISO が抱える最大の悩みの 1 つです。継続的な連携開発や保守の手間なしに、1 つのツール・1 つの画面で幅広いスキャン結果を一元把握できれば、業務負担を大幅に軽減できます。
- 進化し続ける脅威、世間を騒がせるサイバー攻撃、新たなコンプライアンス要件、そして開発ツールの乱立に直面する中、CISO は状況が制御しきれていない感覚や、安全性を確保しなければならない強いプレッシャーを抱えています。こうしたソフトウェアリスクを管理するのは容易ではありません。エンドツーエンドのシンプルさ、可視性、統制を備えた単一プラットフォームでソフトウェア開発を掌握するために、ぜひ GitLab を選んでください。

## 業界アナリストカバレッジ {#industry-analyst-coverage}

[2021 Gartner Magic Quadrant for Application Security Testing](https://page.gitlab.com/resources-report-gartner-magic-quadrant-ast-2023.html)

## 市場要件（優先順位順） {#market-requirements-in-priority-order}

| 市場要件 | 説明 | 該当する機能例 | 価値／ROI |
| ------ | ------ | ------ | ------ |
| 共通のコンプライアンス制御 |  ソフトウェア開発・デプロイプロセスの完全性を保護するために必要な制御 | ロールベースアクセス、MR 承認、その他多数 | 監査・コンプライアンスを簡素化し、コンプライアンス違反のリスクを低減 |
| 開発者向けスキャン結果 | 開発者がコーディング中に脆弱性を見つけて修正できるよう、脆弱性スキャン結果を開発者のネイティブワークフロー内で利用可能にする必要がある。自動的に修正可能な発見項目は自動化を使って修正を適用しテストする。 | 高速で反復的なスキャンのためのインクリメンタルスキャン。スキャン結果を CI パイプラインに統合。Auto Remediation で自動的に修正を作成し、開発者の労力を削減。  | コストが安い段階でセキュリティ欠陥を早期に修正でき、コンテキストスイッチを排除し、脆弱性が本番に到達するのを防いでリスクを最小化。 |
| コードとコンポーネントのアプリケーションセキュリティテスト | しばしば Software Composition Analysis (SCA) と呼ばれ、すべてのコードコンポーネント（カスタムコードとオープンソース）をどこにあっても（コンテナ内などでも）テストします。GitLab の調査では Dependency Scanning が最も頻繁に使われるスキャンタイプです。 | SAST、Dependency Scanning、Container Scanning、Secrets Detection、（オプションで）License Compliance | セキュリティおよびコンプライアンスリスクを低減。|
| 動作中アプリのアプリケーションセキュリティテスト | コード実行時に脆弱なコードの挙動を探すスキャン。| DAST、IAST、Input Fuzzing、UEBA／脅威モデリング、モバイルアプリセキュリティテスト | セキュリティおよびコンプライアンスリスクを低減。 |
| セキュリティガバナンス | ソリューションは、適切なリスクのみが取られるようにセキュリティポリシーを自動的にコードに適用します。リスクを表すアプリケーション脆弱性は追跡・管理・レポートされます。ソリューションはリスク、コンプライアンス、監査、プロセス改善（通常は教育目的）の機会を評価するためのセキュリティプラクティスの定期的な評価を可能にします。 |  セキュリティポリシー自動化、リスクとコンプライアンスのレポート、監査レポート、各種セキュリティメトリクスとプロセスレポート、脆弱性データベースと管理 | リスクを効率的に監視・管理・低減。例外を特定し、ポリシーを段階的に改善する能力。 |
| セキュリティガードレール（予防的 - CI/CD 前） | 予防的アプリケーションセキュリティはガードレールを使ってチームが最初からセキュアなものを一貫して構築できるよう支援します。 | 開発者が入力する際に安全でない記述を識別するスペルチェッカーのような機能、開発者の選択肢を事前承認済みのコードライブラリに限定する部品表（BOM）、すべてのサードパーティコードをカタログ化する自動検出。 | 新たな脆弱性の作り込みを防止。 |
| 既存・多様なツールと共存| セキュリティスキャナーは、サードパーティ CI やセキュリティスキャナーを使用している既存環境に統合できる必要があります。 | API とプラグイン | 既存投資の継続利用を可能にし、既存システムを全面的に置き換える事態を回避。 |

## GitLab のソリューション {#the-gitlab-solution}

## GitLab が市場要件を満たす方法 {#how-gitlab-meets-the-market-requirements}

GitLab DevSecOps ユースケースの概要
<figure class="video_container">
<iframe width="560" height="315" src="https://www.youtube.com/embed/XnYstHObqlA" frameborder="0" allow="accelerometer; autoplay;  encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</figure>

| 市場要件 | GitLab がどう実現するか | GitLab カテゴリー | デモ |
| ------ | ------ | ------ | ------ |
| 共通のコンプライアンス制御 |  GitLab は SDLC 全体で[多くの共通制御](https://docs.gitlab.com/ee/administration/compliance.html)を提供 | Manage ステージ内の Access and Compliance | [![コンプライアンスパイプライン](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) コンプライアンスパイプライン](https://www.youtube.com/watch?v=jKA_e_jimoI) |
| 開発者向けスキャン結果 | 高速で反復的なスキャンのためのインクリメンタルスキャン。スキャン結果を CI パイプラインに統合。Auto Remediation で自動的に修正を作成。 | CI（[MR パイプライン](https://docs.gitlab.com/ee/user/application_security/)用）、[Auto remediation](https://docs.gitlab.com/ee/user/application_security/#solutions-for-vulnerabilities-auto-remediation) | [![CI/CD パイプラインにセキュリティを追加](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) CI/CD パイプラインにセキュリティを追加](https://youtu.be/Fd5DhebtScg) |
| コードとコンポーネントのアプリケーションセキュリティテスト | SAST、Dependency Scanning、Container Scanning、Secrets Detection、License Compliance | [SAST](https://docs.gitlab.com/ee/user/application_security/sast/)、[Dependency Scanning](https://docs.gitlab.com/ee/user/application_security/dependency_scanning/)、[Container Scanning](https://docs.gitlab.com/ee/user/application_security/container_scanning/)、[Secrets Detection](https://docs.gitlab.com/ee/user/application_security/secret_detection/#:~:text=GitLab%2011.9%20includes%20a%20new,Security%20Dashboard)、[License Compliance](https://docs.gitlab.com/ee/user/compliance/license_scanning_of_cyclonedx_files/) | [![SAST とシークレット検出](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) SAST とシークレット検出](https://youtu.be/8sOjvlkl8QY)<BR>[![依存関係スキャン](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) 依存関係スキャン](https://youtu.be/39RvTMLDszc)<BR>[![コンテナスキャン](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) コンテナスキャン](https://youtu.be/wIcaSerMfFQ)<BR>[![ライセンスコンプライアンス](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) ライセンスコンプライアンス](https://youtu.be/42f9LiP5J_4)<BR>[![モバイル SAST](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) モバイル SAST](https://youtu.be/v0GhEHZWtdw)|
| 動作中アプリのアプリケーションセキュリティテスト | GitLab は CI 中に立ち上げられた Review App を使って動的アプリケーションセキュリティテストを実行します。最近の買収により、API スキャンに有用な多次元ファズテスト機能が提供されます。モバイルアプリのセキュリティテストは、私たちの言語スキャン機能内のあらゆるアプリで実行可能です。 | [DAST](https://docs.gitlab.com/ee/user/application_security/dast/)、[Input Fuzzing](https://about.gitlab.com/direction/application_security_testing/dynamic-analysis/fuzz-testing/)、モバイルアプリセキュリティテスト（パートナーが必要） | [![DAST](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) DAST](https://youtu.be/9tIrrByOum4) |
| セキュリティガバナンス | セキュリティポリシー自動化、コンプライアンス評価、セキュリティリスク評価、監査評価、セキュリティプロセス改善／評価、脆弱性管理、Advisory Database  | [Security Dashboards](https://docs.gitlab.com/ee/user/application_security/security_dashboard/)、[脆弱性管理](/handbook/security/product-security/vulnerability-management/)、[Audit Events](https://docs.gitlab.com/ee/administration/audit_event_reports.html) [Compliance Management](https://about.gitlab.com/direction/software_supply_chain_security/compliance/compliance-management/) | [![GitLab Security Dashboard で AppSec の効率を向上](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) GitLab Security Dashboard で AppSec の効率を向上](https://youtu.be/p3qt2z1rQk8) |
| セキュリティガードレール（予防的 - CI/CD 前） | GitLab は依存関係を示す部品表（BOM）を提供します。現時点では、これを使って開発者を事前承認済みの依存関係のみに制限する機能は備えていません。 | [部品表（BOM）機能](https://docs.gitlab.com/ee/user/application_security/dependency_list/) | [![GitLab でアプリケーションの依存関係を管理](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) GitLab でアプリケーションの依存関係を管理](https://youtu.be/scNS4UuPvLI)|
| 既存・多様なツールと共存 | GitLab は、外部 CI ツールを GitLab CI と並行して動作させることが可能で、Jenkins ユーザーも GitLab Secure 機能を利用できるようにします。同様に、ユーザーがサードパーティセキュリティスキャナーに投資している、もしくは GitLab がカバーしていない言語向けに別のスキャナーが必要な場合もあります。サードパーティ製スキャナーも GitLab の MR や Security Dashboard に簡単に統合できるようになっています。 | CI（[MR パイプライン](https://docs.gitlab.com/ee/user/application_security/)用）、[Security Dashboards](https://docs.gitlab.com/ee/user/application_security/security_dashboard/) | [![Jenkins で GitLab のアプリケーションセキュリティ機能を使用](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) Jenkins で GitLab のアプリケーションセキュリティ機能を使用](https://youtu.be/8VoxulxxM4Y)<BR>[![GitLab の脆弱性から Jira Issue を作成](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) GitLab の脆弱性から Jira Issue を作成](https://youtu.be/fTELCoSkBiY) |

## トップ差別化要因 {#top-differentiators}

| 差別化要因 | 価値 | 証跡  | デモ |
| ------ | ------ | ------ | ------ |
| **フィーチャーブランチから作成された MR 上に表示される詳細かつ実用的なスキャン結果** | GitLab はコードがマージされる前に SAST、ライセンスコンプライアンス、Dependency Scanning などのセキュリティスキャンを実行し、開発者が別の作業へコンテキストスイッチする前に脆弱性を特定・修正できるようにします。開発サイクルの後半で見つかるほど欠陥や脆弱性の解決にかかる時間とコストは指数関数的に膨らむため、サイクルタイムの短縮と開発コストの削減につながります。 | [Gartner - Integrating Security Into the DevSecOps Toolchain](https://www.gartner.com/en/documents/3975263)では、開発者が素早く対応できる小さな実用的ステップとしてセキュリティを DevSecOps ライフサイクルに組み込み、欠陥追跡ワークフローと統合することで、セキュリティ修正のペースを開発のスピードに追随させる方法が解説されています。 | [![DevSecOps 概要に表示されるセキュリティスキャン](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) DevSecOps 概要に表示されるセキュリティスキャン](https://youtu.be/XnYstHObqlA?t=218) |
| **セキュリティポリシーに基づく MR のブロック** | セキュリティチームが組織のセキュリティポリシーを事前に適用し、コードがマージされる前にセキュリティ例外をレビュー／承認することで、開発チームとセキュリティチームの距離を縮めます | **-**  | [![DevSecOps 概要に表示されるマージリクエスト承認](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) DevSecOps 概要に表示されるマージリクエスト承認](https://youtu.be/XnYstHObqlA?t=174) |
| **コンプライアンス管理** | GitLab は単一データストアを通じて Dev、Sec、Ops に単一の情報源を提供することでコンプライアンスを容易にします。すべてが監査され、変更ごとにすべての意思決定とアクションの完全な監査ログを含む単一のスレッドが残るため、監査コンプライアンスは容易になります | [Glympse](https://about.gitlab.com/customers/glympse/)の監査担当者は、20 年のキャリアの中で他のどの企業よりも速くセキュリティ問題を是正していると指摘しました。Glympse は 2 週間という 1 スプリント内に、GitLab の CI テンプレートを使ってすべてのリポジトリにセキュリティジョブを実装できました。 | [![GitLab でコンプライアンスを管理](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) GitLab でコンプライアンスを管理](https://youtu.be/QV2dIocn-hk) |
| **カバレッジガイド付きファズテスト** | GitLab はソースコードからのコンテキスト情報を活用してファズテストの精度を高めるとともに、ファズテストのクラッシュ結果を脆弱なコード領域に直接相関させるのに役立ちます。これにより初期ファズテストからクラッシュ、脆弱領域の更新までのサイクルタイムが劇的に改善します。 | **-** | [![カバレッジガイド付きファズテストでバグを発見](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) カバレッジガイド付きファズテストでバグを発見](https://youtu.be/4ROYvNfRZVU) |
| **オフライン環境** | GitLab はオフラインまたは限定接続環境で動作する様々なスキャナーを提供します。この機能により、オフライン環境にあるコードのセキュリティ脆弱性を検出できます。 | **-** | [![接続が制限された環境とオフライン環境で GitLab セキュリティスキャンを実行](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) 接続が制限された環境とオフライン環境で GitLab セキュリティスキャンを実行](https://youtu.be/FoLmRvTcOAY) |

### GitLab DevOps プラットフォームが DevSecOps の達成にどう役立つか {#how-the-gitlab-devops-platform-helps-achieve-devsecops}

**シンプルさ／効率**

- すべてのコードはコミット時にセキュリティ脅威がないかテストされ、追加コストなしに、修復に対する明確な説明責任を提供します。
- 開発者はそのコードで作業中に修復するか、ワンクリックで Issue を作成できます。
- 脆弱性はソフトウェア開発の副産物として記録され、セキュリティが管理でき、より良いコラボレーションのための単一の情報源となります。
- 単一プラットフォームにより、DevOps パイプライン全体でポイントソリューションを購入・統合・保守するコストと労力を回避できます。

**可視性**

- セキュリティ専門家向けダッシュボードは、マージ時に解決されない脆弱性への早期インサイトを提供します。
- 単一プラットフォームにより、組織は SDLC 全体で誰が何をいつどこで変更したかを把握できます。

**制御**

- 一貫性、コンプライアンス、簡素化された監査のために、すべてのパイプラインにセキュリティポリシーを自動的に適用できます
- [ロールベースアクセス制御](https://docs.gitlab.com/ee/user/permissions.html)は職務分掌を提供し、悪意のある内部脅威や偶発的な事象から保護します
- 幅広い追加[コンプライアンス制御](https://docs.gitlab.com/ee/administration/compliance.html)は、ソフトウェア開発、提供、利用に対する優れたガバナンスを提供します。

### GitLab の優位性とは？ {#what-are-the-gitlab-advantages}

**プラットフォームアプローチ**。SDLC 全体に対する単一プラットフォームを持つことで、GitLab はセキュリティスキャンを組み込むシンプルさと、ポイントソリューションでは不可能なエンドツーエンドの可視性・制御を実現します。脆弱性はワンクリックでフォローアップ用の Issue にできます。修復ステータスは常に明白です。コードの変更と、コードが依存するクラウドネイティブ環境の変更が追跡されます。GitLab を使えば、アプリセキュリティとチケッティング、CI/CD などの間に追加の統合は不要です。

**DevOps プロセスとの整合性**。主にセキュリティ専門家による使用を想定した従来のアプリケーションセキュリティツールとは異なり、GitLab のセキュリティスキャンは開発者が活動する CI/CD ワークフローに組み込まれています。開発サイクルの早い段階で開発者が脆弱性を特定し排除できるようにします。同時に、開発者によって解決されなかった脆弱性をプロジェクト・グループ横断で評価・トリアージ・管理する能力をセキュリティ専門家に提供します。

**モダンアプリケーションを包括的にカバー**。GitLab Ultimate には、あらゆるソフトウェアセキュリティプログラムの基本要件である SAST、DAST、Dependency Scanning だけでなく、今日のクラウドネイティブアプリケーションに不可欠な包括的なスキャンが揃っています。Infrastructure-as-Code（IaC）、API、コンテナ、Kubernetes クラスターイメージ、ファズテストなどが含まれ、ソフトウェアサプライチェーンの一部として保護すべき新たな攻撃対象領域を網羅しています。

**一貫性と制御**。自動スキャンに加えて、開発者が速く、しかし安全に走れるガードレールを提供するためにポリシーを自動化することも重要です。コンプライアンス用の共通制御、承認ルール、中央管理されるコンプライアンスパイプラインワークフローはすべて連携してソフトウェアサプライチェーンの保護に役立ちます。

## メッセージハウス {#message-house}

DevSecOps の[メッセージハウス](message-house/)は、ユースケースの価値と差別化要因を記述・議論するための構造を提供します。

## 競合比較 {#competitive-comparison}

[他のセキュリティツールとの比較](https://about.gitlab.com/why-gitlab/)をご覧ください。

ガバナンスの比較:

1. 職務分掌のためのロールベースアクセス制御 (RBAC)。競合製品のロールはより広範で、人物が役割を変えると権限を手動で変更する必要があります。なぜ重要なのでしょうか？ 本番にプッシュする権限を持つ人が降格や別グループに移動した場合、内部脅威を避けるために権限を自動的に変更したいでしょう。
1. 私たちのワークフローは MR 承認内にコンプライアンスを含めます。スピードに影響する手動チェックは不要です（実質、コンプライアンスもシフトレフトしています）。
1. [外部ステータスチェック](https://docs.gitlab.com/ee/user/project/merge_requests/status_checks.html)は規制業界にとって重要な機能です。変更は承認され、所定の期限内に本番にプッシュする必要があります。遅延が発生すると承認プロセスをやり直す必要があるかもしれません。
1. GitLab はプロジェクトとグループを持ち、プロジェクトはグループからポリシーを継承します。競合は GitLab ほど柔軟にポリシーを構造化できません。エンタープライズユーザーにとって重要な機能です。例として、グループレベルのランナーが挙げられます。
1. コンプライアンスパイプラインにより、GitLab ユーザーはコンプライアンスフレームワーク（PCI、HIPPA など）を選択でき、それらのポリシーが使われ、開発者はそれを無効化できません（RBAC のため）

## ティアごとの主要価値 {#key-value-by-tier}

### Free と Premium {#free-and-premium}

**なぜ DevSecOps に GitLab Free または Premium を選ぶのか？** セキュリティはすべての人にとって重要であり、私たちは完全にセキュアでコンプライアントな SDLC への障壁を下げることに尽力しています。そのために、Brakeman SAST スキャンと Secret Detection を Free に移行し、すべての製品ティアの開発者がソースコードを既知の脆弱性についてスキャンできるようにしました。

**Free / Premium の主要 DevSecOps 機能:**

- [静的アプリケーションセキュリティテスト](https://docs.gitlab.com/ee/user/application_security/sast/) - 静的コードを評価して潜在的なセキュリティ問題をチェック
- [Secret Detection](https://docs.gitlab.com/ee/user/application_security/secret_detection/) - シークレットや認証情報の漏洩を回避し、悪用される可能性を防止

### Ultimate {#ultimate}

**なぜ DevSecOps に GitLab Ultimate を選ぶのか？** エンタープライズレベルのアプリケーションセキュリティ機能で高度な DevOps 成熟度を達成。

- プロジェクト、グループ、インスタンスレベルでの脆弱性レポートと Security Dashboard による脆弱性管理は、SDLC のより早い段階でアプリケーションリスクへの可視性を提供し、修復ステータスへの可視性も提供します。
- [マージリクエストにおけるセキュリティ承認](https://docs.gitlab.com/ee/user/project/merge_requests/approvals/settings.html#security-approvals-in-merge-requests)
- [GitLab Secure](https://docs.gitlab.com/ee/user/application_security/)は、開発者が脆弱性を早期に発見・修正できるようにシフトレフトを支援します。多面的なスキャンには SAST、DAST、Container Scanning、Dependency Scanning、Secrets Detection、カバレッジガイド付きファズテスト、API ファズテスト、License Compliance チェックが含まれ、すべて GitLab マージリクエスト CI パイプライン内で行われ、結果はコードコミット時点で開発者に提供されます。脆弱性の発見項目は実行可能で、開発者がコードに取り組んでいる間に修復アドバイスを提供します。
- より多くのエンタープライズレベルのコンプライアンス制御

加えて、Ultimate のメリットを享受できます。

- エンタープライズ級の優先サポートには、24 時間 365 日のアップタイムサポート、専任 Customer Success Manager (CSM)、アップグレード支援が含まれます。
- CI パイプラインにセキュリティとコンプライアンスを組み込み。
- 知的財産の保護と、無料 Guest ユーザーへのアクセス。

**Ultimate の主要 DevSecOps 機能:**

- [動的アプリケーションセキュリティテスト](https://docs.gitlab.com/ee/user/application_security/dast/) - Review App を分析して潜在的なセキュリティ問題を特定
- [Dependency Scanning](https://docs.gitlab.com/ee/user/application_security/dependency_scanning/) - サードパーティ依存関係を評価して潜在的なセキュリティ問題を特定
- [Container Scanning](https://docs.gitlab.com/ee/user/application_security/container_scanning/) - Docker イメージを分析して潜在的なセキュリティ問題をチェック
- [Security Dashboard](https://docs.gitlab.com/ee/user/application_security/security_dashboard/) - プロジェクトのセキュリティステータスを可視化
- [脆弱性管理](/handbook/security/product-security/vulnerability-management/)
- [License Compliance](https://docs.gitlab.com/ee/user/compliance/license_scanning_of_cyclonedx_files/) - プロジェクトに含まれる新しいソフトウェアライセンスの存在を特定し、プロジェクト依存関係を追跡。特定ライセンスの組み込みを承認・拒否
- [Compliance Dashboard](https://docs.gitlab.com/ee/user/compliance/compliance_center/) - マージリクエストが承認されたか、誰が承認したかを確認

## 技術パートナーシップ {#technology-partnerships}

私たちは主要業界ベンダーと提携し、GitLab がお客様のニーズに対応し市場要件を満たす能力を拡張しています。

[スキャン結果を統合](https://docs.gitlab.com/ee/development/integrations/secure.html)し、GitLab Security Dashboard と GitLab CI パイプラインに統合した最初のパートナーの一つが [WhiteSource](https://www.mend.io/)です。

- [約 200 の追加言語](https://www.mend.io/blog/is-one-programming-language-more-secure/)にスキャン言語サポートを拡張し、より深い依存関係インサイトを提供します。
- [GitLab 内での WhiteSource の使い方](https://docs.mend.io/integrations/latest/mend-for-gitlab)と [その他](https://about.gitlab.com/blog/2020/01/14/whitesource-gitlab-security-integration/)について詳しく学びましょう。
- 始めるには [![GitLab と WhiteSource による依存関係スキャン](/images/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/youtube_social_icon_red-32x23.png) GitLab と WhiteSource による依存関係スキャン](https://www.youtube.com/watch?v=yJpE_ACt9og)をご覧ください。

技術パートナーの詳細な一覧は[セキュリティパートナーページ](https://about.gitlab.com/partners/technology-partners/#security)でご覧いただけます。

担当者やお客様がサードパーティ製品と GitLab との連携を希望している場合は、手順を案内している[パートナー統合ページ](https://about.gitlab.com/partners/technology-partners/integrate/)をご紹介ください。

## DevSecOps ソリューションの提案・販売 {#selling-the-devsecops-solution}

## 顧客向けスライド {#customer-facing-slides}

- [セキュリティ顧客向けプレゼンテーション](https://docs.google.com/presentation/d/1WHTyUDOMuSVK9uK7hhSIQ_JbeUbo7k5AW3D6WwBReOg/edit?usp=sharing)

## ディスカバリー質問 {#discovery-questions}

以下のディスカバリー質問は、現在 Secure／Protect 領域で GitLab を利用していない見込み客やお客様との対話を通じて、商談機会を発掘するためのものです。トピックや切り口ごとに分類されています。**すべてを尋ねようとせず、お客様に最も関連の深い質問だけを選んでください。**お客様のプロセスを深く掘り下げられるほど、GitLab の導入メリットをより具体的に示せるようになります。他にも有効な質問があればぜひ追加してください！

**方向性を探る初期ヒアリング: 課題はどこにあるか？**

アジャイルな DevOps ソフトウェア開発にアプリケーションセキュリティテストを組み込むのは容易ではなく、さまざまな課題が潜んでいます。まずは以下の 6 つの質問で特に関心や懸念の強い領域を探り、その後、下記にある各トピックの質問でさらに深掘りしてください。

1. セキュリティ脆弱性の発見 - セキュリティスキャンは反復型の速いコーディングスピードに追いつけていますか？セキュリティスキャン待ちでプロジェクトが止まる頻度はどの程度ですか？
2. コラボレーション／可視性 - 開発チームとセキュリティチームの間に摩擦はありますか？SDLC のあらゆる時点でセキュリティリスクを可視化できていますか？
3. 修復 - セキュリティチームが見つけた問題を開発チームが対応すべき作業へと落とし込み、完了したかどうかを追跡するのにどれだけの時間が奪われていますか？セキュリティ修復の進捗状況を素早く把握できますか？
4. DevOps 環境におけるリスク管理 - 現在、全コードの何 % をスキャンできていますか？攻撃者が侵入して横展開（ラテラルムーブメント）しやすい死角はありませんか？コード全体をスキャンしようとすると、現在よりどれだけコストが増えますか？
5. ポリシー自動化 - セキュリティ要件が開発プロセスに組み込まれ、セキュリティポリシーは自動適用されていますか？それとも、プロジェクトごとに毎回少しずつ異なるやり方でセキュリティ対策を行っていますか？
6. ツール - 貴社では短期的または長期的にアプリケーションセキュリティ強化への投資を行っていますか？明確な戦略やタイムラインはありますか？AppSec ツールを DevOps ツールチェーンへ統合する取り組みを進めていますか？

C レベル（経営層）と話す際は、ガバナンスと統制に関する課題を尋ねてください。

**1. セキュリティ脆弱性の発見**

- 脆弱性を見つける主な手段としてペネトレーションテストにどの程度頼っていますか？（頼っている場合は自動化が進んでいないサインであり、GitLab の標準搭載スキャンなら素早く自動化を始められます）
- DevOps プロセスの中で AppSec テストを自動化していますか？詳しくお聞かせいただけますか？
- 最も重視しているアプリケーションセキュリティスキャンは何ですか？（SAST、DAST、IAST、Dependency Scanning、Container Scanning、Secrets Detection、License Compliance、モバイルアプリテスト、ファズテストなど）多層防御のために複数種類のスキャンを実行できることに価値を感じますか？現在実施できていない場合、何が障壁になっていますか？
- 開発者自身が脆弱性を見つけて修正できるようにするため、どのような取り組みを行っていますか？スキャン結果は CI パイプライン上で確認できますか？
- コードが開発者の手を離れる前に、開発者自身でより多くの脆弱性を見つけて修正できるとしたら、どれほどの価値がありますか？
- 開発者支援のためにセキュリティ用の「スペルチェッカー」を使っている場合、どの程度効果が出ていますか？マージ後の静的テストでも依然として脆弱性が見つかっていますか？（それだけでは不十分であるという点がポイントです）

**2. コラボレーション／可視性**

- チーム間の非効率な引き継ぎやシステム横断での可視性の欠如、事前計画・検討の不足によってプロジェクトに遅れが出ていませんか？
- セキュリティツールの検出結果と、計画／開発ツールや課題管理ツールの間で情報を変換・照合するのに時間が奪われていませんか？
- セキュリティに対する責任と、実際に改善を実行できる権限・能力との間にギャップや軋轢はありませんか？
- 脆弱性の発見と管理においてセキュリティと開発の双方が参照できる単一の情報源があれば、プロセスをどれほど簡素化できるでしょうか？
- 脆弱性がコードのどこにあり、誰が作り込み、どのような対応（Issue 作成、却下、未解決）が取られ、修復がどこまで進んでいるかを、開発者とセキュリティの双方が簡単に追跡できますか？その情報を集めるのにどれくらい時間がかかっていますか？

**3. 修復の効率**

- 検出された脆弱性が、実際に修正できる開発者の手元に届くまでに何ステップかかっていますか？開発とセキュリティの間のやり取りにどれだけの時間が費やされていますか？
- コードを書いている最中に脆弱性が見つかれば、その場ですぐに開発者が修正できる割合は何 % くらいになると思いますか？その割合が増えれば、時間とコストの削減につながりますか？

**4. リスク管理**

- 主に OWASP Top 10 を懸念していますか？もしコード変更のたびに OWASP Top 10 を検出でき、過去の技術的負債ではなく「今まさに作り込んだ脆弱性」だけに開発者が集中できるようタスクを整理できるとしたらどうでしょうか？新たな技術的負債の蓄積を防ぎ、リスクを低減する助けになりますか？
- Critical や High の脆弱性の修復に注力していますか？Medium や Low の修復にはどの程度対応できていますか？実際の攻撃（エクスプロイト）の大半は中程度（Medium）のリスクの脆弱性を突いていることをご存じでしょうか？脆弱性が生まれたその場で開発者が発見・修正できるよう支援できるとしたらどうでしょうか？
- 現在、全コードの何 % をスキャンできていますか？攻撃者が侵入して横展開しやすい死角はありませんか？コード全体をスキャンしようとすると、どれだけの追加コストがかかりますか？
- コンテナ、オーケストレーター、マイクロサービス／API を利用している場合、それらの脆弱性スキャンや本番稼働中の監視はどのように行っていますか？
- 修復が必要と判定された脆弱性のうち、実際に修復されている割合は何 % ですか？また、どのくらいの期間で修復されていますか（平均修復時間）？
- 検出された脆弱性に開発者がどう対処したかを把握できますか？ライフサイクルのより早い段階で脆弱性とそのリスクを可視化できれば有益でしょうか？セキュリティ監査の効率化にも役立ちますか？
- セキュリティチームの業務時間のうち、脆弱性の追跡、トリアージ、修復完了の確認フォローにどれだけの時間が割かれていますか？

**5. ポリシー自動化**

- 自動化によってセキュリティ基準を強制できていますか？開発プロセスにセキュリティ要件が組み込まれ、ポリシーは自動適用されていますか？それともプロジェクトごとに毎回少しずつ異なるやり方で対策していますか？人手による介入がどの程度必要になっていますか？
- ポリシーの遵守状況や逸脱（ドリフト）・例外の評価はどの程度大変ですか？
- コンプライアンスは定期的に評価し、例外も見直す必要があります。厳しすぎるポリシーを機械的に自動化すると、かえってビジネス目標の達成を妨げ、現実的に運用できなくなるおそれがあるため、コンプライアンスと効率性のバランスをとることが重要です。
  - アクセス制御、レポート、変更ログは十分に可視化されていますか？
  - ポリシーの例外承認がどの程度の頻度で行われているか把握していますか？

**6. ツール**

- 現在いくつのセキュリティツールを使い分けていますか？（具体的にどのツールですか？）
- セキュリティツールを CI パイプラインに統合して自動実行していますか、それとも手動で実行していますか？連携部分は壊れやすくありませんか？複雑で時間がかかっていませんか？プロセスの更新頻度はどのくらいですか？新規プロジェクトへの設定にどれくらい手間がかかりますか？スキャンが一貫して適用されていることをどう担保していますか？セキュリティ連携の修正や保守のために、本来予定していた業務がどれくらいの頻度で中断されていますか？
- 現在お使いのセキュリティスキャンのうち、検出結果を開発者へ直接フィードバックできるものはどれですか？マージ前のフィーチャーブランチをスキャンできますか？該当するコード行やその脆弱性を作り込んだ開発者を特定できますか？脆弱性が見つかると作業チケット／Issue を自動起票できますか？
- CI パイプライン内でのセキュリティテスト自動化を全社規模へ拡大する際、壁や障害に直面したことはありませんか？
- AppSec ツールのコストはどの程度予測可能ですか？検出される脆弱性が増えたり、テスト対象のアプリが増えたりすると、コストも跳ね上がりますか？

## 想定される反論 {#potential-objections}

**既存ツールがあります。あなたのスキャンとどう比較しますか？**

 GitLab のスキャナーは実績のあるオープンソーススキャナーと独自スキャナーを組み合わせて使用しています。

脆弱性を見つけることは重要ですが、結果に対して何をするかも同じくらい重要です。検討してください。

- 開発者は、コードコミットごと、または少なくとも他とコードをマージする前に、自分が作成した脆弱性を見られますか？
- スキャンの発見項目は開発者のネイティブワークフロー内で実行可能ですか？
- プラグイン管理と互換性が継続的な懸念事項ですか？

また、これらのツールのコストはどのくらい予測可能ですか？ より多くの脆弱性を見つけたり、より多くのアプリをテストすると、コストが増えますか？ テストを増やすほど、実質的にペナルティを課される仕組みになっていますか？ DevOps が[マイクロサービス](https://about.gitlab.com/topics/microservices/)にアプリを分割し、より頻繁なパイプラインを実行することと、それはどう機能しますか？ 実際、Gartner はアプリセキュリティプログラムを安価にセットアップする方法に関するレポートで私たちを取り上げました（[7 Tips to Set Up an Application Security Program Without Breaking the Bank](https://www.gartner.com/document/3986206)）。

**Fortify、Veracode、Synopsys を使用している場合**

- スキャン時間はソフトウェアのイテレーションに追いついていますか、それともイテレーションを阻害していますか？
- すべてのコード変更をスキャンできますか？
- 発見項目の数に圧倒されていませんか？ すべてが修復されていますか？ そうでない場合、どのように優先順位付けし、どのくらい時間／労力が必要ですか？ もし開発者が、セキュリティと同じガイドラインを使って優先順位付けし、自身が作成した脆弱性を修正できたら？
- すべてのコードをスキャンする余裕がありますか？

**Snyk、WhiteSource、その他のポイントソリューションを使用している場合**

- API とコンテナをどのようにスキャンしていますか？ 本番中に監視できますか？
- すべてのコードをスキャンしていますか？ コミットごとに？ 開発者は修復に必要な情報をすべて持っていますか？

**GitHub Actions や Azure DevOps を使用している場合**

- すべてのプロジェクトでセキュリティスキャンをセットアップするのにどのくらいの労力が必要ですか？
- すべてのプロジェクト／パイプラインでセキュリティスキャンのポリシー／標準を強制することはどのくらい難しいですか？
- ロールベースの権限を管理することはどのくらい難しいですか？
- ガバナンス制御は必要なだけきめ細かいですか？
- 市場で使用されているすべてのツールにわたって、誰が何をいつどこで変更したかを可視化できますか？

**Ultimate のコスト差を正当化できません。**

NIST は 2002 年に[セキュリティをシフトレフトすることによるコスト削減](https://www.nist.gov/system/files/documents/director/planning/report02-3.pdf)を実証しました。現在どこまでシフトレフトしていますか？ 仮に、脆弱性の 50% が開発者によって発見可能で、その半分がコードが開発者の手から離れる前に修正できるとしたら、コストとリスクエクスポージャーにとってどんな価値がありますか？ 以下の潜在的なメリットを検討しましょう。

- 優先順位付け、精査、トリアージ、追跡すべき脆弱性が少なくなる
- 関連するリスクエクスポージャーを持つ脆弱性が少なくなる
- 後付けでセキュリティ欠陥を修正するためにビジネスイノベーションを止める必要が減る

他のアプリセキュリティツールのコストはどのくらい予測可能ですか？ より多くの脆弱性を見つけたり、より多くのアプリをテストすると、コストが増えますか？ テストを増やすほど、実質的にペナルティを課される仕組みになっていますか？ DevOps がアプリをマイクロサービスに分割し、より頻繁なパイプラインを実行することと、それはどう機能しますか？ 今後すべてのコード変更をスキャンする価値はどのくらいですか？ 時間の経過に伴う技術的負債への影響は？ 他のツールですべてのソフトウェア変更をスキャンするにはいくらかかりますか？

## 証跡 - 顧客 {#proof-points---customers}

### 引用とレビュー {#quotes-and-reviews}

GitLab のお客様 HERE は、GitLab を使ってシフトレフトした[体験を共有](https://www.here.com/learn/blog/shifting-security-left-in-the-here-platform)し、[GitLab Commit 2021](https://learn.gitlab.com/commit-2021/teaching-old-cicd-ne?lx=UqDHIY)でも講演しました。

GitLab のお客様 Arctic Engine は、GitLab のファズテストを使って未知の脆弱性を発見した[体験を共有](https://about.gitlab.com/blog/2020/08/19/arctic-engine-fuzz-testing-blog/)しています。

#### Gartner Peer Insights {#gartner-peer-insights}

*Gartner Peer Insights のレビューは、個々のエンドユーザーが自身の経験に基づいて述べた主観的な意見であり、Gartner またはその関連会社の見解を代表するものではありません。明らかな誤字は修正しています。*

「GitLab Application Security Testing は、ソースコードを分析して脆弱性を GitLab Security Dashboard に列挙します。Docker セットアップで簡単に構成できます。プロジェクト内で新しいマージリクエストが作成された直後に、完全な脆弱性レポートを表示します。コード内の潜在的なリスクを列挙するのに加え、Critical、High、Low、Medium といった重大度で脆弱性を優先順位付けし、チームが何を最初に計画・集中すべきかを把握できるようにします。」
>
> - Sr. Software Engineer, [Gartner Peer Insights Review](https://www.gartner.com/reviews/market/application-security-testing/vendor/gitlab/product/gitlab/review/view/1307149)

「[GitLab] のアプリケーションテスト機能は、アプリケーションの脆弱性スキャンに非常に役立ちます。複数のテストが利用可能です。私たちは主に、Docker コンテナ、依存関係、ソースコード、Web アプリケーションの脆弱性をスキャンするために使用しています。」
>
> - Native Android Application Developer, [Gartner Peer Insights Review](https://www.gartner.com/reviews/market/application-security-testing/vendor/gitlab/product/gitlab/review/view/1320427)

#### G2 {#g2}

- GitLab は [G2 Grid® for Static Application Security Testing (SAST)](https://www.g2.com/categories/static-application-security-testing-sast/)のリーダーです
- GitLab は [G2 Grid® for Dynamic Application Security Testing (DAST)](https://www.g2.com/categories/dynamic-application-security-testing-dast/)のリーダーです

### 顧客ケーススタディ {#customer-case-studies}

**[HackerOne](https://about.gitlab.com/customers/hackerone/)**

- **課題:** セキュリティを伴うスピード
- **ソリューション:** GitLab Ultimate
- **結果:** GitLab セキュリティで 5 倍のデプロイ速度

**[Glympse](https://about.gitlab.com/customers/glympse/)**

- **課題** 20 を超える異なるツールで構成された複雑な開発者技術スタックの保守と管理が困難。チームはアプリへのイノベーション出荷ではなく、ツール稼働の維持に週に数時間を費やしていた。
- **ソリューション:** GitLab Ultimate (SCM, CI, DevSecOps)
- **結果: 約 20 のツールを GitLab に統合し、セキュリティ監査担当者の経験上、他のどの企業よりも速くセキュリティ問題を是正。
- **販売セグメント:** SMB

**[BI Worldwide](https://about.gitlab.com/customers/bi_worldwide/)**

- **課題:** 何年も前に作成された大規模なレガシーコードベースを持っていた。手動テストとオンプレミスインフラへの手動デプロイを排除（または大幅に削減）したかった。
- **ソリューション:** GitLab Ultimate (SCM, CI, DevSecOps)
- **結果:** **1 日あたりのデプロイ回数が 10 倍** ツールチェーンを簡素化し、以前の Git ツールから GitLab に移行。GitLab への移行の結果、コラボレーションとリリースペースの即座の改善が見られた。
- **販売セグメント:** ミッドマーケット

**[Chorus](https://about.gitlab.com/customers/chorus/)**

- **課題:** Chorus の創業者は最初から GitLab を使ってツールを構築。
- **ソリューション:** GitLab Ultimate (SCM, CI, DevSecOps)
- **結果:** **6 週間の本番サイクルが 1 週間に短縮** SOC2 コンプライアンスの最近の監査中、監査担当者は、これまでに見た中で Chorus の監査プロセスが最速であり、その大部分が GitLab の機能によるものだと述べた。
- **販売セグメント:** SMB

### クロージングを支援するリファレンス {#references-to-help-you-close}

[紹介可能なセキュア顧客の SFDC レポート](https://gitlab.my.salesforce.com/a6l4M000000kDw2)注意: 営業チームメンバーはこのレポートにアクセスできるはずです。アクセスできない場合は、[顧客リファレンスチーム](/handbook/marketing/growth-marketing/growth-community-programs/)に支援を求めてください。

## 採用ガイド {#adoption-guide}

以下のセクションでは、CSM が機能の採用をリードするためのリソースを提供しますが、GitLab のステージとカテゴリーの採用に関心のある見込み客やお客様にも使用できます。

### プレイブックの手順 {#playbook-steps}

- 最初の 6 つのディスカバリー質問から始めて、さらに掘り下げる領域を特定します。

### 採用推奨 {#adoption-recommendation}

GitLab の DevSecOps ワークフローを採用する道筋は、お客様の現状によって複数あります。次の図は採用シーケンスとシナリオ間の関係を示しています。

![セキュアな導入パス](/images/handbook/customer-experience/adoption-path-secure.png "セキュアな導入パス")

この表は、採用すべきユースケース、製品ドキュメントへのリンク、ユースケースに対応するサブスクリプションティアを示します。

| 機能 / シナリオ                                  |    Free   |    Premium  | Ultimate | Product Analytics | 備考                      |
| --------------------------------------------------- | :-------: | :-------: | :------: | :---------------: | :------------------------- |
| GitLab Flow を採用                                   |     X     |      X    |    X     |                   |                            |
| Auto DevOps を試す／活用                           | *一部* | *一部* |    X     |                   |                            |
| CI による自動テスト                           |     X     |     X     |    X     |                   |    すべてのティアで SAST のみ                        |
| Review App                                          |     X     |     X     |    X     |                   | CI/CD パイプラインで DAST を実行するために必要 |
| [マージリクエスト承認フロー / ルール](https://docs.gitlab.com/ee/user/project/merge_requests/approvals/index.html)                 |           |     X     |    X     |   counts.merged_merge_requests_using_approval_rules            |                            |
| 保護環境                              |           |     X     |    X     |                   |                            |
| [Container Registry](https://docs.gitlab.com/ee/user/packages/container_registry/) |     X     |     X     |    X     |  container_registry_enabled |                            |
| [Package Registry](https://docs.gitlab.com/ee/user/packages/package_registry/) |     X     |     X     |    X     | counts_monthly.packages |                            |
| [SAST（静的アプリケーションセキュリティテスト）](https://docs.gitlab.com/ee/user/application_security/sast/)                              |     X     |     X     |    X     | user_sast_jobs                | |
| [Secret Detection](https://docs.gitlab.com/ee/user/application_security/secret_detection/)                                            |     X     |     X     |    X     | user_secret_detection_jobs    | |
| [DAST（動的アプリケーションセキュリティテスト）](https://docs.gitlab.com/ee/user/application_security/dast/)                             |           |           |    X     | user_dast_jobs                | |
| [Container Scanning](https://docs.gitlab.com/ee/user/application_security/container_scanning/)                                        |           |           |    X     | user_container_scanning_jobs  | |
| [Dependency Scanning](https://docs.gitlab.com/ee/user/application_security/dependency_scanning/)                                      |           |           |    X     | user_dependency_scanning_jobs | |
| [License Compliance](https://docs.gitlab.com/ee/user/compliance/license_scanning_of_cyclonedx_files/)                                                  |           |           |    X     | user_license_management_jobs  | |
| [API Fuzzing](https://docs.gitlab.com/ee/user/application_security/api_fuzzing/)                                                      |           |           |    X     | user_api_fuzzing_jobs, user_api_fuzzing_dnd_jobs（Self-Managed の場合） | |
| [Coverage Fuzzing](https://docs.gitlab.com/ee/user/application_security/coverage_fuzzing/)                                            |          |        |    X     | user_coverage_fuzzing_jobs    | |
| [セキュリティ承認](https://docs.gitlab.com/ee/user/application_security/#security-approvals-in-merge-requests)                      |           |           |    X     |                   |                            |

この表には、GitLab の自己管理型およびクラウド製品に関連する Free／コミュニティおよび有償ティアが含まれます。

- F/C = Free
- S/P = Premium
- G/U = Ultimate

### 追加のドキュメントリンク {#additional-documentation-links}

- [SCM と CI からセキュリティへ](https://docs.google.com/presentation/d/1Oq8znDkHrgGK5Xe5D23SdiRLt33OIJZ30OWCHNNDV14/edit?usp=sharing) *（GitLab 内部限定）*
- [GitLab セキュリティコンプライアンス制御](/handbook/security/security-assurance/security-compliance/sec-controls/)
- [GitLab セキュリティプラクティス](/handbook/security/)
- [セキュリティプランニング](/handbook/security/planning/)

### イネーブルメントとトレーニング {#enablement-and-training}

以下では、イネーブルメントとトレーニングの動画とコンテンツへのリンクを提供します。

- [セキュリティ監査への対応](https://www.youtube.com/watch?v=ziIJIec4w0g)
- [高速なアプリケーションセキュリティ](https://www.youtube.com/watch?v=VN6Z6qtlMjg)
- [パイプラインへのセキュリティ追加](https://www.youtube.com/watch?v=Fd5DhebtScg&t=3s)

### プロフェッショナルサービスの提供メニュー {#professional-service-offers}

GitLab はお客様やパートナー向けに[多様なパッケージ型およびカスタムサービス](https://about.gitlab.com/services/)を提供しています。本ソリューションに関連するサービスメニューは以下のとおりです。その他のサービスについては、[サービスカタログ一覧](https://about.gitlab.com/services/catalog/)をご覧ください。

- [DevOps Fundamentals Training](https://university.gitlab.com/courses/gitlab-devops-fundamentals)（DevOps ライフサイクルの全ステージ）
- [GitLab CI/CD トレーニング](https://university.gitlab.com/pages/ci-cd-training/)
- [統合サービス](https://about.gitlab.com/services/catalog/ )

## リソース {#resources}

### eBook: 次世代アプリケーションをセキュアにするためにすべての CISO が取るべき 10 のステップ {#ebook-ten-steps-every-ciso-should-take-to-secure-next-gen-applications}

- [登録が必要](https://lnkd.in/er8tjQg)
- [登録不要](https://drive.google.com/file/d/0B-ZpQfvLs-2AVFI5VmNybTBvWWttRWxENWpGVnlNbVBFODNZ/view?usp=sharing)

### サードパーティ商用スキャナーとの統合 {#integration-with-third-party-commercial-scanners}

- [WhiteSource](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/enablement/security-integrations-whitesource/)

### ブログ {#blogs}

- [アプリケーションセキュリティエンジニアが GitLab を使ってプロジェクトをセキュアにする方法](https://about.gitlab.com/blog/2020/07/07/secure-stage-for-appsec/)
- [外部 CI で GitLab セキュリティツールを活用する方法](https://docs.gitlab.com/ee/integration/jenkins.html)

### その他の DevSecOps 動画 {#other-devsecops-videos}

- [セキュリティデモの詳細](https://youtu.be/k4vEJnGYy84)
- [DevSecOps の成功には統合が鍵](https://about.gitlab.com/blog/2018/09/11/what-south-africa-taught-me-about-cybersecurity/)を参照

### クリックスルー & ライブデモ {#clickthrough--live-demos}

- [すべてのマーケティングクリックスルーデモ](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/demo/#click-throughs)
- [すべてのマーケティングライブデモ](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/demo/#live-instructions)

### ロードマップ {#roadmap}

- [Secure と Govern のロードマップ](https://docs.google.com/presentation/d/1XcOmwUvaSEYhj87dvHj05l3t-JuBEcLaFdhSEDvX4EY/edit#slide=id.g1364cbe562a_0_269)

## ソリューションアーキテクト向け技術リソース {#technical-resources-for-solution-architects}

お客様や見込み客には、使い慣れたスキャンツールの継続利用や既存ツールチェーンとの連携など、固有の要件があるケースが少なくありません。担当者やお客様がサードパーティ製品と GitLab との連携を希望している場合は、手順を案内している[パートナー統合ページ](https://about.gitlab.com/partners/technology-partners/integrate/)をご紹介ください。GitLab はあらゆるニーズを単一プラットフォームで満たせますが、移行を円滑に進めるための足がかりや、購入前の連携検証が求められることもよくあります。そのような場合は以下のリソースをお役立てください。
**注意:** GitLab が[公式に認定](https://about.gitlab.com/partners/technology-partners/)していないサードパーティ製品との連携サポートをユーザーに期待させてしまうような形で、これらの情報を利用しないでください。

- [OSS Review をデフォルトのライセンススキャナーとして使用](https://youtu.be/dNmH_kYJ34g)
- [GitLab と Sonarqube の統合](https://www.youtube.com/watch?time_continue=1&v=OItsDDzIP8g)

## バイヤーズジャーニー {#buyers-journey}

[バイヤーズジャーニーの主要アセットのインベントリ](https://docs.google.com/spreadsheets/d/15-yai90Ol7k4D2exHXqHXtFastR6FcE6HABD_GisAl8/edit#gid=0)
