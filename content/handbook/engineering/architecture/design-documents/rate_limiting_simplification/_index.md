---
title: レート制限設定の簡素化
status: ongoing
creation-date: "2024-09-24"
authors: [ "@sarahwalker", "@donnaalexandra" ]
coaches: [ "@andrewn" ]
dris: [ "@donnaalexandra", "@sabrams", "@swiskow" ]
owning-stage: "~devops::platforms"
participating-stages: []
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/rate_limiting_simplification/
upstream_sha: 18de125bd3131a62f0a7026bc69c7de124fc6c8a
translated_at: "2026-06-20T13:23:21Z"
translator: claude
stale: false
lastmod: 2026-06-09T14:27:27+02:00
---

<!-- Design Documents often contain forward-looking statements -->
<!-- vale gitlab.FutureTense = NO -->

<!-- This renders the design document header on the detail page, so don't remove it-->
{{< engineering/design-document-header >}}

> **注:** フェーズ 2（アプリケーションレベルの統合）以降の技術設計は、[Unified Rate Limiting Architecture](../unified_rate_limiting/) 設計ドキュメントに詳述されています。本ドキュメントはハイレベルなロードマップとして位置づけられます。

## 概要

GitLab.com の進化に伴い、プラットフォームのセキュリティとパフォーマンスを高め、可用性とユーザー満足度を望ましい水準に保つため、これまで多くのレイヤーにレート制限やスロットリング対策を導入してきました。しかし、これらの対策は事後対応的に追加されたケースが多く、制限を定義・適用するための一貫した戦略がありませんでした。

この一貫性の欠如は、ユーザーの混乱やエンジニアの生産性低下を招くだけでなく、新しい制限を定義・実装する際の障壁にもなっています。本設計ドキュメントは、レート制限に関する透明性の高い戦略を導入することを目的としています。第 1 に可用性目標を達成するための妥当なポリシーをエンジニアが容易に導入できるようにし、第 2 にその制限内容をユーザーに対して透明性高く公開できるようにします。

[Cells](../cells/) の導入を契機に、今後あらゆるレイヤーにおけるレート制限の定義・管理方法を簡素化するべく、先を見据えた段階的なアプローチを進めています。

本ドキュメントでは、アプリケーションレベルの制限に焦点を当てた既存の[次世代レート制限アーキテクチャ](../rate_limiting/)を支える段階的なステップを定義し、さらにエッジネットワークの制限まで網羅できるよう拡張します。

## 動機

現在、[GitLab.com のレート制限](../../../infrastructure-platforms/rate-limiting/)は複数の場所に多種多様な方法で定義されており、お客様とチームメンバーの双方に多くの課題をもたらしています。

第 1 に、レート制限の設定箇所が分散しているため、あるリクエストにどの制限が適用されたのかを把握するのが困難です。これがユーザーの混乱を招き、サポートエンジニアや本番エンジニアリングチームの生産性を押し下げています。Cloudflare と GitLab アプリケーションのどこで上限に達したのかが必ずしも明確ではないため、適用された制限を特定するには複数のツールの調査やコードベースの精査が必要になることがあります。

第 2 に、既存制限の変更や新規制限の導入が難しく、可用性を守るためのポリシー策定が困難になっています。制限ごとに適用箇所が異なるため、ネームスペース／プロジェクト／ユーザー／お客様単位で制限値を変更する統一的な手段がありません。その結果、新サービスのデプロイ時に設定の不整合が生じて適用される制限がいっそうわかりにくくなったり、レート制限が一切設定されないままサービスがデプロイされたりすることがあります。サービスや API のリリース後にスロットリングを後付けすると、お客様に予期せぬ通信遮断を引き起こすリスクが伴います。

最後に、これまで一部の大規模 SaaS のお客様に対してレート制限のバイパスを個別に認めてきましたが、この運用はプラットフォームおよび該当のお客様双方のリスクを高めるうえ、長期的な管理も困難です。可用性を確実に保護しながらそうしたお客様の満足度も維持できるよう、バイパスではなく「より高い上限値」を柔軟に設定できる仕組みを実現したいと考えています。

GitLab.com が Cells アーキテクチャへ移行する今は、レート制限に関する信頼できる唯一の情報源（SSoT）を構築する絶好の機会です。長期的には、妥当なデフォルト値を備えつつ、必要に応じてネームスペース／プロジェクト／ユーザー／お客様単位でのカスタマイズも可能な一元的な設定基盤を目指します。これにより、文書化しやすく見つけやすい形でレート制限をユーザーに公開できるというメリットも得られます。

### 現在のレート制限設定方法

以下の図は、技術スタックの各レイヤーおよび各製品形態にわたって現在のレート制限管理がいかに複雑になっているかを示しています。

```mermaid
flowchart LR
    subgraph configuration mechanism

        config-mgmt[Terraform - config-mgmt]
        waf-module[Terraform - cloudflare-waf-rules module]

        chef-repo
        haproxy-cookbook

        hardcoded
        API
        app-settings[Application Settings]
        k8s-helmfiles
        vault

        manual
    end

    subgraph GitLab.com
        com-cloudflare[Cloudflare]
        com-haproxy[HAProxy]
        com-app[Application]
    end

    subgraph Dedicated
        d-cloudflare[Cloudflare]
        d-app[Application]
    end

    subgraph Self-Managed
        sm-app[Application]
    end

    subgraph Cells
        cell-cloudflare[Cloudflare]
        cell-app[Application]
    end

    %% ===================================
    %% GitLab.com Configuration Mechanisms
    %% ===================================

    %% Cloudflare
    config-mgmt --> com-cloudflare

    %% HAProxy
    chef-repo --> com-haproxy
    haproxy-cookbook --> com-haproxy

    %% Application
    hardcoded --> com-app
    API --> com-app
    app-settings --> com-app
    k8s-helmfiles --> com-app
    vault --> com-app
    vault --> k8s-helmfiles

    %% Documentation
    manual --> Documentation

    %% ===================================
    %% Self-Managed Configuration Mechanisms
    %% ===================================

    %% Application
    hardcoded --> sm-app
    API --> sm-app
    app-settings --> sm-app

    %% ===================================
    %% Dedicated Configuration Mechanisms
    %% ===================================

    %% Cloudflare
    waf-module --> d-cloudflare

    %% Application
    hardcoded --> d-app
    API --> d-app
    app-settings --> d-app

    %% ===================================
    %% Cells Configuration Mechanisms
    %% ===================================

    %% Cloudflare
    waf-module --> cell-cloudflare

    %% Application
    hardcoded --> cell-app
    API --> cell-app
    app-settings --> cell-app
```

### 技術ロードマップ

本イニシアチブでは、レート制限設定を管理しやすくし、「どこにどのレート制限が設定されているか」を調査する認知的負荷（上図参照）を減らすことで、GitLab のパフォーマンス、安定性、スケーラビリティを向上させることに注力します。これは Engineering と Support に共通する長年の課題であるため、設定管理を段階的に改善していくことで、より安定した堅牢な運用体制を築くことができます。

さらに、提案するアーキテクチャでは、チームメンバーとお客様の双方に複雑さと認知的負荷を強いるサイロ化した個別実装の乱立を避け、アプリケーション横断で一貫したレート制限を実現する単一の戦略的アプローチを推進します。

### 目標

GitLab エコシステム全体のレート制限を簡素化します。

- バージョン管理下でレート制限を設定できるようにする。
- 新しいレート制限を定義するためのプロセスを導入する。
- 新サービス向けの「デフォルト」レート制限セットを導入し、新サービスのデプロイ時に自動で制限が適用されるようにする。
- インシデント発生時などに本番エンジニアが制限値を迅速に微調整できるようにする。
- リクエストがどこで・なぜ制限されているのかをチームメンバーとお客様が把握できるよう透明性を高める。

#### 各フェーズの目標

- **フェーズ 1:** 制限および許可リスト（allow-listing）に関するインフラレベルのレート制限設定を 1 か所に集約する。
- **フェーズ 2:** アプリケーションレベルのレート制限設定を 1 か所に集約する。
- **フェーズ 3:** 設定管理と制限内容の公開を容易にするレート制限インターフェースを提供する。

### 非目標

- Cloudflare や Rack Attack、あるいはスロットリングサービス自体を再実装すること（本提案が目指すのは制限を集約・定義するための抽象化インターフェースであり、スロットラーそのものではありません）。

## 提案

GitLab の既存のレート制限アーキテクチャを改修してレート制限設定ファイルを外部から読み込めるようにし、その基盤が整った段階で、環境を横断して制限の設定・管理を簡素化するインターフェースを構築します。

### フェーズ 1: エッジネットワークとバイパス設定の簡素化

![フェーズ 1 バイパス設定の一元化イメージ](/images/handbook/engineering/architecture/design-documents/rate_limiting_simplification/phase-1-bypass.jpeg)

- **フェーズ 1.1: IP ベースのレート制限バイパスを 1 か所で管理する**
  - [バイパスヘッダーのロジック](https://gitlab.com/gitlab-cookbooks/gitlab-haproxy/-/blob/65f8adc65b62db74714bd53dd48a50f7d9cfede3/templates/default/frontends/https.erb#L49)を HAProxy から Cloudflare へ移行する。
  - Cloudflare のカスタムルールがサポートする[変換ルール（Transform Rules）](https://developers.cloudflare.com/rules/transform/)アクションを利用することで実現できる見込みである。
- **フェーズ 1.2: Cloudflare ルールへの設定ファイルの受け渡しをサポートする**
  - [Cloudflare ルール](https://ops.gitlab.net/gitlab-com/gl-infra/config-mgmt/-/blob/main/environments/gprd/cloudflare-rate-limits-waf-and-rules.tf)を [cloudflare-waf-rules](https://ops.gitlab.net/gitlab-com/gl-infra/terraform-modules/cloudflare/cloudflare-waf-rules/-/tree/main?ref_type=heads) Terraform モジュールを使用する構成へ移行する。
  - [terraform-vars](https://registry.terraform.io/providers/terraform-redhat/rhcs/latest/docs/guides/terraform-vars) を用いてこれらのルール設定を管理する。

### フェーズ 2: アプリケーションレベルの設定の簡素化

この段階では、[次世代レート制限アーキテクチャ](../rate_limiting/#framework-to-define-and-enforce-limits)で示されているフレームワークに基づき、構造化された形式で制限を定義する仕組みを導入し、既存のコードパスがそのフレームワークを通じて制限を適用するようにします。

- **RackAttack スロットルへの設定ファイルの受け渡しをサポートする**
  - 現在は一部が設定可能で、一部がハードコードされている [[ソース](https://gitlab.com/gitlab-org/gitlab/blob/master/lib/gitlab/rack_attack.rb#L85)]。
- **ApplicationRateLimiter スロットルへの設定ファイルの受け渡しをサポートする**
  - 現在は一部が Application Settings UI から、一部が API から設定可能であり、一部はハードコードされている [[ソース](https://gitlab.com/gitlab-org/gitlab/-/blob/master/lib/gitlab/application_rate_limiter.rb#L17)]。
- **すべてのアプリケーション制限に対して設定ファイルを渡せるようにする**
  - アプリケーション制限には 7 種類の実装が存在する（RackAttack と ApplicationRateLimiter を別々に数えた場合）。最終的にはこれらすべてを同一の設定メカニズムで管理できるようにする。
  - 制限実装の全一覧については[こちらのメモ](https://gitlab.com/gitlab-com/gl-infra/scalability/-/issues/3775#note_2121412201)（機密）を参照。
- **GitLab Rails アプリケーション外のサービスを横断した制限設定をサポートする**
  - [Runway](https://docs.runway.gitlab.com/) でデプロイされるサービスについては、標準化されたレート制限設定メカニズムをサポートするようにする。
    - Runway サービスのレート制限に関する Issue は[こちら](https://gitlab.com/gitlab-com/gl-infra/platform/runway/team/-/issues/28)を参照。
  - Runway 以外でデプロイされるサービスへの対応については追加調査が必要である。

```mermaid
flowchart LR
    style com-haproxy stroke-dasharray: 5 5

    subgraph configuration mechanism
        cf-config[tfvars]
        app-config[YAML config file]

        waf-module[Terraform - cloudflare-waf-rules module]

        chef-repo
        haproxy-cookbook

        API
        app-settings[Application Settings]

        manual
    end

    subgraph GitLab.com
        com-cloudflare[Cloudflare]
        com-haproxy[HAProxy]
        com-app[Application]
    end

    subgraph Dedicated
        d-cloudflare[Cloudflare]
        d-app[Application]
    end

    subgraph Self-Managed
        sm-app[Application]
    end

    subgraph Cells
        cell-cloudflare[Cloudflare]
        cell-app[Application]
    end

    %% config files
    cf-config --> waf-module
    app-config --> com-app
    app-config --> sm-app
    app-config --> d-app
    app-config --> cell-app

    API --> com-app
    API --> sm-app
    API --> d-app
    API --> cell-app

    %% Cloudflare
    waf-module --> com-cloudflare
    waf-module --> d-cloudflare
    waf-module --> cell-cloudflare

    %% HAProxy
    %% Still exists for Pages and Registry but isn't a priority
    chef-repo --> com-haproxy
    haproxy-cookbook --> com-haproxy

    %% Application Settings
    app-settings --> com-app
    app-settings --> sm-app
    app-settings --> d-app
    app-settings --> cell-app

    %% Documentation
    manual --> Documentation
```

### フェーズ 3: レート制限インターフェースの実装 {#phase-3-implement-a-rate-limit-interface}

GitLab.com および Cells の全領域にわたってレート制限を設定するためのレート制限インターフェースを構築します。このインターフェース自体は制限の実行（スロットリング）を担いませんが（スロットリングは引き続き Cloudflare やアプリケーション側で行われます）、制限の統合カタログとして機能するとともに、ネームスペース単位で制限値をオーバーライドする仕組みを提供します。信頼できる唯一の情報源（SSoT）として機能させるため、新しく追加されるスロットルはすべてデフォルト値とともにこのカタログへ登録する必要があります。これらのデフォルト制限がアプリケーション内に実装される場合、カタログ上の値がそのまま Self-Managed 向けパッケージの初期設定値として出荷されます。

レート制限の SSoT では、下位システムへルールを反映する具体的な仕組みに依存しない、抽象化された形式でレート制限ルールとしきい値を定義することに主眼を置きます。たとえば、エンドポイントや HTTPS といったトランスポート層の表現を直接記述するのではなく、GitLab のドメイン観点（お客様、Organization、Cell、機能など）からレート制限を定義する明確なスキーマ付きの YAML ファイルなどが考えられます。そして CI ワークフローと補助スクリプトを用いて、この定義を Cloudflare や GitLab アプリケーション（さらには将来採用される新技術）向けの設定へと変換します。

実際の運用フローのイメージは以下のとおりです。

1. レート制限の SSoT に新しいルールがマージされ、新しいバージョンが生成される。
1. 自動化処理によって、対象リポジトリのレート制限設定を更新する MR が自動作成される。
1. MR がマージされると、Cloudflare 向け設定または GitLab アプリケーションへの読み込みを通じて新しい制限が適用される。
1. CI ワークフローが実行され、ドキュメント内のレート制限しきい値の記載が自動的に解析・更新される。

**注:** 最初の 2 フェーズを進めるなかで得られる知見に応じて、この実装の詳細は変更される可能性があります。

```mermaid
flowchart LR
    style com-haproxy stroke-dasharray: 5 5
    style chef-repo stroke-dasharray: 5 5
    style haproxy-cookbook stroke-dasharray: 5 5

    subgraph configuration mechanism
        chef-repo
        haproxy-cookbook

        ssot[Rate Limiting SSOT]

        cf-config[tfvars]
        waf-module[Terraform - cloudflare-waf-rules module]

        subgraph app-config-mechanisms[Application configuration]
            app-config[YAML config file]
            API
            app-settings[Application Settings]
        end
    end

    subgraph platforms[All GitLab Platforms]
        com-cloudflare[Cloudflare]
        subgraph com-app[Application]
            com-rl-ss[Rate Limit Satellite Service]
        end
    end

    subgraph com[GitLab.com]
        com-haproxy[HAProxy]
    end
    %% single source of truth
    ssot -- CI workflow --> cf-config
    ssot -- CI workflow --> app-config

    %% config files
    cf-config --> waf-module
    app-config-mechanisms --> com-app

    %% Cloudflare
    waf-module --> com-cloudflare

    %% HAProxy
    %% Still exists for Pages and Registry but isn't a priority
    chef-repo ----> com-haproxy
    haproxy-cookbook ----> com-haproxy

    %% Documentation
    platforms -- CI workflow --> Documentation
```

## 長所と短所

### 長所

- 制限の定義が 1 か所に集約されるため、レート制限の新規作成や変更が効率化される。
- カタログからドキュメントへ自動出力して公開できる。カタログの変更がそのままドキュメントに反映されるため、更新作業が効率化され、最新の情報が保たれてユーザーに対する透明性が高まる。
- スロットリング機能そのものを書き直す必要がなく、プロダクトの各レイヤーでレート制限をかける多層防御モデルを維持できる。
- ネームスペース／プロジェクト／ユーザー／お客様単位でレート制限をカスタマイズできる仕組みを構築できる。
- お客様がどの制限に引っかかっているのかをサポートチームが特定しやすくなる道が開ける。すべての制限が 1 か所で定義されていれば、リクエストを制限したルールの識別子をアプリケーション側から返すようにできるためである。

### 短所

- 現時点では、アプリケーション内のすべてのレート制限設定が API 経由で公開されているわけではない。アプリケーション側の改修を実装するため、プロダクト／バックエンドエンジニアとの連携が必要になる。

## 考慮事項

### スコープは既存の GitLab.com と Cells のどちらか？

両方です！改善を進める期間中、既存の GitLab.com と Cells アーキテクチャは並行して稼働する可能性が高いため、今回構築する仕組みはその両方でレート制限管理を簡素化できるものでなければなりません。将来に向けた改善だけにスコープを限定することは避けます。

レート制限設定の改善を Cells 全体で機能させるには、お客様、Organization、ネームスペースといったアクター単位での設定をサポートする改善が不可欠です。

### Cloudflare レート制限の設定

GitLab.com、Cells、Dedicated はいずれもネットワークエッジで Cloudflare を利用しています。GitLab.com の設定を改修して [Cloudflare WAF Rules Terraform モジュール](https://gitlab.com/gitlab-com/gl-infra/terraform-modules/cloudflare/cloudflare-waf-rules)を使う形に揃えることができます。このモジュールは拡張性を考慮して構築されているため、これを活用して設定を簡素化することで、早期の成果（クイックウィン）と本コンセプトの概念実証（PoC）を同時に実現できます。

### アプリケーションのレート制限設定

アプリケーション内部のレート制限設定はやや難易度が高くなります。現在、これらの制限は Rails アプリケーション内で設定されており、API を備えているものもあればそうでないものもあります。今後は API 経由か設定ファイル経由かを問わず、すべての制限を統一された方式で設定・管理するよう徹底する必要があります。次世代レート制限アーキテクチャの設計ドキュメントで示されている[フレームワーク](../rate_limiting/#framework-to-define-and-enforce-limits)を実装することが、この方向性を進める助けになります。

### レート制限の公開

GitLab.com へのリクエストに適用されるすべてのレート制限を一元的な SSoT 上で YAML として宣言する大きな利点の 1 つは、その YAML を解析してドキュメントやハンドブックへ公開し、ユーザーに対する透明性を高められることです。さらに副次的なメリットとして、サービス側の設定変更に伴ってドキュメントが自動更新されるため、手作業で更新を公開する手間も省けます。

### 機密扱いのレート制限

レート制限インターフェースを実装してルールやしきい値をドキュメントに公開する際、バイパス設定や悪意あるアクターからの防御ルールなどについては、一部の設定を [SAFE](../../../../legal/safe-framework/) に保つ仕組みを導入する必要があります。こうしたルールにはお客様の IP アドレスや防御対象としている攻撃の具体的な特徴が含まれることがあり、機密情報として扱う必要があるためです。

### 新しいサービス

GitLab.com に新サービスが追加される際、レート制限がないまま構築されてしまい、後からユーザーに影響を与えずに制限を追加するのが難しくなるケースがあります。今後作成されるすべての新サービスは、レート制限インターフェースにも必ず登録するようにします。これを本番準備レビュー（Production Readiness check）のステップに組み込み、新サービス向けの推奨デフォルト制限値を設定します。

### Runway

[Runway](https://docs.runway.gitlab.com/guides/onboarding/) は、メインの GitLab コードベース外のプロジェクトをエンジニアが効率的にデプロイできるようにする基盤です。今回構築する仕組みでは、Runway でサービスが作成された際に自動でレート制限が設定されるよう、Runway との連携方法を考慮する必要があります。

### Self-Managed

GitLab アプリケーションに加える改善はすべて Self-Managed インスタンスでも動作する必要があります。アプリケーション制限が設定ファイルをサポートするよう改修されれば、Self-Managed のお客様もその改善の恩恵を受けられるようになります。

### Dedicated

Cells アーキテクチャは Dedicated のツール群を基盤としており、Cloudflare WAF モジュールを活用する改善を進めることで、Dedicated における改善を支える土台も同時に整います。

### Cloud Connector

[Cloud Connector](../../../infrastructure-platforms/rate-limiting/#cloud-connector) のレート制限は、AI ベンダーの上限など水平スケールできないリソースの消費を抑制するために Cloudflare 上で設定されています。エッジネットワーク設定を簡素化するフェーズ 1 の一環として、Cloud Connector のレート制限も改善対象に含める必要があります。

## 代替案

本設計ドキュメントの提案フェーズでは多くの有意義な議論が交わされました。提案本体に含めるとスコープクリープを招くおそれがあるものの、将来の参考として記録しておく価値がある検討事項を以下にまとめます。

### HAProxy と Cloudflare の比較

GitLab.com、Dedicated、Cells のすべてで共通して使用されているのは Cloudflare です。したがって、既存の設定を HAProxy から Cloudflare へ集約することに注力すれば、現行の構成を即座に改善できます。

注: Pages や Registry など一部のサービスは Cloudflare を経由していないため、引き続き HAProxy に依存しています。

### Cloudflare Workers を用いたレート制限サービスの構築

[HTTP Routing Service](../cells/http_routing_service/) はアプリケーションを認識できると考えられたため、レート制限の実装を配置する候補として検討されました。しかし、HTTP Router（Cloudflare Worker）はヘッダーとパスを読み取ってルーティング先を判定する仕組みであり、既存の Cloudflare 構成以上の判断材料を持っているわけではないため、現行のレート制限アーキテクチャを上回るメリットは得られません。

### Cell 単位のレート制限

Cell ごとにレート制限を設ける案も出ましたが、これは持続可能な解決策にはなりません。たとえば、あるお客様の要望に応じて特定の Cell のレート制限しきい値を引き上げた場合、後日そのお客様が別の Cell へ移動した際に設定の引き継ぎが漏れたり、古い設定が残ったりするおそれがあります。そのため、レート制限設定を Cell 単位に紐づける方針は採用しません。

代わりに、Organization、プロジェクト、またはネームスペース単位でのレート制限に注力する必要があります。

なお、[Cells 向けの HTTP Router 設定](https://gitlab.com/groups/gitlab-org/-/epics/12775)により、既存の GitLab.com の Cloudflare ルールはすべての Cell に対して自動的に適用されます。

#### Cell リファレンスアーキテクチャ

1 つの Cell のリファレンスアーキテクチャ（規模）は現行の GitLab.com プラットフォーム全体よりも小さくなる見込みであるため、キャパシティの縮小に合わせて最大レート制限値を見直すことも検討する必要があります。

### URL への Organization ID の付与

今回の初期提案のスコープ外ですが、将来考えられる改善案として URL のクエリパラメーターに Organization ID を含める方法があります。これが実現すれば、アプリケーション側のレート制限として実装する代わりに、Cloudflare レイヤーで Organization 単位のレート制限を適用できるようになります。

### アプリケーションからの認証・認可の切り出し

さらに将来を見据えた構想として、認証（AuthN）と認可（AuthZ）を GitLab アプリケーションから独立したサービスとして切り出す案も挙げられました。これが実現すれば、クォータ管理やレート制限サービスをその同梱機能または補助サービスとして実装できます。さらに API ゲートウェイ（HAProxy や最新のクラウドネイティブゲートウェイ）と認証サービスを組み合わせることで、後続の GitLab アプリケーション本体にリクエストが到達する前のゲートウェイ層で、きめ細かなレート制限を適用できるようになります。
