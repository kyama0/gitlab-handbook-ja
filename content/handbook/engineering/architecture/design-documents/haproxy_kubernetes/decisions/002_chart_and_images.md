---
owning-stage: "~group::Networking & Incident Management"
title: 'Kubernetes 上の HAProxy ADR 002：チャートとイメージ'
description: "Helm チャート、コンテナイメージ、およびコンテナ向けに変更する HAProxy の設定。"
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/haproxy_kubernetes/decisions/002_chart_and_images/"
upstream_sha: "c5e5dbe7c3202ba17deed4eaa1f9b5922e8a2240"
lastmod: "2026-12-10T14:36:00Z"
translated_at: "2026-12-11T11:35:28+00:00"
translator: codex
stale: false
---

## ステータス {#status}

実装済みです。

## ステークホルダー {#stakeholders}

- Networking and Incident Management：チャート、イメージ、
  サービス、設定の移植。3 つすべてのリポジトリの `CODEOWNERS` エントリに、
  このチームを指定しています。
- Fleet Management：チャートとサービスが従う規約

## 背景 {#context}

HAProxy の設定は、
[gitlab-haproxy クックブック](https://gitlab.com/gitlab-cookbooks/gitlab-haproxy)が
Chef ロールの JSON から生成します。ゾーンごとのバックエンドの順序、
`agent-check` 行を含むサーバー一覧、カナリアの重み、ACL とマップファイルを、
3 種類（main、registry、pages）と 3 つの環境にわたって生成します。
[Runner managers の移行](/handbook/engineering/architecture/design-documents/runner_managers_kubernetes/)では、
このようなワークロードのためのパターンを定義しました。

- グローバル、環境、シャード、クラスターの順で値を重ねる
  [argocd/apps](https://gitlab.com/gitlab-com/gl-infra/argocd/apps) サービス
- アップストリームのチャート、または要件を満たすアップストリームのチャートがない場合は
  [gl-infra/charts](https://gitlab.com/gitlab-com/gl-infra/charts) 内の
  チャート
- [gl-infra/ci-images](https://gitlab.com/gitlab-com/gl-infra/ci-images)
  でビルドし、Artifact Registry に公開する
  イメージ
- バージョン管理に Renovate を使用

## 決定 {#decision}

チャートは、gl-infra/charts 内の `gitlab/haproxy` です。その場所の他のチャートと同じように、
ops レジストリに公開します。チャート名、argocd/apps のパス、名前空間、ノードプールの
ラベルは `haproxy` です。`ci` リリースのプールには、`haproxy-ci` というラベルを付けます
（[ADR 007](007_ci_network_placement.md)）。メトリクスカタログのサービス名も `haproxy` です（[ADR 006](006_observability.md)）。

```mermaid
graph TB
    renovate["Renovate"]
    subgraph upstream ["Upstream images"]
        hub_haproxy["haproxy:3.0<br/>Docker Hub"]
        hub_busybox["busybox<br/>Docker Hub"]
        agent_src["gitlab-haproxy-agent"]
    end
    ci_images["ci-images"]
    ar["Artifact Registry"]

    charts["gl-infra/charts"]
    ops_reg["ops registry"]
    apps["argocd/apps<br/>config template, pools"]
    argocd["ArgoCD"]

    release["release<br/>Deployments per zone, Service"]

    hub_haproxy --> ci_images
    hub_busybox --> ci_images
    agent_src --> ci_images
    ci_images --> ar
    charts --> ops_reg
    ops_reg --> argocd
    apps --> argocd
    argocd --> release
    ar -.-> release
    renovate -.-> ci_images
    renovate -.-> charts
    renovate -.-> apps

    classDef new fill:#c8e6c9,stroke:#2e7d32,color:#1b3d1f
    class release new
```

### チャートが生成するもの {#what-the-chart-renders}

- ゾーンごとに、Deployment、CPU を指標とする HPA、PodDisruptionBudget を生成します。
- リリースごとに、1 つの `LoadBalancer` Service、PodMonitor、フリートの証明書の対象外となるホスト名用の cert-manager の Certificate（8 つのリリースに該当するものはありません）、マウントされた Secret の変更時に Pod をローリング更新する Reloader アノテーション、HTTP エラーページを生成します。
- サイドカーとしてエージェントを配置します。Renovate が更新できるよう、イメージタグは値として
  指定します。
- チェック用フロントエンドを無効にし、ロードバランサーの
  ヘルスチェックがそれを検知するのを待ってから、ソフトストップのために `SIGUSR1` を送る
  preStop フック。終了猶予期間は、`hard-stop-after 30m` をカバーします
  （[ADR 008](008_rollouts.md)）。

### 設定の配置場所 {#where-the-config-lives}

チャートは、`tpl` を通じて設定を 1 つの文字列として受け取ります。テンプレート
とパラメーターは argocd/apps の値です。クックブックの
テンプレートからセクションごとに移植し、VM の設定との差分を
比較しました。生成された設定は ConfigMap に書き込みます。Pod テンプレートのチェックサムアノテーションにより、設定変更はローリングデプロイになります（[ADR 008](008_rollouts.md)）。レビュー時には、MR 内の生成結果の差分を確認します。HAProxy が設定を受け付けない場合は起動プローブが失敗し、旧 Pod が引き続きトラフィックを処理する状態でロールアウトが停止します。

Cloudflare のオリジンプル CA は、公開 CA で、現在はクックブックのファイルです。
チャートに含め、設定用 ConfigMap に書き込みます。

### コンテナ向けに変更する設定 {#what-changes-in-the-config-for-a-container}

- VM で Chef が設定していた TCP の sysctl を、Pod の sysctl として設定します。対象は BBR 輻輳制御、`tcp_rmem`、`tcp_wmem`、`tcp_notsent_lowat`、`tcp_slow_start_after_idle`、および listen バックログ（`somaxconn`、`tcp_max_syn_backlog`）です。pages と registry は Cloudflare を経由しないクライアントにも対応しており、cubic とデフォルトのバッファーを使うと、低速なクライアントはさらに遅くなり、接続のリセットが増えます。HAProxy のノードプールは `net.*` の sysctl を許可します。
- `main-ssh` と `pages` は、`ip_local_port_range` を 10000 〜 65535 に設定します。この 2 つのリリースでは、バックエンドサーバーへの接続に使える送信元ポート数が上限を決めます。
- HAProxy のノードプールでは、`nf_conntrack_max` を 1048576 に設定します。各ノードは、そのノード上の Pod のすべての接続を追跡します（[ADR 003](003_release_topology.md)）。
- HAProxy は、`daemon` や `chroot` を使わずに非 root で実行し、IPv4
  のみにバインドします。VM はすべてのポートで IPv6 バインドを生成しますが、グローバル
  IPv6 アドレスがなく、すべてのバックエンドが IPv4 のため、現在それらのバインドには
  トラフィックがありません。Pages の IPv6 は、引き続き TCP プロキシ LB が処理し、
  IPv4 で Pod に接続します。
- `stats auth` と `stats admin` を削除します。stats ポートに到達できるのは
  クラスター内部のみであり、いずれにしても agent-check のコントロールプレーンが、
  次のチェック時に管理操作を上書きします。レジストリの
  `peers` セクションを削除します。VM はローカルノードだけでこれを生成するため、
  何もレプリケーションしていません。
- セッションのレート制限（`rate-limit sessions`）を撤廃します。これはプロセス単位の値で、VM の台数に合わせて設定していました。registry のクライアント単位の制限は維持します。
- `check_http`、`check_https`、`check_ssh` の監視用フロントエンドを、
  readiness probe と preStop のドレイン対象にします。kas の
  リリースには、`nbsrv(kas)` を見る新しい `check_kas` を追加します。VM のロード
  バランサーのチェックは `/-/available-http` を見ています。
- クックブック内の、効果のない設定を削除します。根拠は MR にあります。VM が一度も
  ネゴシエーションしていないバインド上の `tfo`、`kas` と `ssh` の
  フロントエンド内の未使用の `stick-table`、
  2 つ目の stats バインドです。

### イメージ {#images}

ci-images は 3 つのイメージをビルドします。他のフリートのイメージと同様に、Artifact Registry に
公開し、そこからプルします。

- `haproxy` は、公式の `haproxy:3.0` イメージに何も追加せずにラップします。
  公式イメージには Prometheus エクスポーター、Lua、OpenSSL が
  組み込まれており、preStop フック用の `socat` も含まれています。VM が
  3.0 LTS ブランチを使用しているため、Pod でも同じものを使用し、プラットフォームとバージョンを
  一度に変更しないようにします。3.0 には、リクエストログで使用する JSON ログのエンコード機能があります
  （[ADR 006](006_observability.md)）。`init-state` の導入は
  3.1 のため、startup probe には引き続き初期遅延が必要です
  （[ADR 008](008_rollouts.md)）。Renovate は、3.0 の範囲内でタグを更新します。
  後で 3.2 より新しいバージョンに移行する場合、`ssh` と `kas` のフロントエンドの名前変更が必要です。
  3.3 はフロントエンドとバックエンドが同じ名前であることを認めず、そのバックエンド
  名はダッシュボードと agent-check のキーに含まれています。公式
  イメージは Debian 上でビルドされており、VM の PPA ビルドよりも新しい OpenSSL を使用しています。
  `gstg` での TLS の比較で、その差を確認します。
- `gitlab-haproxy-agent` は、エージェントのプロジェクトが公開するイメージをラップし、
  サイドカーも Artifact Registry から取得するようにします。VM と同じ
  バイナリです。同じノード上の Consul クライアントとは、
  `localhost` ではなくノードのアドレスを通じて通信します。
- `haproxy-init` は、Pod の init コンテナ用イメージです。現在は、
  公式の `busybox` イメージに何も追加せずにラップしています。`ci`
  リリースは、その `ip` を使用して 2 つ目のインターフェースのルートを追加します
  （[ADR 007](007_ci_network_placement.md)）。

## 影響 {#consequences}

- クックブックのテンプレートを argocd/apps の値に段階的に
  移植し、両方のフリートが存在する間は、2 つの生成結果を行ごとに
  比較できます。
- 各リリースは、シャードの値に独自の設定テンプレートを持ちます。
  バックエンドプール、ホスト名、スレッド数、リソースは環境の
  値です。ログ形式と Cloudflare の範囲は、グローバルの値です。
  バックエンドの変更は、1 か所の編集ですべてのリリースに反映されます。
- 実行時に Docker Hub や `registry.gitlab.com` からプルすることはありません。
- クライアントアドレスの処理は、Pod から実際の送信元
  アドレスが見えることに依存します。80 と 443 では `CF-Connecting-IP` に基づく `set-src`、
  22 と 8150 では `expect-proxy` を使います。パススルー NLB の
  `externalTrafficPolicy: Local` によって、これを実現します。

## 検討した代替案 {#alternatives-considered}

### アップストリームの haproxytech/haproxy チャート {#upstream-haproxytechhaproxy-chart}

[haproxytech/haproxy チャート](https://github.com/haproxytech/helm-charts/tree/main/haproxy)は、
`config: |` の文字列から 1 つの HAProxy Deployment または DaemonSet を実行します。
マップファイル用の `includes`、`sidecarContainers`、`initContainers`、
`extraVolumes`、HPA または KEDA、PDB、`LoadBalancer` Service、
ServiceMonitor を備えています。私たちのものと同様に、設定を文字列で受け取ります。
生成する Kubernetes オブジェクトがリリースに合わないため、
採用しません。

- 1 つの Deployment と、その Deployment の Pod を選択する 1 つの Service を
  生成します。リリースには、1 つの Service の背後に、ゾーンごとに 1 つ、計 3 つの Deployment が
  必要です。
- サイドカーは、コンテナ仕様をそのまま値に貼り付け、リリースごとに繰り返し
  記載します。Renovate が更新できるイメージタグはありません。
- preStop のドレインシーケンスがありません。追加するには、別のチャートでチャートをラップする
  必要があり、その時点で、ラッパー自体がチャートになります。

### Docker Hub から公式イメージを直接取得 {#official-image-straight-from-docker-hub}

何もビルドする必要はありません。採用しない理由は、HPA やノードの
入れ替わりに伴うすべてのプルが Docker Hub の可用性とレート制限に依存し、Wiz が
イメージをスキャンせず、GKE のイメージストリーミングは Artifact Registry 内のイメージでしか
機能しないためです。ラップする場合は、小さな Dockerfile と、更新を維持するイメージがもう 1 つ
必要になります。

### エージェントのイメージを独自のレジストリから取得 {#agent-image-from-its-own-registry}

エージェントのプロジェクトは、goreleaser を通じて `registry.gitlab.com` に独自のイメージを
公開しています。そのままで動作します。他のすべての
ワークロードのイメージが Artifact Registry から取得され、argocd/apps の値も
それを前提としているため、採用しません。ci-images のラッパーなら、そのパターンに従えます。
