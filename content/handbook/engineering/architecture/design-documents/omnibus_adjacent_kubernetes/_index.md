---
title: Omnibus-Adjacent Kubernetes
status: proposed
creation-date: "2026-02-09"
authors: [ "@Alexand" ]
coaches: [ "@WarheadsSE" ]
dris: [ "@Alexand", "cjwilburn", "@mbruemmer", "@mbursi" ]
owning-stage: "~devops::gitlab delivery"
participating-stages: []
# Hides this page in the left sidebar. Recommended so we don't pollute it.
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/omnibus_adjacent_kubernetes/
upstream_sha: be228760349beb5ac063e32579ee6507e09f8b6e
translated_at: "2026-11-24T21:19:28+00:00"
translator: claude
stale: false
lastmod: "2026-11-24T16:41:26-03:00"
---

<!--
Document statuses you can use:

- "proposed"
- "accepted"
- "ongoing"
- "implemented"
- "postponed"
- "rejected"

-->

<!-- Design Documents often contain forward-looking statements -->
<!-- vale gitlab.FutureTense = NO -->

{{< engineering/design-document-header >}}

## 概要

Omnibus-Adjacent Kubernetes（OAK）は、従来の Omnibus GitLab デプロイとクラウドネイティブ版 GitLab の間を橋渡しする移行期のアーキテクチャです。Self-Managed のお客様が、別インフラ上で稼働する Kubernetes クラスターと並行して GitLab Omnibus を運用できるようにすることで、完全なクラウドネイティブ構成へ移行しなくてもクラウドネイティブコンポーネント（シークレット管理用の OpenBao など）を活用できるようにします。

本設計ドキュメントはディスカバリーフェーズで得た検証結果を出発点としています。同フェーズでは、3 つの軽量 Kubernetes ディストリビューション（k3s、k0s、microk8s）を単一ノード上で Omnibus GitLab と統合できることを実証し、Kubernetes 上にデプロイした OpenBao（シークレット管理ソリューション）を Omnibus GitLab のシークレットマネージャー機能と連携させてエンドツーエンドの動作を確認しました。

OAK は [Segmentation 提案](../selfmanaged_segmentation/_index.md)に向けた足がかり（ステッピングストーン）として機能し、Early Self-Managed 層のお客様が Omnibus の運用上のシンプルさを保ちながら、クラウドネイティブコンポーネントを要する高度な機能を採用できるようにします。
あわせて、新機能をモジュール型サービスとして構築し、[Theseus プラットフォーム](/handbook/engineering/architecture/design-documents/theseus_platform_vision/)を通じてあらゆるデプロイターゲットへ届けるという標準方針も支えます。

**注記:** ディスカバリーフェーズで検証した同一ホスト同居構成は、[ADR-007](decisions/007_external_kubernetes_clusters_only.md) によって置き換えられました。OAK がサポートするのは Omnibus ホストの外部で稼働する Kubernetes クラスターのみです。Omnibus は Helm values の生成やクラスターネットワークへの NGINX バインドを行わず、高度なコンポーネントとの各接続において Omnibus 側の処理（設定、シークレット、NGINX コンポーネントプロキシ、内部通信の Omnibus 側）のみを担当します。また [ADR-008](decisions/008_no_omnibus_managed_data_stores.md) により、高度なコンポーネントのデータストアも Omnibus の外部へ分離されました。本ドキュメントにはこれら両方の決定が反映されています。

## 動機

### 課題の背景

GitLab のプロダクトロードマップには、クラウドネイティブ環境を前提に設計された高度な機能（ネイティブのシークレット管理など）が含まれています。しかし、Self-Managed のお客様の多くは、運用の複雑さやコスト、インフラ上の制約から、完全なクラウドネイティブ環境へすぐには移行できない状況にあります。そのため、アーキテクチャを全面刷新しない限りこれらの高度な機能を利用できないというギャップが生じています。

また Segmentation 提案においても、Early Self-Managed Advanced コンポーネントティアのお客様向けに移行期の提供形態が求められています。OAK は、Kubernetes クラスターと並行して Omnibus を稼働させられるようにすることでこの移行パスを提供し、クラウドネイティブコンポーネントの段階的な導入を可能にします。

### 目標

- **Self-Managed のお客様が高度な機能を利用できるようにする**: 完全なクラウドネイティブ構成を求めずに、クラウドネイティブな GitLab 機能（シークレット管理など）を利用できるようにします。
- **明確な移行パスを提供する**: 将来のクラウドネイティブ採用に向けた足がかりとして OAK を位置づけ、移行を検討するお客様の導入障壁を下げます。クラウドプロバイダーへ完全移行する前段階として、Omnibus のコアコンポーネントを OAK 構成で運用することも可能です。
- **運用パターンを確立する**: 今後の実装の指針となる、サービス間連携、ネットワーク設定、デプロイ手順の実証済みパターンを体系化・文書化します。
- **Segmentation 提案を支える**: 完全なクラウドネイティブデプロイを望まない Omnibus ユーザーに実用的なデプロイアーキテクチャを提供し、Early Self-Managed Advanced ティアの提供を実現します。

## 決定事項

- [ADR-001: Kubernetes ディストリビューションをパッケージ化・公認しない](./decisions/001_dont_package_or_bless_kubernetes_distros.md)
- [ADR-002: OAK のテストおよび統合のオーナーシップ](./decisions/002_oak_testing_and_integration_ownership.md)
- [ADR-003: Omnibus は Kubernetes サービスの公開方式に依存しない](./decisions/003_omnibus_agnostic_k8s_service_exposure.md)
- [ADR-004: OAK におけるマルチノード Omnibus サポート](decisions/004_multi_node_omnibus_support.md)
- [ADR-005: ゼロダウンタイムアップグレード](decisions/005_zero_downtime_upgrades.md)
- [ADR-006: OAK コンポーネント向けのデータベース準備を自動化しない](decisions/006_no_automated_database_preparation.md)
- [ADR-007: Omnibus ホスト外部の Kubernetes クラスターのみをサポートする](decisions/007_external_kubernetes_clusters_only.md)
- [ADR-008: Omnibus は高度なコンポーネントのデータストアを管理しない](decisions/008_no_omnibus_managed_data_stores.md)

## 提案

### アーキテクチャ概要

OAK は以下のコンポーネントで構成されます。

1. **Omnibus GitLab**: 1 台以上のホスト上で稼働し、コアとなる GitLab アプリケーション、PostgreSQL、Redis などのサービスを提供します。
2. **Kubernetes クラスター**: 専用ノードやマネージド Kubernetes サービスなどの別インフラ上で稼働し、クラウドネイティブコンポーネント向けのコンテナオーケストレーション基盤を提供します。Omnibus ホスト上でクラスターを稼働させる構成はサポート対象外です（[ADR-007](decisions/007_external_kubernetes_clusters_only.md)）。
   - ユーザーがデプロイおよび運用を担います。
3. **クラウドネイティブコンポーネント**: Kubernetes 上にデプロイされる OpenBao などのサービスであり、明確に定義された API を通じて Omnibus と連携します。
4. **外部データストア**: Omnibus デプロイの外部に配置される、クラウドネイティブコンポーネント用のデータストアです（[ADR-008](decisions/008_no_omnibus_managed_data_stores.md)）。
5. **プライベートネットワーク**: お客様が設計したプライベートネットワークを介して、Omnibus ホストとクラスターが相互に通信します。

### 検証済みの Kubernetes ディストリビューション

ディスカバリーフェーズの検証により、3 つの軽量 Kubernetes ディストリビューション（`k0s`、`k3s`、`microk8s`）がこの用途で動作することを確認しています。

各ディストリビューションの検証結果の詳細は、[OAK マイルストーン 1 のエピック](https://gitlab.com/groups/gitlab-com/gl-infra/software-delivery/-/work_items/30)を参照してください。

なお、ディスカバリーフェーズではこれらを Omnibus と同一ホスト上で検証しましたが、[ADR-007](decisions/007_external_kubernetes_clusters_only.md) 以降、これらが特別な位置づけを持つわけではありません。Omnibus ホストの外部で稼働する Kubernetes クラスターであれば種類を問わず利用でき、GitLab として特定のディストリビューションを同梱・推奨することもありません（[ADR-001](decisions/001_dont_package_or_bless_kubernetes_distros.md)）。

### サービス間連携パターン

高度なコンポーネントとの各接続においては、Omnibus 側とクラスター側がそれぞれの責務を分担します（[ADR-007](decisions/007_external_kubernetes_clusters_only.md)）。

1. **データストア**: 高度なコンポーネントは Omnibus 管理下の PostgreSQL や Redis ではなく、外部データストアを使用します（[ADR-008](decisions/008_no_omnibus_managed_data_stores.md)）。
2. **サービスへのアクセス**: Omnibus は Kubernetes サービスの公開方式に依存しません。NodePort、LoadBalancer IP、Gateway など、Omnibus ホストから対象サービスへ到達できるアドレス（IP、ホスト名、または `IP:port`）をユーザーが指定します。詳細は [ADR-003](./decisions/003_omnibus_agnostic_k8s_service_exposure.md) を参照してください。
3. **設定とシークレット**: コンポーネントを利用する Omnibus サービスは、`gitlab_rails['openbao']` のように各サービス自身の名前空間で設定します。Omnibus は自身が所有するシークレットのみを生成・保管し、コンポーネントと共有するシークレット値のエクスポートおよびインポートを行えます。
4. **NGINX コンポーネントプロキシ**: GitLab ホストを公開エントリーポイントとして一本化したい場合、Omnibus の NGINX が `nginx['component_proxy']` 設定に従って Runner などの外部クライアントからの通信を対象コンポーネントへ転送します。
5. **認証**: OpenBao などのサービスは、GitLab を ID プロバイダーとする OIDC/JWT 認証を使用します。

### ネットワークセキュリティモデル

- **クラスター自体を外部公開する必要はない**: NGINX コンポーネントプロキシを介して GitLab ホストを唯一の外部エントリーポイントとすることで、クラスターをプライベートな状態に保てます。希望する場合は、クラスター側からコンポーネントを直接公開する構成も選択できます。OAK はクラスター上で Gateway や Ingress コントローラーが稼働していることを前提としません。
- **ホスト間をまたぐ通信の保護**: Omnibus ホストとクラスター間のトラフィックは双方向でネットワークを経由するため、暗号化が必須です。Omnibus の各サービスはコンポーネントから必要とされる場合にのみプライベートネットワーク上でリッスンし、各コンポーネントのドキュメントに従ってトークンとファイアウォールルールを適用します。
- **Kubernetes API の外部公開は不要**: Kubernetes API サーバーを外部に公開する必要はありません。
- **TLS**: NGINX コンポーネントプロキシは、GitLab の証明書または [Let's Encrypt 証明書](https://docs.gitlab.com/omnibus/settings/ssl)に追加したホスト名を用いて、外部クライアント（OpenBao と通信する Runner など）の TLS を終端します。そのうえでクラスターへの通信を再暗号化し、デフォルトでアップストリーム証明書を検証します。

### マルチノード Omnibus サポート

OAK はマルチノード構成の Omnibus デプロイをサポートします。ネットワーク構成およびサービス公開の設定はお客様の責任範囲となります。Beta フェーズで予定している自動化機能と既存の Omnibus 設定を組み合わせることで、運用開始に必要な機能は一通りカバーされます。それを超える機能はスコープ外です。Omnibus が管理するのは自ノードのみであり、デプロイ内の他ノードの状態を把握・制御することはありません。

マルチノード Omnibus デプロイでは、既存の Omnibus ZDU 手順に沿ったゼロダウンタイムアップグレード（ZDU）が可能です。OAK における ZDU 戦略の詳細は [ADR-005: ゼロダウンタイムアップグレード](decisions/005_zero_downtime_upgrades.md)を参照してください。

マルチノード Omnibus サポートの詳細は [ADR-004: OAK でのマルチノード Omnibus サポート](decisions/004_multi_node_omnibus_support.md)を参照してください。

### オフラインインストール

OAK によって Omnibus レベルに新たなオフラインデプロイ要件が加わることはありません。[オフライン環境](https://docs.gitlab.com/topics/offline/)での Omnibus インストールおよび Helm チャートのオフラインインストールは、既存の仕組みですでにサポートされています。Omnibus と高度なコンポーネントが通信できるネットワークをお客様自身が設計するため、このシナリオに向けた Omnibus 側の改修は想定していません。

### FIPS コンプライアンス

OAK によって Omnibus レベルに新たな FIPS コンプライアンス要件が加わることはありません。Omnibus はすでに FIPS に対応しており、OAK の一環として Omnibus に新コンポーネントが追加されることもないためです。クラスター内にデプロイされる高度なコンポーネントおよびクラスター自体については、それぞれ独立して FIPS 要件を満たす必要があります。

### Kubernetes ツールの配布

OAK では `helm` や `kubectl` といった Kubernetes ツールの配布・管理は行いません。これらのツールのインストールと管理はお客様の責任範囲です。ツールの配布まで担うと Omnibus がオーケストレーションの役割に踏み込むことになり、本来のスコープから外れるためです。

### Helm の自動化レベル

OAK では Helm チャートのインストールを自動化せず、Omnibus による Helm values の生成も行いません（[ADR-007](decisions/007_external_kubernetes_clusters_only.md)）。お客様がチャートのドキュメントに従って values を記述し、手動でチャートをインストールします。`helm install` を自動化すると Omnibus がオーケストレーション層にまで拡大し、チャートのライフサイクル管理に対する暗黙のサポート義務が生じるため、いずれも本来のスコープ外としています。

### サイジングの指針

OAK 独自のサイジングガイドラインは設けません。Omnibus には既存のサイジング推奨事項がそのまま適用され、Kubernetes クラスター側はデプロイする高度なコンポーネントのリソース要件を満たすように設計します。クラスターとコンポーネント用データストアは別インフラ上で稼働するため、Omnibus とは切り離してサイジングを行います。

### モニタリングとロギング

OAK 環境のモニタリングとロギングは、既存のインフラパターンを用いてお客様側で管理します。Omnibus 側の変更は不要です。
既存の GitLab 設定と標準ツールを組み合わせることで、それぞれのインフラに合った構成を柔軟に設計できます。

**モニタリング**: Omnibus の既存の `prometheus['scrape_configs']` を活用して、高度なコンポーネントのメトリクスを集約できます。高度なコンポーネントは Prometheus 互換のメトリクスを公開しています（たとえば OpenBao は `/v1/sys/metrics` でメトリクスを公開します）。NodePort や LoadBalancer でメトリクスを外部公開して `prometheus['scrape_configs']` からスクレイプする方法と、Kubernetes ネイティブの仕組み（PodMonitor や Prometheus Operator）を使う方法のどちらも選択できます。

**ロギング**: GitLab にはすでにロギング機能が備わっています。ユーザーは自身のインフラ要件に応じ、ログ集約基盤（Filebeat、Fluent Bit、ELK、Loki など）を選択・構成します。Omnibus のログと Kubernetes Pod のログは、いずれも標準的なシッパー／エージェント構成（Kubernetes 側の DaemonSet、Omnibus VM 上のエージェントなど）で収集できます。

## Beta 実装の提案

チーム内での議論を踏まえ、以下に OAK の Beta 実装案を示します。Beta フェーズでは、単一ノード環境のお客様が高度なコンポーネントを導入できる実用最小限の製品（MVP）を確立することに注力しつつ、将来的なクラウドネイティブアーキテクチャへの移行を促すため、あえて一部の手順を手動のまま残します。

### Beta の目標

- **高度なコンポーネントの導入を実現する**: 単一ノードの Omnibus を利用するお客様が、高度なクラウドネイティブコンポーネント（シークレット管理用の OpenBao など）をデプロイして利用できるようにします。
- **運用パターンを検証する**: 実際のお客様環境を通じて、サービス間連携パターンとデプロイワークフローを検証します。
- **お客様のフィードバックを収集する**: セットアップ時の課題や、どの程度の自動化が求められているかを把握します。

### Beta のスコープ: 含まれるもの

#### 1. Omnibus 側の自動化

Omnibus は高度なコンポーネントとの**各接続における Omnibus 側**を担当し（[ADR-007](decisions/007_external_kubernetes_clusters_only.md)）、最初のコンポーネントで必要になったタイミングで各機能を実装します。

- **設定**: コンポーネントを利用する Omnibus サービスの名前空間に設定項目を用意します（`gitlab_rails['openbao']` や `gitlab_rails['orbit_*']` など）。
- **シークレット**: Omnibus が所有するシークレットを生成・保存し、コンポーネントと共有するシークレット値を `gitlab-ctl` コマンドでエクスポート／インポートできるようにします。
- **NGINX コンポーネントプロキシ**: `nginx['component_proxy']` エントリにより、外部クライアントからの通信を GitLab ホスト経由でクラスター内のコンポーネントへ転送します。
- **内部トラフィックの Omnibus 側**: GitLab サービスとコンポーネント間の双方向の内部通信において、Omnibus 側の処理を担います。

Omnibus は Helm values やその他の Kubernetes 設定を生成せず、自身の PostgreSQL や Redis をクラスターへ公開することもありません（[ADR-008](decisions/008_no_omnibus_managed_data_stores.md)）。

#### 2. デプロイワークフロー（手順）

Beta 実装では、手作業の負担を抑えつつ責務の分離を明確に保つ、以下の 3 ステップのワークフローを採用します。

**ステップ 1: ユーザーが Kubernetes クラスターとデータストアを用意する**

- マネージド Kubernetes サービスや専用ノード上のクラスターなど、Omnibus ホストの外部で稼働する Kubernetes クラスターを、Omnibus ホストから到達可能なプライベートネットワーク上に用意します。
- コンポーネントが必要とする外部データストアを用意します（[ADR-008](decisions/008_no_omnibus_managed_data_stores.md)）。
- ADR-001 で GitLab は Kubernetes ディストリビューションを配布しないと決定しているため、このステップは意図的に手動としています。

**ステップ 2: ユーザーが Helm チャートを手動でインストールする**

- コンポーネントおよびチャートのドキュメントに従って values を記述し、チャートをインストールします。
- 例: `helm install openbao gitlab/openbao -f openbao-values.yaml`
- このステップを意図的に手動としている理由は以下のとおりです。
  - 将来のクラウドネイティブ移行に不可欠な Helm の基本操作に慣れてもらうため
  - Omnibus 管理と Kubernetes 管理の境界を明確に保つため
  - 初期段階で Helm 自動化に対する暗黙のサポート義務が生じるのを避けるため（将来の自動化候補としては引き続き検討します）

**ステップ 3: ユーザーが Omnibus を再設定する**

- コンポーネントを利用する Omnibus サービス向けに `gitlab_rails['openbao']` などの設定を記述し、必要に応じて `nginx['component_proxy']` エントリを追加します。
- `gitlab-ctl reconfigure` を実行します。

#### 3. Beta におけるサービス間連携

Beta でのサービス間連携は以下のパターンに従います。

- **データストアへのアクセス**: 各コンポーネントは専用の外部データストアへ接続します。
- **GitLab からコンポーネントへの通信**: Rails および Sidekiq は、クラスターがプライベートネットワーク上に公開しているアドレス（呼び出し元サービスの設定で指定）宛てにコンポーネントを呼び出します。
- **外部クライアントからのアクセス**: Runner などの外部クライアントは、NGINX コンポーネントプロキシ経由、またはクラスターへの直接接続によってコンポーネントにアクセスします。Kubernetes 側でのサービス公開方式（NodePort、LoadBalancer、Gateway）に Omnibus は依存しません。
- **コンポーネントから GitLab への通信**: OIDC 認証などで GitLab へ折り返し通信する必要があるコンポーネント（OpenBao など）には、チャートの values で GitLab の URL を設定します。

##### アーキテクチャ図

```mermaid
graph TB
    subgraph omnibus["Omnibus GitLab hosts"]
        direction TB
        puma["Puma<br/>(Rails)"]
        sidekiq["Sidekiq"]
        nginx["NGINX<br/>(component proxy)"]
        postgres["PostgreSQL"]
        redis["Redis"]

        puma --> postgres
        puma --> redis
        sidekiq --> postgres
        sidekiq --> redis
    end

    subgraph k8s["Kubernetes cluster (separate infrastructure)"]
        direction TB
        subgraph pods["Kubernetes Pods"]
            openbao["OpenBao<br/>(Advanced Component)"]
            future["Future Advanced<br/>Components"]
        end

        subgraph services["Kubernetes Services"]
            openbao_svc["OpenBao Service<br/>(NodePort / LB / Gateway)"]
            future_svc["Future Services<br/>(NodePort / LB / Gateway)"]
        end

        openbao --> openbao_svc
        future --> future_svc
    end

    datastores["External data stores"]

    subgraph external["External Clients"]
        runner["GitLab Runner"]
        browser["Web Browser"]
        api["API Clients"]
    end

    runner -->|HTTPS| nginx
    browser -->|HTTPS| nginx
    api -->|HTTPS| nginx

    nginx -->|HTTPS, user-provided upstreams| openbao_svc
    nginx -->|HTTPS, user-provided upstreams| future_svc
    puma -->|private network| openbao_svc

    openbao --> datastores
    future --> datastores

    openbao -->|OIDC/API| nginx
    future -->|API| nginx

    style omnibus fill:#e8f4f8
    style k8s fill:#f0e8f8
    style pods fill:#fff0f0
    style services fill:#f0fff0
    style external fill:#fffacd
```

**アーキテクチャ上の主なポイント:**

- **分離されたインフラ**: Kubernetes クラスターは Omnibus ホストの外部で稼働します
- **エントリーポイントの一本化（任意）**: 外部クライアントは NGINX コンポーネントプロキシ経由でコンポーネントへアクセスできるため、クラスターを非公開のまま維持できます
- **外部データストア**: コンポーネントは Omnibus 管理下の PostgreSQL や Redis を使用しません
- **双方向通信**: 高度なコンポーネントから認証や API 呼び出しのために GitLab へ折り返し通信できます

#### 4. NGINX コンポーネントプロキシ

外部クライアントが GitLab ホスト経由でアクセスするコンポーネントごとに、`nginx['component_proxy']` エントリを追加します。`nginx['component_proxy_defaults']` に共通のデフォルト値が用意されているため、ほとんどのエントリではホスト名とアップストリームを指定するだけで済みます。

- `openbao.gitlab.example.com` のように、コンポーネント固有のホスト名で公開します。
- ユーザーが指定したアップストリーム（NodePort、LoadBalancer IP、Gateway など）へ、HTTP または gRPC（TLS の有無は選択可）で転送します。
- Omnibus の既存の証明書管理を用いて TLS を終端したうえでアップストリームへの通信を再暗号化し、デフォルトでアップストリームの証明書を検証します。
- 上書きできる設定キーはあらかじめ定められたリストに限定され、自由形式の NGINX スニペットは使用できません。

設計の詳細は [ADR-007](decisions/007_external_kubernetes_clusters_only.md) を参照してください。

#### 5. ドキュメントとサポート

Beta 向けドキュメントには以下を含めます。

- **ステップバイステップガイド**: OAK を使って各高度なコンポーネントを有効化する手順。
- **トラブルシューティングガイド**: よくある問題とデバッグ方法。
- **アーキテクチャ図**: サービス間連携パターンを示す構成図。
- **Helm チャートドキュメント**: 各高度なコンポーネントの公式 Helm チャートドキュメントへのリンク。

#### 6. オブジェクトストレージの要件

OAK にデプロイする高度なコンポーネントでは、性質に応じてストレージ要件が異なります。

- **ステートレスコンポーネント**（OpenBao など）: Omnibus デプロイ外部のデータベース（PostgreSQL、Redis）に状態を保存するため、追加のオブジェクトストレージは不要です。
- **ディスクを必要とするステートフルコンポーネント**: PostgreSQL や Redis に格納できる範囲を超えて永続ディスクストレージを必要とする高度なコンポーネントは、オブジェクトストレージを使用する必要があります。こうしたコンポーネントをデプロイする Omnibus 管理者は、通常ローカルディスクに保存されるデータをすべてオブジェクトストレージへ移行する必要があります。

**基本原則**: Kubernetes 上のコンポーネントはローカルディスクストレージに依存せず、以下のいずれかの方式をとる必要があります。

1. 外部の PostgreSQL または Redis に状態を保存する
2. ファイルベースのデータにはオブジェクトストレージ（S3 互換、GCS、Azure Blob Storage など）を使用する

これにより、将来にわたってコンポーネントのスケーリング、バックアップ、移行を適切に行えるようになります。データベース以外の永続データストレージを要する高度なコンポーネントを導入する際、Omnibus 管理者はオブジェクトストレージの採用を計画する必要があります。

### Beta のスコープ: 含まれないもの

以下の項目は Beta では明示的に見送り、将来のフェーズで検討します。

- **Helm インストールの自動化**: Omnibus が `helm install` コマンドを自動実行することはありません。ユーザーが手動で実行する必要があります。
- **エアギャップ環境へのデプロイ**: Beta ではサポート・検証の対象外であり、インターネット接続が必要です。
- **自動サービスディスカバリ**: サービスアドレスは `gitlab.rb` の設定値で静的に指定します。
- **相互 TLS（mTLS）**: Omnibus としては提供しません。クラスターからの通信に対して Omnibus 側で相互 TLS を終端する必要がある場合は、コンポーネント単位で個別に判断します。
- **Kubernetes ツールの配布**: Helm、kubectl などのツールはユーザー自身でインストールする必要があります。

### Beta の成功基準

以下の条件が満たされた時点で、Beta フェーズは成功と判断します。

1. **機能性**: 単一ノード環境のお客様が、OAK を用いて少なくとも 1 つの高度なコンポーネント（OpenBao）を正常にデプロイして利用できること。
2. **ドキュメント**: 以下のドキュメント成果物が作成・公開されていること。
   - **ランブック**: 外部クラスター上の OpenBao と連携する OAK のステップバイステップのデプロイガイド
   - **トラブルシューティングガイド**: よくある問題、エラーメッセージ、解決手順
   - **録画デモ**: エンドツーエンドのインストール手順（Kubernetes クラスター → OpenBao → Omnibus）を示す解説動画
3. **お客様のフィードバック**: セットアップ体験と自動化レベルについて、少なくとも 2 〜 5 社の Beta 利用顧客からフィードバックを得ていること。
4. **運用パターン**: サービス間連携パターンが検証され、文書化されていること。
5. **サポート体制の準備**: サポートチームに以下が共有されていること。
   - ランブックおよびトラブルシューティングガイド
   - 参照用の録画デモ
   - お客様からの質問に対応できるよう Beta 期間中に開催する 2 回の AMA（Ask Me Anything）セッション（必要に応じてオンデマンドでの追加開催にも柔軟に対応する）。
6. **セキュリティレビュー**: AppSec によるアーキテクチャおよび実装のレビューが完了していること。

### Beta から GA への移行

GA への道筋は現時点では固定していません。最初から固定的な GA スコープを確約するのではなく、フィードバック駆動のアプローチを採用しています。Beta を継続しながら実際の利用データを集め、GA 化が妥当かどうか、またどのような形で GA にすべきかを判断します。

#### Beta フィードバック期間

Beta は約 **6 ヶ月間**実施し、その間に以下を目指します。

- **少なくとも 5 社の Beta 利用顧客**からフィードバックを収集する。
- `gitlab.yml` 設定キーの計測（`oak['enabled']: true` となっているインスタンス数のカウントなど）を通じて導入状況を定量的に把握する。
- 公開 Issue を通じた意見募集や、CS およびパートナーユーザーへの Beta 案内によって定性的なフィードバックを収集する。

#### フィードバック期間終了時の判断基準

フィードバック期間の終了時点で、以下の観点に沿って評価します。

1. **十分なデータが集まったか？** 不十分な場合は、Beta 期間を延長する選択肢をとります。
2. **機能が好意的に受け入れられ、大きな改善は不要か？** → 追加の機能開発を行わず、そのまま Beta から GA へ切り替えます。見つかった「あれば望ましい（nice-to-have）」項目は今後の改善課題として扱います。
3. **GA 前に改善が必要か？** → その改善が GA の必須条件か、それとも先に GA へ切り替えたうえで将来の改善として扱えるかを判断します。
4. **ユーザーの利用が進まなかったか？** → GA に進むことなく Beta の段階で OAK を廃止する選択肢も残しておきます。これにより、需要が見込めない場合に無理なく機能を終了できる柔軟性を確保します。

#### GA 前のスコープ外項目

フィードバックによってニーズが裏付けられるまでは、追加の自動化やインフラ改修には意図的に**投資しません**。当初 GA の前提条件として想定していた以下の項目は、フィードバックデータが集まるまで保留とします。

- 自動化範囲の拡大（Helm インストールの自動化など）。
- Omnibus の既存機能を超える高度なエアギャップデプロイ対応。
- Kubernetes 関連ツールの配布。

これらは将来の改善候補として引き続き有効であり、お客様のフィードバックで需要が確認された場合に再検討します。

### Beta アプローチの根拠

Beta のアプローチは、相反する複数の要件のバランスをとったものです。

- **顧客体験**: NGINX コンポーネントプロキシやシークレット管理を含め、各接続の Omnibus 側を Omnibus 自身が担うため、お客様が NGINX 設定を手書きしたりシークレットを手作業でコピーしたりする必要がありません。
- **保守負担の抑制**: Helm のインストールを手動にとどめることで、継続的な保守を要する複雑な自動化機構の構築を回避できます。
- **学習機会の確保**: Helm の手動インストールを求めることで、お客様が Kubernetes の基礎を習得でき、将来のクラウドネイティブ移行に向けた準備につながります。
- **責務境界の明確化**: Omnibus 管理と Kubernetes 管理を切り分けることで、運用上の境界を明確に保ち、サポート対象範囲の肥大化を防ぎます。
- **フィードバックの収集**: 手動ステップを残しておくことで、どの部分の自動化が最も価値を生むかについてお客様から具体的なフィードバックを得やすくなります。

## 次のステップ

### 直近のアクション（設計ドキュメントフェーズ）

1. **ステークホルダー間の合意形成**: 本設計ドキュメントをテクニカルリーダー、Product Manager、Engineering Manager に提示し、未解決の論点について認識を揃えます。
2. **決定事項の文書化**: 各未解決事項に対する決定を新しい ADR として記録し、それに合わせて本設計ドキュメントを更新します。これは後続のフォローアップ MR で段階的に進めることができ、そうすることで作業を分割し、トピックごとに焦点を絞った議論が可能になります。
3. **詳細要件の策定**: 決定事項に基づき、実装フェーズ向けの詳細要件を作成します。
4. **アーキテクチャのブラッシュアップ**: ステークホルダーからのフィードバックと決定事項を踏まえてアーキテクチャを精緻化します。

### 実装フェーズ（設計ドキュメント承認後）

1. **Omnibus の自動化**: Beta 提案に記載のとおり、OAK セットアップ用の Omnibus 設定と自動化処理を実装します。
2. **NGINX コンポーネントプロキシ**: 最初のコンポーネントで必要になった時点で `nginx['component_proxy']` 設定を実装します。
3. **シークレットのエクスポート／インポート**: 最初のコンポーネントで必要になった時点で `gitlab-ctl` コマンドを実装します。
4. **ドキュメント整備**: OpenBao のドキュメントを拡充し、OAK でのデプロイ手順を案内します。
5. **テストと検証**: CI パイプラインによる自動テストを整備します。
6. **セキュリティレビュー**: AppSec によるアーキテクチャおよび実装のレビューを実施します。
7. **Beta リリース**: アーリーアダプター向けのベータ機能として OAK をリリースします。

## 参考資料

- [親エピック: Omnibus Adjacent Kubernetes（OAK）- Operate の実装](https://gitlab.com/groups/gitlab-com/gl-infra/software-delivery/-/work_items/22)
- [完了した調査フェーズ: マイルストーン 1](https://gitlab.com/groups/gitlab-com/gl-infra/software-delivery/-/work_items/30)
  - [k3s の調査 Issue](https://gitlab.com/gitlab-org/omnibus-gitlab/-/work_items/9525)
    - [k3s のドキュメント](https://docs.k3s.io/)
  - [k0s の調査 Issue](https://gitlab.com/gitlab-org/omnibus-gitlab/-/work_items/9526)
    - [k0s のドキュメント](https://docs.k0sproject.io/)
  - [microk8s の調査 Issue](https://gitlab.com/gitlab-org/omnibus-gitlab/-/work_items/9527)
    - [microk8s のドキュメント](https://canonical.com/microk8s)
- [設計ドキュメントフェーズのエピック](https://gitlab.com/groups/gitlab-com/gl-infra/software-delivery/-/work_items/33)
- [GitLab の Segmentation 提案](../selfmanaged_segmentation/_index.md)
