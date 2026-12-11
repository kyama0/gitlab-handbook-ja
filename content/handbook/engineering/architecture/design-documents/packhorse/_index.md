---
title: "Packhorse"
description: "リクエストの集約と packfile のキャッシュによって Gitaly の負荷を軽減する Git フェッチプロキシ、Packhorse のアーキテクチャとデプロイ設計。"
status: ongoing
creation-date: "2026-09-04"
authors: [ "@divya_gitlab"]
coaches: [ ]
dris: ["@sdhanak", "@divya_gitlab", "@eric.p.ju"]
owning-stage: "~devops::tenant scale"
participating-stages: []
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/packhorse/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
lastmod: "2026-12-10T09:39:35Z"
translated_at: "2026-12-12T08:35:47+09:00"
translator: codex
stale: false
---

<!-- vale gitlab_base.FutureTense = NO -->

{{< engineering/design-document-header >}}

## 概要 {#summary}

Packhorse は `git-upload-pack` 用のリードスルーキャッシュです。Git クライアントと上流の GitLab インスタンスとの間に配置され、同じ `(repo, wants, haves, depth, done)` の組み合わせが最近フェッチされていれば、シャロークローンへのレスポンスをローカルディスクのキャッシュまたはオブジェクトストレージから返します。

Packhorse は [Next Gen Git](https://gitlab.com/groups/gitlab-org/-/epics/22711) の取り組みの一つです。提供に向けた進捗は、[dotCom](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/2019)、[Self-Managed](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/2119)、[Dedicated](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/2082) の 3 つのエピックで追跡しています。

このドキュメントは、Packhorse のアーキテクチャと GitLab の 3 つの提供形態へのデプロイ方法を一か所にまとめたものです。

## 背景 {#motivation}

CI パイプラインは数百ものジョブに分かれ、それらのジョブが数秒以内に同じリポジトリをクローンします。すべてのジョブが Gitaly に到達し、Gitaly は直前のジョブから変わっていない入力に基づいてパックを計算し直します。

Packhorse は次の 3 つの方法でこの問題に対処します。

1. 同時に発生した同一のフェッチを、上流への 1 回のフェッチにまとめます。最初のリクエストでフェッチし、残りはそのレスポンスを待ちます。
2. 上流からのフェッチが完了すると、その結果を、内容から決まるキーで格納します。以降は同じキーのリクエストに、上流に問い合わせずローカルディスクから応答します。
3. Git プロトコル v2 では、フェッチに対してサーバーがパックそのものの代わりに URL を返せます。Packhorse はキャッシュしたパックを一度だけオブジェクトストレージにアップロードし、次回以降のフェッチには署名付きリンクと空のパックを返します。クライアントはバケットから直接ダウンロードします。packfile URI のサポートを通知しなかったクライアントには、`git-upload-pack` のレスポンスで packfile を直接返します。

### 目標 {#goals}

- キャッシュ可能なシャローフェッチが CI から繰り返されることによる上流の負荷を軽減します。
- どの構成でも、上流がそのリポジトリについて受け入れた資格情報に対してのみ、キャッシュにヒットしたデータを返します。

### 対象外と制約 {#non-goals-and-limitations}

Packhorse がすべての Git ワークロードをキャッシュするわけではありません。現在のデプロイ対象は CI のシャローフェッチです。デフォルトでキャッシュできる深さは 1〜30 コミットです。運用者は `packhorse.maxDepth` で上限を引き上げられます。サポートされる最大値は 100 です。チャートの values スキーマは 1〜100 以外の値を拒否し、Packhorse も起動時に改めて拒否するため、設定を誤っても、それより深くキャッシュすることはありません。これらの値の根拠となる測定結果や上限を引き上げる条件は、[設定ガイドのフェッチの深さに関するセクション](https://gitlab.com/gitlab-org/packhorse/-/blob/main/docs/configuration.md#fetch-depth)を参照してください。

Packhorse は次のリクエストをキャッシュしません。

- 完全なクローン、または正の `deepen` 値を持たないフェッチ。
- 設定された `packhorse.maxDepth` より深いフェッチ。
- `filter` を使用する部分クローン。エージェントのワークロードで使われる `blob:none` リクエストも含まれます。
- `want-ref` を使用するリクエスト。
- Git プロトコル v0 または v1 のリクエスト。

これらのリクエストは設定された上流に転送されます。そのため、Gitaly 全体の負荷がどれだけ減るかは、キャッシュ可能な CI のシャローフェッチの繰り返しがトラフィックのどれだけを占めるかによります。キャッシュヒット率はキャッシュ可能なトラフィックだけを対象とします。ドライランの転送回避率は、観測した全フェッチのうち、上流への転送を回避できるものの割合です。

## 設計 {#design}

### キャッシュの対象 {#what-is-cacheable}

個々のフェッチリクエストは、以下の条件をすべて満たす場合にのみキャッシュできます。

- Git プロトコル v2 と `fetch` コマンドを使用している。
- `deepen` の値が正で、`packhorse.maxDepth` 以下である。上限のデフォルトは 30、サポートされる最大値は 100 です。
- 明示的な `want` が少なくとも一つ含まれる。
- `filter` が含まれない。
- `want-ref` が含まれない。

条件を満たさないリクエストは、キャッシュを使用せず、設定された上流に転送します。

### キャッシュキー {#the-cache-key}

キーは、リポジトリのパス、ソート済みの `want` リスト、深さ、`done` フラグから求めた SHA-256 です。リクエストに `have` 行がある場合は、ソートした have のリストのハッシュも入れます。1 行もない場合は、空の要素を入れず、その要素自体を省きます。

キーに `done` を含めるのは、プロトコル v2 のネゴシエーションでは最初のラウンドと 2 回目のラウンドで want と have が同じでも、返すボディが異なるためです。1 回目は `acknowledgments`、2 回目は `packfile` を返します。キーに `done` がないと、片方のレスポンスをもう片方に返してしまいます。

### credmac {#credmac}

キャッシュしたレスポンスを返す前に、Packhorse は、リクエスト元の資格情報をそのリポジトリについて上流が受け入れたことを確認する必要があります。credmac は資格情報自体を保存せずに、この確認を行います。

上流が `info/refs` リクエストを受け入れると、Packhorse はデプロイ環境の署名鍵を使用し、リポジトリのパスとリクエストに含まれる資格情報から求めた HMAC を記録します。それに続く `git-upload-pack` では、Packhorse はキャッシュにアクセスする前に同じ HMAC を検索します。一致すればキャッシュから返し、一致しない場合やストアを利用できない場合はリクエストを上流に転送し、上流で独自の確認を行います。未知の資格情報ではキャッシュミスが発生するだけで、ストアを失った場合は Packhorse が通常のプロキシとして動作します。

レコードを信頼する期間は 10 分間です。その間、Packhorse は上流に再確認しないため、上流が資格情報を失効させたり、そのユーザーがリポジトリへのアクセス権を失ったりしても、レコードの有効期限まではその資格情報でキャッシュにアクセスできます。署名付きの packfile URL は資格情報やクライアントに紐づいていません。Packhorse が URL を返すかどうかは credmac が決定しますが、URL を持つ人は誰でも、その有効期限までパックをダウンロードできます。

署名鍵は、設定したバックエンド（ファイル、GCP Secret Manager、または AWS Secrets Manager）から取得します。鍵のローテーションでは猶予期間中、古い鍵も有効にしておくため、古い鍵で作成したレコードも引き続き照合できます。

- [credmac のドキュメント](https://gitlab.com/gitlab-org/packhorse/-/blob/main/docs/design/auth-cache.md)

## リクエストの経路 {#request-path}

プロトコル v2 ではないリクエスト、`fetch` コマンドではないリクエスト、または[キャッシュの対象](#what-is-cacheable)の規則でキャッシュキーが得られないリクエストは、キャッシュも credmac も参照せず、上流に直接転送します。プロトコル v2 では、`ls-refs` と `fetch` はどちらも `git-upload-pack` への POST として届きます。`ls-refs` が返す現在の参照はプッシュごとに変わるため、常に転送します。Packhorse がキャッシュするコマンドは `fetch` だけです。

次のシーケンス図は、参照の検出、credmac による確認、キャッシュ可能なリクエストがローカルキャッシュを利用する経路を示します。オブジェクトストレージを使う場合の動作は [packfile URI](#packfile-uris) で別途説明します。

```mermaid
sequenceDiagram
    participant C as Client
    participant P as Packhorse
    participant K as credmac store
    participant D as Local cache
    participant O as Upstream

    Note over C,O: Reference discovery
    C->>P: GET info/refs (Authorization)
    P->>O: forward
    O-->>P: 200
    P->>K: record HMAC(repo, credential)
    P-->>C: capabilities
    C->>P: POST git-upload-pack, command=ls-refs
    P->>O: forward, always
    O-->>P: refs
    P-->>C: refs

    Note over C,O: Fetch
    C->>P: POST git-upload-pack, command=fetch
    P->>K: HMAC(repo, credential) recorded?
    alt not recorded, or store unavailable
        P->>O: forward, cache not consulted
        O-->>P: pack
        P-->>C: pack
    else recorded
        alt local entry present
            P->>D: read pack
            D-->>P: pack
            P-->>C: pack, inline
        else miss
            P->>O: fetch (one per key, concurrent requests wait)
            O-->>P: fetch response
            P->>D: store
            D-->>P: stored entry
            P-->>C: pack, inline, to every waiting client
        end
    end
```

### リクエストの集約とローカルキャッシュ {#coalescing-and-the-local-cache}

同じ Packhorse インスタンスに同じキャッシュキーのリクエストが同時に届いた場合、上流へのフェッチは 1 回だけ行われます。最初のリクエストがフェッチを開始し、レスポンスを保存します。同じキーの他のリクエストはキャッシュエントリの準備ができるまで待ちます。その後、Packhorse は待機していたすべてのクライアントに保存済みのレスポンスを返します。

キャッシュはインスタンス単位で、キャッシュへの追加を判断するポリシーには TinyLFU を使用します。インデックスはメモリに保持し、使用量が容量を圧迫するとエントリを削除します。チャートの設定値 `packhorse.maxIdleAge` を指定すると、未使用期間に応じた有効期限（TTL）が追加され、読み取りのたびにタイマーがリセットされます。デフォルトは空で、TTL は無効となり、容量を圧迫した場合にのみ削除します。一つのパックがキャッシュ全体の容量を超える場合は、リクエストを失敗させず、キャッシュを通さずに上流から直接ストリーミングします。

### packfile URI {#packfile-uris}

オブジェクトストレージが設定されている場合、Packhorse はキャッシュした各パックをバックグラウンドでオフロードします。オフロードは元のリクエストから独立したコンテキストで、制限時間を 30 分として実行します。キーごとに重複排除するため、リクエストが集中してもアップロードは 1 回しか始まりません。

`packfile-uris` のサポートを通知したクライアントには、オフロードでメタデータを記録し、パックオブジェクトが存在することを確認してから署名付き URL を返します。それまでは、またこの機能を持たないクライアントに対しては、Packhorse はローカルキャッシュからレスポンス内にパックを含めて返します。ローカルエントリの期限が切れていれば、オフロードしたパックからそのエントリを再構築します。署名付き URL の有効期限はデフォルトで 5 分で、デプロイ環境ごとに設定できます。

オブジェクトストレージから返す前に、Packhorse は保存されたパックの末尾にあるチェックサムをメタデータと照合し、不一致をキャッシュミスとして扱います。同じキーを 2 つのインスタンスがオフロードしても、互いの書き込みを上書きすることはありません。書き込みは新規作成時のみ許可され、後から書き込もうとしたインスタンスは保存済みパックのチェックサムを記録します。

オブジェクトストレージは Pod 間で共有されるため、ある Pod のローカルキャッシュにキーがなくても、その Pod から packfile URI を返せます。

キャッシュ対象のパックには、未キャッシュ、Packhorse のディスクのみに存在、ディスクとオブジェクトストレージの両方に存在、オブジェクトストレージのみに存在、という 4 つの状態があります。各状態でクライアントが何を受け取るかは図中の注記に示します。

```mermaid
stateDiagram-v2
    direction TB

    state "Not cached" as NotCached
    state "Stored on Packhorse disk" as OnDisk
    state "Stored on disk and in object storage" as InBoth
    state "Stored in object storage" as InObjectStorage

    [*] --> NotCached
    NotCached --> OnDisk: upstream fetch stored
    OnDisk --> InBoth: background offload succeeds
    OnDisk --> NotCached: idle TTL or size eviction
    InBoth --> InObjectStorage: idle TTL or size eviction
    InBoth --> OnDisk: bucket object removed
    InObjectStorage --> NotCached: bucket object removed

    InObjectStorage --> InBoth: inline client rebuilds disk entry

    note right of OnDisk
        All clients receive the pack inline
    end note
    note right of InBoth
        URI clients get a signed URL
        Inline clients get local bytes
    end note
    note right of InObjectStorage
        URI clients get a signed URL
        Inline clients rebuild the disk entry
    end note
```

### ドライラン {#dry-run}

ドライランのリストにあるリポジトリのリクエストは、Packhorse が存在しない場合と同じように転送します。それでも Packhorse は各リクエストを解析し、本来使用するキーを計算してシャドウストアに記録します。このストアが保持するのはキーとサイズだけで、パックは保持しません。各フェッチは、`non_cacheable`、`would_miss`、`would_coalesce`、`would_hit` の 4 つのカウンターのいずれかに計上されます。

これらの値から、異なる観点を示す 2 つの比率が得られます。

転送回避率は、観測した全フェッチのうち、上流に到達せずに済んだはずのものの割合です。リポジトリをキャッシュするかどうかは、この数値で判断します。

```plaintext
(would_hit + would_coalesce) / (would_hit + would_miss + would_coalesce + non_cacheable)
```

想定ヒット率は、キャッシュ可能なフェッチだけを対象とした、キャッシュの有効性を示します。

```plaintext
would_hit / (would_hit + would_miss + would_coalesce)
```

トラフィックの大部分が完全なクローン、深いフェッチ、またはプロトコル v1 の場合、そのいずれもキャッシュできないため、想定ヒット率が高くても転送回避率が低いことがあります。`packhorse_dryrun_would_cache_bytes` は必要となるディスク容量を示します。

リポジトリをキャッシュ対象に切り替える前に、ドライランを使用して上流へのリクエストの削減量、キャッシュとリクエスト集約の動作、エラー、レイテンシ、リソース使用量を測定します。

### リポジトリ単位のロールアウト {#per-repository-rollout}

リポジトリは次の 3 つの状態を順に経ます。

- パススルー：リポジトリはゲートウェイの許可リストにありますが、Packhorse の許可リストにはありません。ゲートウェイが Packhorse にルーティングし、Packhorse はキャッシュを参照せずにリクエストを上流に転送します。

- ドライラン：リポジトリは Packhorse の許可リストの `dryRun.repositories` にあります。Packhorse は各フェッチを解析し、キャッシュキーを計算してシャドウカウンターを増やしますが、キャッシュの読み書きは行いません。転送回避率と想定ヒット率のメトリクスに基づいて、次の段階に進むかどうかを判断します。

- キャッシュ有効：リポジトリは Packhorse の許可リストの `allowlist.repositories` にあります。Packhorse はキャッシュから取得し、オブジェクトストレージへのオフロードを行います。

```mermaid
stateDiagram-v2
    direction TB

    state "Dry run" as DryRun

    [*] --> Passthrough: add to the gateway allowlist
    Passthrough --> DryRun: add to dryRun.repositories
    DryRun --> Cached: move to allowlist.repositories
    Cached --> DryRun: move back to dryRun.repositories
    DryRun --> Passthrough: remove from the Packhorse allowlist
    Passthrough --> [*]: remove from the gateway allowlist
```

## デプロイ {#deployment}

どのプラットフォームにも同じ Helm チャートを提供します。異なるのは、設定値のオーバーレイと、チャートが抽象化している依存先の実体です。つまり、どのゲートウェイからルーティングされ、どのクラスターで実行され、どのバケットに書き込み、どの上流からフェッチするかが異なります。誰が Runner を運用し、GitLab に対してどこに配置しているかによって、各プラットフォームで Packhorse が行えることが決まります。

| 配置 | プラットフォーム | Runner | ステータス | 提供計画 |
| --- | --- | --- | --- | --- |
| GitLab.com プラットフォームでのルーティング | GitLab.com | GitLab または顧客が運用 | 稼働中 | [dotCom](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/2019) |
| Dedicated テナント内 | Dedicated | GitLab または顧客が運用 | 計画中 | [Dedicated](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/2082) |
| 顧客が Runner の近くで運用 | GitLab.com、Dedicated、Self-Managed | 顧客が運用 | 進行中 | [Self-Managed](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/2119) |

すべての Packhorse インスタンスが、キャッシュ済みデータを返す前に credmac で確認します。この確認は匿名リクエストにも適用します。

### GitLab.com {#gitlabcom}

GitLab.com では、GitLab が運用する Runner と顧客が運用する Runner は、異なる経路で Packhorse に到達します。GitLab が運用する Runner は内部 CI ゲートウェイを使用します。顧客が運用する Runner は GitLab.com の公開経路とメインの HAProxy を通じて接続します。

各経路にはそれぞれリポジトリの許可リストがあります。許可リストにあるリポジトリへのフェッチは Packhorse にルーティングされます。その後、Packhorse の許可リストによって、そのリクエストがキャッシュを使用できるかどうかが決まります。それ以外の Git トラフィックは Workhorse と Gitaly に送られます。

```mermaid
flowchart LR
    GR[GitLab-operated runners] --> H[Internal CI gateway]
    CR[Customer-operated runners] -->|Public GitLab.com path| M[Main HAProxy]
    H -->|Routed repositories| P[Packhorse replicas]
    M -->|Routed repositories| P
    H -->|Other requests| W[Workhorse and Gitaly]
    M -->|Other requests| W
    P -->|Miss or bypass| W
    P --> D[(Per-pod local cache)]
    P -. If configured .-> B[(Object storage)]
```

### Dedicated {#dedicated}

Dedicated のテナントはシングルテナント環境です。一つの Envoy Gateway の背後に一つの K8s クラスターがあり、GitLab の各コンポーネントがそのクラスター内のノードプールに対応します。ここからフェッチする Runner には 2 種類あります。GitLab 運用のホステッド Runner は同じリージョンの GitLab 管理アカウントで動作し、PrivateLink 経由でテナントに接続します。顧客独自の Runner はインターネット、PrivateLink、またはテナントに Cloudflare WAF があればそれを介して接続します。どの経路も同じ Gateway のリスナーで終端するため、Gateway の背後で経路を区別することはできません。

以降のセクションでは、計画中のテナント内への配置と、顧客が運用する配置について説明します。

#### テナント内への配置 {#in-tenant-placement}

テナント内への配置は、GitLab が管理する Dedicated 向けの選択肢として計画されています。顧客側の操作を必要とせず、GitLab がテナントごとに有効化を制御する予定です。

この配置は現在利用できません。

この配置では、Packhorse はテナントのクラスター内のワークロードとなります。ゲートウェイは Git のフェッチ用エンドポイントへのリクエストを Packhorse にルーティングします。Packhorse はキャッシュミスを GitLab に直接転送します。

```mermaid
flowchart LR
    HR[GitLab hosted runners] -->|PrivateLink| GW
    CR[Customer runners] -->|Internet, PrivateLink<br/>or Cloudflare| GW
    subgraph tenant[Tenant cluster]
        GW[Envoy Gateway] -->|Fetch routes| P[Packhorse]
        GW -->|Everything else| W[Workhorse and Gitaly]
        P -->|Miss or bypass| W
        P --- D[(Node-local cache)]
        P -. If configured .-> B[(Tenant bucket)]
    end
```

Dedicated のプロビジョニング自動化では、テナント構成の 2 つの設定に基づいて Packhorse をデプロイする予定です。一方は Helm リリースをインストールし、もう一方は Git のフェッチ経路をテナントの Gateway に接続します。GitLab は経路を接続せずにリリースだけをインストールできるようになります。この状態では Packhorse にリクエストは届きません。経路を切り離すことで、緊急時に停止できるようにします。これらの設定はまだ有効ではありません。提供計画は [`docs/design/dedicated-deployment.md`](https://gitlab.com/gitlab-org/packhorse/-/blob/main/docs/design/dedicated-deployment.md) にあり、進捗は [gl-infra&2082](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/2082) で追跡しています。

#### Dedicated で顧客が運用する配置 {#customer-operated-placement-with-dedicated}

この配置では、顧客が自身の Runner と同じネットワークで Packhorse を実行し、テナントのホスト名を上流として使用します。キャッシュミスは直接フェッチする場合と同じ PrivateLink またはインターネットの経路で Dedicated に到達します。

```mermaid
flowchart LR
    subgraph ra[Runner network]
        R[Runners] --> P[Packhorse]
        P --- D[(Local cache)]
        P -. If configured .-> B[(Runner-side bucket)]
    end
    P -->|Miss or bypass| GW
    subgraph tenant[Tenant cluster]
        GW[Envoy Gateway] --> W[Workhorse and Gitaly]
    end
```

キャッシュヒット時にはトラフィックが Runner のネットワーク外に出ないため、PrivateLink のトラフィックと上流の処理を削減できます。恩恵を受けるのはそのインスタンスの背後にある Runner だけです。そのため、顧客運用の Runner 群ごとに専用の Packhorse デプロイ、キャッシュ、バケットが必要です。

| | テナント内 | 顧客が運用 |
| --- | --- | --- |
| 決定者 | GitLab | 顧客 |
| 対象となる Runner | Gateway に到達するすべての Runner | そのインスタンスの背後にある Runner |
| テナント側の変更 | ワークロード、経路、プロビジョニング設定での指定 | なし |
| キャッシュミス時の経路 | クラスター内で Workhorse へ | クライアントとして Gateway 経由 |
| キャッシュとバケット | テナント側 | Runner 側 |
| ステータス | 計画中で、現在は利用不可 | 進行中 |

### 顧客が運用する配置 {#customer-operated-placement}

この配置では、顧客が Runner の近くで Packhorse を実行し、GitLab.com、Dedicated、または Self-Managed を上流として設定します。提供に向けた進捗は [gl-infra&2119](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/2119) で追跡しています。

```mermaid
flowchart LR
    subgraph cust[Customer network]
        RN[Runners] --> PH[Packhorse<br/>customer-operated deployment]
        PH --- OS[(Customer bucket,<br/>optional)]
        KEY[Customer-held<br/>credmac key] --- PH
    end
    PH -- miss, client's own credential --> GL[GitLab upstream<br/>Self-Managed, Dedicated or .com]
    OS -. signed URL .-> RN
```

インストールガイドは、Packhorse リポジトリ内のチャートと同じ場所にあります。[顧客運用環境へのインストール](https://gitlab.com/gitlab-org/packhorse/-/blob/main/docs/edge-install.md)では、前提条件、[キャッシュサイズ](https://gitlab.com/gitlab-org/packhorse/-/blob/main/docs/edge-install.md#cache-size)、values ファイル、インストール手順、クローンによる動作確認を説明しています。レジストリミラーからプルしてインストールする場合は、[`docs/restricted-network-install.md`](https://gitlab.com/gitlab-org/packhorse/-/blob/main/docs/restricted-network-install.md) の手順を使用してください。

## 関連資料 {#further-reading}

- [`docs/design/architecture.md`](https://gitlab.com/gitlab-org/packhorse/-/blob/main/docs/design/architecture.md)：リクエストの流れ、packfile URI の仕組み、キャッシュ済みパックのライフサイクルを、コードに基づく図とともに説明しています。
- [`docs/design/auth-cache.md`](https://gitlab.com/gitlab-org/packhorse/-/blob/main/docs/design/auth-cache.md)：credmac の仕様、鍵のプロビジョニング、ローテーション、脅威モデル。
- [`docs/design/dedicated-deployment.md`](https://gitlab.com/gitlab-org/packhorse/-/blob/main/docs/design/dedicated-deployment.md)：Dedicated 向けの設計の詳しい説明。
- [Packhorse README](https://gitlab.com/gitlab-org/packhorse/-/blob/main/README.md)：インストールの選択肢と、公開メトリクスのリファレンス。
