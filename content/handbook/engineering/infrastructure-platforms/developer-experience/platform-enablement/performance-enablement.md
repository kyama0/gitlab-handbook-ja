---
title: "Developer Experience: Platform Enablement / Performance Enablement"
description: "Performance Enablement チームは、GitLab の各チームが自分たちのコードについて、実際の負荷に耐えられるかを確認するためのツールを担当しています。"
upstream_path: "/handbook/engineering/infrastructure-platforms/developer-experience/platform-enablement/performance-enablement/"
upstream_sha: "75f4d1c53f36d399155837ac3b381b21e6a1b486"
lastmod: "2026-12-01T14:23:17Z"
translated_at: "2026-12-04T23:36:33+00:00"
translator: codex
stale: false
---

## ミッション {#mission}

私たちはすべてのチームが、自分たちのコードが実際の負荷に耐えられるかどうかを、お客様が問題に気づく前に自ら確認できるよう支援します。

## 私たちの担当範囲 {#what-we-own}

Performance Enablement は、各チームが自分たちのコードが実際の負荷に耐えられるかを確認するためのツールを担当しています。[GitLab Performance Tool (GPT)](https://gitlab.com/gitlab-org/quality/performance)、MR パイプラインで使う [Component Performance Tool (CPT)](https://gitlab.com/gitlab-org/quality/component-performance-testing)、ブラウザ側で使う [SiteSpeed](https://gitlab.com/gitlab-org/quality/performance-sitespeed)、[xk6-git](https://gitlab.com/gitlab-org/quality/quality-engineering/xk6-git)、そしてこれらにテストデータを供給する[データシーダー](https://gitlab.com/gitlab-org/quality/data-seeder)です。他のチームのテストを代行することはありません。各チームが自分たちでテストするためのツールとノウハウを提供します。

モジュール化されたサービスでは、こうした支援がさらに重要になります。新しいサービスは今後多数登場し、そのすべてに、リリース前にパフォーマンスを裏付けるデータが必要です。そのために毎回私たちがテストを実施するのであれば、私たちがボトルネックになります。各チームが自分たちでデータを用意できれば、規模が拡大しても対応できます。

## ビジョン {#vision}

パフォーマンステストを各チームが最後に付け足すのではなく、標準の開発手順に組み込みます。各チームがテスト、しきい値、裏付けとなるデータに責任を持ち、対処が間に合う段階で結果を得られるようにします。

[Theseus](/handbook/engineering/architecture/design-documents/theseus_platform_vision/)では、パフォーマンスの検証を次のように組み込みます。

- [Fairway](/handbook/engineering/infrastructure-platforms/developer-experience/platform-enablement/deployment-interfaces/)により各サービスの構成が共通化されるため、どのサービスにも同じ方法でパフォーマンステストを組み込めます。
- [Caproni](https://gitlab.com/gitlab-org/caproni)のパフォーマンス検証用の構成を使えば、より大規模な GitLab をローカルで実行でき、チームはプッシュする前にテストできます。
- ノート PC ではリソースが足りないときは、[Hangar](/handbook/engineering/infrastructure-platforms/developer-experience/platform-enablement/deployment-environments/)でテストします。
- MR での自動パフォーマンスチェックも、エージェントが書いたコードを信頼できるか確かめる手段の 1 つです。

## 私たちが目指す姿 {#north-star}

すべてのモジュール化された機能を、担当チームが私たちのツールで自ら作成したパフォーマンスプロファイルとともにリリースします。プロファイルには次の 4 項目を含めます。

- ベースラインと、それを用いた MR でのリグレッションチェック
- 最低限必要なリソース量
- スケーリング曲線
- パフォーマンスが低下したときの既知の挙動

次の指標で進捗を追跡します。

| 指標 | 指標からわかること |
|---------|------------------|
| 私たちのツールを使い、CI にパフォーマンスのベースラインを設定したモジュール化機能 | ツールの導入がチームに広がっているか |
| サイジングプロファイルを公開しているモジュール化機能 | 各チームが、自分たちの機能がどのようにスケールするかを把握しているか |
| 新しく参加したチームが作業を始めてから最初の結果を得るまでの時間 | チームにどれだけ早く結果を届けられるか |
| 私たちの直接の支援を受けず、ドキュメントだけでオンボーディングを完了したチーム | 私たちの活動が、各チームの自立を支えているか、それとも作業の代行になっているか |

## 原則 {#principles}

1. **個別のプロジェクトを超えて、テーマに責任を持ちます。** プロジェクトには終わりがありますが、パフォーマンスへの取り組みは続きます。
1. **テストに使うツールを提供します。** 各チームが PM など、お客様に近い人の意見を取り入れてしきい値を決め、自分たちのテストに責任を持ちます。私たちはそれを容易にします。
1. **チームの自発的な導入を促します。** 導入を義務付ける必要がないほど、チームが使いたくなるツールを作ります。
1. **初めから汎用性を考えて設計します。** 最初のチームを直接支援するのは構いませんが、成果物として提供するのは再利用できるものです。
1. 対象チームを明確にして、**四半期ごとに価値を届けます**。

パフォーマンスは、各チームがリリースするものについて責任を負う品質と信頼性の一部です。チームはパフォーマンス基準を守り、既知のリグレッションを残したままリリースするくらいなら、リリース範囲を縮小します。エラーバジェットを導入したチームは、それを使い切ったら、信頼性が回復するまで機能開発を一時停止します。

## 責任の範囲 {#boundaries}

| 私たちが担当すること | 私たちが支援すること | 私たちの担当外 |
|--------|-----------|--------------|
| パフォーマンスツール（k6 拡張、CPT、GPT、SiteSpeed、xk6-git、データシーダー） | オンボーディング、ペア作業、ドキュメント、例の提供 | 他のチームのテスト、結果、トリアージ、承認 |
| モジュール化機能のサイジングとスケーリングの手法 | [PREP](/handbook/engineering/infrastructure-platforms/production/prep/)におけるパフォーマンスとスケーラビリティに関する助言 | Developer Experience が開発したという理由だけで従来のツールを引き受けること |
| ベースライン、MR チェック、データ生成の共通パターン | 各チームが自らパフォーマンスを裏付けるデータを用意すること | 汎用テストツール |

## 私たちの協業先 {#who-we-work-with}

- **現在の協業先**は Orbit、Artifact Central（旧 Artifact Registry）、GATE です。
- **次の協業先**は、他のサービスからのリクエストに応えることを主な役割とするサービスです。こうしたサービスでは、サービス間の負荷が重要になります。
- **フロントエンドチーム**とは SiteSpeed を通じて協業します。

## 私たちが行わないこと {#what-we-dont-do}

- 念のためにあらゆる組み合わせを実行する、際限のないテストマトリックスの運用。
- ステージングや GitLab.com での負荷テスト。これらは共有環境であり、負荷テストを実施するとすべての利用者に影響します。
- 私たちはモジュール化されたサービスに注力します。それらのサービスを支える場合を除き、モノリスのパフォーマンスに関する作業の優先度は低くなります。

## チームメンバー {#team-members}

{{< team-by-manager-slug manager="mkomor1" team="Performance Enablement(.*)" >}}

## 今四半期の重点事項（FY27 Q4） {#current-focus-fy27-q4}

私たちのツールは GitLab の変化に追いついていません。GPT は GraphQL や新しいエンドポイントの多くをカバーしておらず、テストデータは本番の実態に合わなくなり、CPT はまだベータ版です。今四半期はこうした基盤を立て直します。現在の GitLab に対するテストのカバレッジを確認し、より適切なテストで検出できたはずの最近の本番環境の問題を調べ、テストデータを本番の実態に近づけます。問題は見つけた時点で修正します。進捗は [&482](https://gitlab.com/groups/gitlab-org/quality/-/epics/482)で追跡しています。

## 今後の方向性（FY28） {#direction-fy28}

- **CPT のベータ期間を終了**し、より多くのチームに利用を広げます。
- Caproni と Hangar の環境で**本番に近いデータと負荷**を使い、各チームが実際の規模でテストできるようにします。
- **早期警告**のシグナルとレポートを通じて、お客様が気づく前にリグレッションを検出します。
- 各チームと直接協力して優れた実例を示し、ツールの**導入**を促します。

## 主要プロジェクト {#primary-projects}

| 名前 | 説明 |
| :---: | :--- |
| [GitLab Performance Tool (GPT)](https://gitlab.com/gitlab-org/quality/performance) | 任意の GitLab インスタンスでパフォーマンステストを実行します。 |
| [Component Performance Tool (CPT)](https://gitlab.com/gitlab-org/quality/component-performance-testing) | コンテナと自動テストを使って、MR パイプライン内を含むさまざまな場面で個々のコンポーネントのパフォーマンスを測定します。 |
| [SiteSpeed](https://gitlab.com/gitlab-org/quality/performance-sitespeed) | GitLab の各環境でブラウザ上のフロントエンドパフォーマンスを測定する [SiteSpeed](https://www.sitespeed.io/)のラッパーです。 |
| [xk6-git](https://gitlab.com/gitlab-org/quality/quality-engineering/xk6-git) | Git 操作の負荷テストに使用する k6 拡張です。 |
| [GitLab Verify Playbook](https://gitlab.com/gitlab-org/quality/quality-engineering/gitlab-verify-playbook) | デプロイや再構成の後で GitLab インスタンスが稼働し、機能していることを確認する実験的なツールです。 |

## すべてのプロジェクト {#all-projects}

| 名前 | 説明 |
| :---: | :--- |
| [データシーダー](https://gitlab.com/gitlab-org/quality/data-seeder) | GitLab インスタンスに本番に近いデータを投入し、大規模な本番インスタンスに近い条件でテストできるようにします。 |
| [Performance Test Data](https://gitlab.com/gitlab-org/quality/performance-data) | GitLab Performance Tool 用の LFS データリポジトリです。 |
| [Performance Docker Images](https://gitlab.com/gitlab-org/quality/performance-images) | GitLab のパフォーマンステスト用の Docker ビルダーとレジストリです。 |

## 私たちとの協働方法 {#working-with-us}

新機能のパフォーマンステストについて支援を依頼するには、支援リクエスト用テンプレートを使って [GPT プロジェクト](https://gitlab.com/gitlab-org/quality/performance/-/issues)に Issue を作成してください。個別の質問は Slack でお問い合わせください。

支援の依頼には優先度に応じて対応します。

- **緊急（即時対応）**：お客様に影響する本番インシデント、またはリリースを妨げるプラットフォーム全体の停止。
- **高（2 営業日）**：プラットフォーム全般のバグ、または必要な機能の不足。
- **標準（1 週間）**：使い方に関する質問、シャドウイング、結果の解釈に関する支援、その他の一般的な質問。

優先度が標準の依頼を出す前に、プロジェクトのドキュメントを確認してください。

| 項目 | リンク |
|------|-------|
| **Slack** | [`#g_performance_enablement`](https://gitlab.slack.com/archives/C081476PPAM) |
| **GitLab のチームハンドル** | [`@gl-dx/performance-enablement`](https://gitlab.com/gl-dx/performance-enablement) |
| **チームのボード** | [エピックボード](https://gitlab.com/groups/gitlab-org/-/epic_boards/2079993) \| [Issue ボード（担当者別）](https://gitlab.com/groups/gitlab-org/-/boards/8955771) \| [Issue ボード（ステータス別）](https://gitlab.com/groups/gitlab-org/-/boards/9759214) |
| **最近作成された項目** | [Issue](https://gitlab.com/groups/gitlab-org/-/issues/?sort=created_date&state=opened&label_name%5B%5D=group%3A%3Aperformance%20enablement&first_page_size=100) \| [エピック](https://gitlab.com/groups/gitlab-org/-/epics?sort=created_date&state=opened&label_name%5B%5D=group%3A%3Aperformance%20enablement&first_page_size=100) |
| **サービスとコンポーネントの担当範囲** | [Performance Enablement の担当範囲](https://docs.google.com/spreadsheets/d/1529zsP-rdml_pI7pfCHwBTzHzXjV38sun4F8N57GTLw/edit?gid=0#gid=0) |

## 私たちの働き方 {#how-we-work}

私たちは作業に合った進め方を選びます。ペア作業や設計の議論、互いに行き詰まりを解消する作業は、通話のほうが早く進むことがよくあります。誰でも経緯を追えるように、進捗や決定事項は Issue に記録します。他のチームとは、私たちのプロジェクトの Issue トラッカーを使った非同期のやり取りを基本としています。定例のチームミーティングのほか、各エンジニアと Engineering Manager の 1 対 1 のミーティングも行います。

各四半期の作業は [Platform Enablement の四半期エピック](https://gitlab.com/groups/gitlab-org/quality/-/epics/468)に集約します。ツールの継続的なサポートは[定常業務のエピック](https://gitlab.com/groups/gitlab-org/quality/-/epics/469)で追跡しています。
