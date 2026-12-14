---
owning-stage: "~group::Networking & Incident Management"
title: 'Kubernetes 上の HAProxy ADR 003：リリース構成'
description: "Kubernetes 上に存在する HAProxy のリリース、各リリースのサイズ設定、実行するクラスターとノードプール。"
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/haproxy_kubernetes/decisions/003_release_topology/"
upstream_sha: "01f835f06db20910292a19bbc4a918173612b28d"
lastmod: "2026-12-14T15:03:05Z"
translated_at: "2026-12-15T06:08:50+09:00"
translator: codex
stale: false
---

## 状況 {#status}

実装済みです。

## ステークホルダー {#stakeholders}

- Networking and Incident Management：分割と HPA の設定
- Fleet Management：統合クラスターのノードプールと、リリースに必要なクラスターの機能
- Delivery、特に release managers：カナリアのバックエンド、重み、`/chatops gitlab run canary` が Pod 上でも同じように動作すること
- Environments（kas）：独立した kas リリースとその猶予期間

## 背景 {#context}

各 `haproxy-main` VM は、すべてのフロントエンドを処理する 1 つの HAProxy プロセスを実行します。web、api、git-https のバックエンドには 80 と 443、ssh には 22、kas には 8150、ネットワーク内部のクライアントには 11443 を使用します。フロントエンドには、次の 3 つの違いがあります：

- クライアント：Cloudflare、runner managers、Gitaly、ジョブルーター。
- 負荷：TLS 終端は CPU に制約され、ssh パススルーと kas トンネルは接続数に制約されます。
- リロードの許容度：kas トンネルは最長 2 時間継続し、リロード後 `hard-stop-after 30m` を超えた古いプロセスに残るトンネルは切断されます。

すでに 2 つのフロントエンドが独自の経路を持っています：

- 11443 の内部ゲートウェイには独自の内部ロードバランサーがあり、Gitaly から Rails への API コールバックを処理します。プロセスは公開の 443 と共有しています。
- 8989 の ci-gateway には、ci-gateway ネットワーク内に独自の VM があります。クックブックでは、`haproxy-ci` は `ci-gateway.enabled` を有効にし、オリジンプル検証を無効にした `main` フレーバーです。

## 決定 {#decision}

プロトコルグループとアドレスごとに 1 つのリリースを作成します。各リリースには独自の `LoadBalancer` Service、ゾーンごとの Deployment（[ADR 004](004_zone_locality.md)）、30 分（`main-kas` は 60 分）の終了猶予期間を設定します。環境ごとに 8 つのリリースになります。

| リリース | ポート | PROXY プロトコル | 負荷 |
|---|---|---|---|
| `main-http` | 80、443 | なし | TLS、CPU に制約される |
| `main-ssh` | 22（altssh は 22 に転送） | Spectrum | TCP パススルー、接続数に制約される |
| `main-kas` | 8150 | Spectrum | 長時間継続するトンネル、接続数に制約される |
| `main-internal-http` | 80、443、11443、内部 LB | なし | TLS、CPU に制約される |
| `main-internal-kas` | 8150、内部 LB | なし | 長時間継続するトンネル、接続数に制約される |
| `registry` | 80、443 | なし | TLS、CPU に制約される |
| `pages` | 80、443 | なし | 443 の TCP パススルー、接続数に制約される |
| `ci` | 8989、ci-gateway ネットワーク内の内部 LB | なし | TLS、CPU に制約される |

### スケーリング {#scaling}

各ゾーンの Deployment は、CPU を指標とする HPA を持ちます。メモリは指標にしません。設定に `no-memory-trimming` があるため、接続数が数万になっても `malloc_trim` がプロセスを停止させず、その結果、RSS は接続数に追従せずピーク時の値で横ばいになります。接続数に制約されるリリースで CPU が負荷に追従しないとわかった場合は、次のステップとして KEDA を通じたセッション数のメトリクスを使用します（代替案を参照）。スケールダウンは緩やかに行います。15 分の安定化ウィンドウを設け、その後 5 分ごとに最大 10% の Pod を減らします。

各 Pod は `nbthread 4`、CPU リクエストは 3.3 とします。これにより、8 CPU のノード 1 台に DaemonSet とともに Pod を 2 つ配置できます。

リリースごとに、その負荷を処理できる最小 Pod 数を設定します。HPA が Pod を追加するのは、この最小数を超えて必要になった分だけです。パススルーロードバランサーが新しい Pod に振り分けるのは新規接続だけで、Cloudflare の接続は長時間継続します。このため、スケールアウトしても、すでに負荷が集中している Pod の負荷は下がりません。CPU 使用率の目標は 40% です。

外部ロードバランサーでは、各ノードに配置されている Pod 数に応じて重みを付けます。重み付けがなければ、Pod が 1 つでも 2 つでも、各ノードに同じ割合で新規接続が振り分けられます。内部ロードバランサーにはこの設定がありません。

| リリース | `gprd` のゾーンあたりの Pod 数 | Pod 数を決める要因 |
|---|---|---|
| `main-http` | 25 〜 40 | CPU |
| `main-ssh` | 4 以上 | gitlab-shell への接続に使用する送信元ポート数 |
| `main-kas` | 3 〜 10 | Pod を 1 つ失った場合の影響。CPU は制約になりません |
| `main-internal-http` | 2 〜 6 | CPU |
| `main-internal-kas` | 1 | 負荷を基準に設定していません |
| `registry` | 12 〜 20、ノードあたり 1 つ | CPU |
| `pages` | 4 〜 8、ノードあたり 1 つ | 接続数の急増 |
| `ci` | 12 〜 20 | 転送の急増。急増時に追加した Pod は進行中の転送を引き継ぎません |

### クラスター {#cluster}

Pod は、クラスター統合（[production-engineering#29065](https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/work_items/29065)）で作成した新しいリージョンクラスターで実行します。`gstg` では `gitlab-36dv2`、`gprd` では `gitlab-3okls` です。既存のリージョンクラスターはレガシーデータプレーンを使用しており、GKE は既存のクラスターをそのまま Dataplane V2 に切り替えられないため、統合では新しいクラスターを作成しました。

GKE クラスターの要件：

- **Standard モード**：専用ノードプール、Pod の sysctl、ノードローカルの Consul クライアント
- **Dataplane V2**、**GKE 1.36 以降**、**L4 ILB サブセット化**：マルチネットワークの `LoadBalancer` Service（[ADR 007](007_ci_network_placement.md)）
- pages と registry のアドレス引き継ぎ（[ADR 001](001_traffic_cutover.md)）中は、**Service で `externalIPs` を許可**します。現在は両クラスターで再び無効にしています

### ノードプール {#node-pools}

- ゾーンごとに 1 つの専用ノードプールを設け、他の専用プールと同じように taint とラベルを設定します。Pod がノードを必要とする前にすべてのゾーンにノードが存在するよう、最小ノード数は 1 とします。特定のゾーンに固定した Deployment の保留中の Pod がある場合、クラスターオートスケーラーがそのゾーンにノードを追加できるのは、プールがゾーン単位の場合だけです。`ci` リリースには専用のプールがあります（[ADR 007](007_ci_network_placement.md)）。
- マシンタイプは `gprd` と `gstg` の両方で `c4-standard-8` を使用します。フォールバック用のタイプはありません。
- プールの最大ノード数は、そのゾーンにあるすべてのリリースの HPA の最大 Pod 数に加え、ロールアウトに伴う追加の Pod も収容できる値にします。リストを更新するとすべての Deployment が一斉に再起動し、ドレイン中の Pod は最長 30 分間（`main-kas` は 60 分間）、CPU リクエスト分を確保し続けるためです。`gprd` の上限はゾーンあたり 75 ノードです。
- Pod はノードラベル `pool-generation` を使ってプールを選択します。マシンタイプ、sysctl の許可リスト、カーネル設定のいずれかを変更するときは、次の番号を付けた新しいプール一式を作成します。
- プールでは、`nf_conntrack_max` を 1048576 に設定します。各ノードは、そのノード上の Pod のすべての接続を追跡します。
- プールはクラスターの Pod アドレス範囲を使用します。HAProxy プール専用のセカンダリ範囲を設けると、バックエンドの許可リストで、クラスターの Pod 用 /16 ではなく、HAProxy Pod のみを含む範囲を指定できます。この範囲はプールで変更できません。これは実施しません。バックエンドの許可リストではクラスターの範囲を指定し、クラスターを移動する際はその作業を繰り返します（[ADR 001](001_traffic_cutover.md)）。`ci` Pod には、`ci-gateway` サブネットの Pod アドレス範囲に 2 つ目のアドレスがあります（[ADR 007](007_ci_network_placement.md)）。
- Pod には CPU リクエストを設定し、CPU 制限は設定しません。HAProxy のスレッドはノードの空いているコアを使用できます。
- PodDisruptionBudget は `maxUnavailable: 1` とします。これにより、Pod が 1 つのゾーンでも、ノードのドレイン時にその Pod を退避できます。`minAvailable: 1` は未決です。

## 影響 {#consequences}

- VM では 1 つのプロセスですべてのフロントエンドを処理していましたが、各リリースを互いに分離します。あるリリースの設定変更、ロールアウト、トラフィックの急増、スケールダウンは、他のリリースに影響しません。kas の Pod は、そのリリース自体に変更があったときだけ入れ替えます。ドレイン中のプロセスのトンネルを打ち切るまでの時間は、約 46 分でエージェント接続を終了する kas では 60 分、他のリリースでは 30 分です。ssh は独自の最小レプリカ数を持ちます。
- `main-internal-http` は、内部ロードバランサーの背後に配置する、オリジンプル検証を無効にした `main` 設定です。トラフィックがあるのは 11443 のみです。`main-http` は 11443 のバインドを持たず、Cloudflare のトラフィックのみを処理します。
- `main-internal-kas` は、Private Service Connect を経由するジョブルーターの Relay 経路用に、PROXY プロトコルを使用せず内部アドレスで稼働させる kas です。両方の環境で、PSC サービスアタッチメントのターゲットはリリースの転送ルールです（[ADR 001](001_traffic_cutover.md)）。Terraform がこの GKE オブジェクトを継続して参照するため、Service を安易に再作成しません。
- `ci` は `https_git_ci_gateway` フロントエンドだけで構成し、api、git-https、canary、packhorse のバックエンドと ci-gateway 証明書を使用します。VM 群のロードバランサーがこれらのホストに転送していたのは、常に 8989 だけでした。レンダリングされる `main` 設定の残りの部分にはトラフィックがないため、省略します。`ci` は ci-gateway ネットワーク内にあるため、独自のリリースとします（[ADR 007](007_ci_network_placement.md)）。
- ポートごとの切り替え（[ADR 001](001_traffic_cutover.md)）はリリースに対応します。各プロトコルグループには独自のアドレスがあり、Spectrum のオリジン切り替えはポート単位です。
- クックブックはすでに各フロントエンドを独自のテンプレートからレンダリングしているため、分割は既存の設定の境界に従います。
- `main` の Service とアドレスは 1 つから 5 つになり、VM ごとに 1 つのプロセスを実行する構成から、環境ごとに 24 の Deployment を実行する構成になります。kas のバックエンドは 1 つのリージョン ILB だけで、3 つの Deployment は同じサーバー一覧をレンダリングします。それでもゾーンごとのパターンに従い、すべてのリリースでドレインとスケーリングを同じ方法で行います。

## 検討した代替案 {#alternatives-considered}

### VM と同じく Pod ごとに 1 つのプロセスを実行する {#one-process-per-pod-as-on-the-vms}

そのまま移植する方式です。VM 群ごとに 1 つのリリース、ゾーンごとに 1 つの Deployment を設け、すべてのフロントエンドを 1 つのプロセスで実行します。オブジェクト数が少なく、現在の実行構成に最も近い方式です。フロントエンドのリロードの許容度とスケーリングの指標が大きく異なるため、1 つの HPA と 1 つのロールアウトスケジュールではどれにも十分対応できず、さらに Gitaly の書き込み経路が公開の 443 と同じプロセス内に置かれるため、却下しました。

### kas を 1 つのリージョン Deployment にする {#kas-as-one-regional-deployment}

kas のバックエンドは 1 つのリージョン ILB です。維持すべきゾーンの順序はなく、`topologySpreadConstraints` を持つ 1 つの Deployment で対応できます。他のすべてのリリースはゾーンごとであり、ドレインとスケーリングの方法が異なるリリースが 1 つあると、インシデント中に把握すべきことが増えるため、却下しました。

### リリースの前段に Ingress または Gateway を置く {#an-ingress-or-gateway-in-front-of-the-releases}

ホスト名とポートごとのルートを持つ 1 つの Gateway を置き、リリースをそのバックエンドにする方式です。HAProxy がすでに行っているルーティングのために HAProxy の前にプロキシのホップが増え、TCP フロントエンドには、両方のホップで PROXY プロトコルを通す `TCPRoute` が必要になるため、却下しました。リリースごとに `LoadBalancer` Service を設ければ、そのホップなしで同じ L4 ロードバランサーを使用できます。

### ロードバランサー専用のクラスターを設ける {#a-dedicated-load-balancer-cluster}

ロードバランサーに独自のクラスターを設けると、Pod と、その Pod を実行するクラスターの ILB 間の循環依存をなくせます。この循環依存は、統合によって canary と kas が同じクラスターに移動すると発生します。専用ノードプールですでに Pod をノード障害、プールのアップグレード、他のワークロードから分離しているため、却下しました。別のクラスターを設けても、追加で分離できるのはコントロールプレーンとクラスターネットワークだけです。保護できるのはゾーンクラスターのバックエンドへの経路だけで、そのインシデントではどちらの場合も canary と kas は停止します。また、VM 群を統合している間に、運用とアップグレードが必要なクラスターが 1 つ増えます。

### 最初からカスタムメトリクスを使用する {#custom-metrics-from-the-start}

接続数に制約されるリリースに対して、`haproxy_frontend_current_sessions` を指標とする KEDA スケーラーを使用する方式です。クラスターではすでに KEDA が稼働しています。`gprd` で CPU では不十分だと判明する前に、スケーリング経路にメトリクスへの依存を追加することになるため、却下しました。不十分だと判明した場合は、KEDA が次のステップです。
