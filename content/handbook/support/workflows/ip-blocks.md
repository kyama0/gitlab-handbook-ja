---
title: GitLab.com 上の IP ブロックの原因の特定
description: "IP アドレスのブロックを引き起こした原因を特定し、その情報をユーザーへ伝えるためのワークフロー。"
category: GitLab.com
subcategory: Troubleshooting
upstream_path: /handbook/support/workflows/ip-blocks/
upstream_sha: "01f835f06db20910292a19bbc4a918173612b28d"
translated_at: "2026-12-14T21:05:23+00:00"
translator: codex
stale: false
lastmod: "2026-12-14T18:27:49+05:30"
---

GitLab.com では、リクエストがレート制限を受ける場合（`429 Too Many Requests`）と、IP アドレスが一時的にブロックされる場合（`403 Forbidden`）があります。現在の GitLab.com のレート制限パラメーターは、[GitLab.com のレート制限ドキュメント](https://docs.gitlab.com/user/gitlab_com/rate_limits/)で確認できます。GitLab.com のレート制限に関する正式な情報源は、[インフラストラクチャのレート制限ドキュメント](/handbook/engineering/infrastructure-platforms/rate-limiting/)です。このページでは、Support Engineer がレート制限や IP ブロックの問題を調査する方法を説明します。

## 対応 {#responding}

標準的な応答はマクロとして利用できます。[`Support::SaaS::Gitlab.com::Temp IP Ban`](https://gitlab.com/gitlab-com/support/zendesk-global/macros/-/blob/master/active/Support/SaaS/GitLab.com/Temp%20IP%20Ban.md?ref_type=heads)

応答時にどのような情報を提供できるかについては、[ログリクエストのワークフロー](/handbook/support/workflows/log_requests)も参照してください。

## 検索 {#searching}

GitLab.com にはクライアントからのリクエストを停止する層が複数あり、層ごとにログの記録方法が異なります。
各層の概要は[インフラストラクチャのレート制限ドキュメント](/handbook/engineering/infrastructure-platforms/rate-limiting/#application-rate-limits)を参照してください。

### まずレスポンスを確認する {#start-with-the-response}

ログを検索する前に、クライアントが受け取った内容を確認してください。
`curl -i` の出力などのレスポンス全体、またはエラーが記録されたジョブログをユーザーに依頼してください。

| レスポンス | 考えられる原因 | 確認先 |
| --- | --- | --- |
| `429 Too Many Requests` で、`RateLimit-Name` が `throttle_` で始まるか `_traffic_per_` を含む | アプリケーションのリクエストレート制限。通常は LabKit レートリミッターが適用 | [リクエストレート制限の確認](#checking-for-request-rate-limits) |
| `429 Too Many Requests` で、`RateLimit-Name` が `project_download_export` など上記以外の値 | Application Rate Limiter が API エンドポイントに適用する制限 | [Application Rate Limiter の確認](#checking-the-application-rate-limiter) |
| `429 Too Many Requests` で `RateLimit-*` ヘッダーがない | Application Rate Limiter の制限、または Cloudflare | [Application Rate Limiter の確認](#checking-the-application-rate-limiter)、続いて [Cloudflare のトラブルシューティング](#cloudflare-troubleshooting) |
| `403 Forbidden` で `Too many failed authentication attempts from this IP`（Git）または `too many failed authentication attempts from this network`（コンテナレジストリ）と表示される | [認証失敗によるブロック](https://docs.gitlab.com/user/gitlab_com/rate_limits/#git-and-container-registry-failed-authentication-ban) | [認証失敗によるブロックの確認](#checking-for-failed-authentication-bans) |
| `403 Forbidden` で `error code: 1020` などの Cloudflare エラーコードが付く | Cloudflare | [Cloudflare のトラブルシューティング](#cloudflare-troubleshooting) |

`RateLimit-Name` ヘッダーには、`throttle_authenticated_api`、`throttle_unauthenticated_git_http`、`unauthenticated_traffic_per_ip` などの制限名が入ります。
[現在のレート制限](https://docs.gitlab.com/user/gitlab_com/rate_limits/#current-rate-limits)と[プラン別レート制限](https://docs.gitlab.com/user/gitlab_com/rate_limits/#rate-limits-by-plan)に照らして確認してください。
名前に `_traffic_per_` が含まれるものは GitLab.com 固有の制限で、通常はティア別の制限です。[ティア別の制限と未認証リクエストの制限](#tier-aware-and-unauthenticated-limits)を参照してください。

### 検索条件 {#search-condition}

ユーザーから提供された IP アドレスで `json.remote_ip` を絞り込んでください。たとえば、Rails ログで次の KQL クエリを使用します。

```plaintext
json.remote_ip: "203.0.113.10"
```

`json.remote_ip` は Rails のリクエストログとレート制限の全ログ行（`Rate_Limit_Block`、`Rack_Attack`、`Application_Rate_Limiter_Request`）に記録されます。
`json.meta.remote_ip` だけで絞り込まないでください。`Rate_Limit_Block` と Rack Attack のスロットリングのログにはこのフィールドがなく、検索結果から除外されます。

次に、[フィールド](#fields)の値を含めるフィルターと除外するフィルターを使って結果を絞り込みます。
たとえば `json.status: 429` や `json.status: 403` で絞り込んだり、`json.subcomponent: auth_json` でレート制限の行だけを表示したりできます。

<a id="checking-for-rack-attack-blocks"></a>

### リクエストレート制限の確認 {#checking-for-request-rate-limits}

GitLab.com では、認証済み API、未認証のウェブアクセス、Git HTTP、Git LFS、保護対象パスなどのリクエストレート制限を [LabKit レートリミッター](https://docs.gitlab.com/development/application_limits/#implement-request-rate-limits-with-labkit)で適用しています。
これらの制限では LabKit が Rack Attack に代わったため、`429` レスポンスの大半は `Rack_Attack` ではなく `Rate_Limit_Block` として記録されます。

これらのログを見つけるには、`json.message` が `Rate_Limit_Block` の行を含めるフィルターを追加してください。

LabKit が記録するのは、ブロックしたリクエストの一部です。各集計期間にルールの上限を初めて超えたリクエストと、その後に上限の 2 の累乗倍（2 倍、4 倍、8 倍など）に達したリクエストを記録します。
特定のリクエストのログ行がなくても、レート制限を受けている可能性があります。
同じ集計期間のそれ以前の時刻に、同じ IP アドレスやユーザーの `Rate_Limit_Block` 行がないか確認してください。

`Rate_Limit_Block` 行で特に役立つフィールドは次のとおりです。

- `json.matched`：リクエストをブロックした制限名です（例：`throttle_authenticated_api`）。通常は `RateLimit-Name` ヘッダーと同じ値です。ただし `RateLimit-Name: unauthenticated_traffic_per_ip` は、ログでは `unauthenticated_paid_namespace_traffic_per_ip` の場合もあります。
- `json.counted_by`：制限の集計単位です。IP アドレス単位なら `json.counted_by.ip`、認証済みリクエスト元単位なら `json.counted_by.requester_type`（`user` または `deploy_token`）と `json.counted_by.requester_id` が入ります。
- `json.limit`、`json.period_s`、`json.count`：上限、集計期間（秒）、その期間中にクライアントが行ったリクエスト数です。
- `json.path` と `json.method`：リクエストのパスとメソッドです。`json.path` にはクエリ文字列は含まれません。

認証済みリクエスト元単位で集計する制限は、IP アドレスではなくユーザーやデプロイトークンに適用されます。
同じ IP アドレスの背後に多数のクライアントがある場合は、`json.counted_by.requester_id` で絞り込み、上限に達したユーザーやデプロイトークンを特定してください。

Rack Attack が再びリクエストを制限するのは、インシデント時などにレート制限の担当チームが LabKit のフィーチャーフラグを無効にした場合のみです。
その場合、`json.env: throttle` と `json.status: 429` を持つ `Rack_Attack` 行にも、同じ `json.matched`、`json.remote_ip`、`json.path` フィールドが記録されます。
`json.matched` または `json.remote_ip` で絞り込むと、両方の種類のログ行を検索できます。

2026 年 11 月 5 日までのログでは、マッピングの問題により、一部のルールの `Rate_Limit_Block` 行が Kibana で見つからない場合があります。
それ以前のリクエストについては、ユーザーから提供された `RateLimit-Name` ヘッダーを使用してください。

詳細は [LabKit レートリミッター](/handbook/engineering/infrastructure-platforms/rate-limiting/troubleshooting/#labkit-rate-limiter)を参照してください。

スロットリングへの対応では、ユーザーにリクエスト数を減らすかリクエストを認証してもらうことを推奨します。詳細は[バイパスポリシー](#bypass-policy)を参照してください。

### 認証失敗によるブロックの確認 {#checking-for-failed-authentication-bans}

認証に繰り返し失敗（401）すると IP アドレスがブロックされ、403 Forbidden が返るのはよくある事例です。
[同一 IP から 1 分間に 300 件の認証失敗](https://docs.gitlab.com/user/gitlab_com/rate_limits/#git-and-container-registry-failed-authentication-ban)を受け取ると、その IP アドレスを 15 分間ブロックします。
対象は Git over HTTPS とコンテナレジストリ（`/jwt/auth`）のリクエストのみです。
Git 操作ではデフォルトで最初に未認証で接続を試みるため、各操作で 401 レスポンスが 2 回記録されること自体は想定どおりです。

ブロックを LabKit が適用した場合も、それ以外の場合も、Rack Attack のメッセージとして記録されます。
確認するには `json.env` が `blocklist` の行で絞り込んでください。

- ブロック開始時には `json.message` が `Rack_Attack: Git auth failures has exceeded the threshold. IP has been temporarily banned from Git auth.` の行が 1 件記録されます。`json.login` は認証に失敗したユーザー名を示します。
- ブロック期間中に拒否されたリクエストごとに `Rack_Attack` 行が 1 件記録されます。

ブロックの原因を調べるには、`json.env` フィルターを外し、ブロック直前の数分間について、同じ IP アドレスで `json.status: 401` の行を絞り込んでください。
各リクエストがアクセスしようとしたリポジトリやレジストリを確認するには、`json.path` と `json.controller` を追加します。
代表的なパターンは[よくある原因](#common-causes)を参照してください。

### アプリケーションレートリミッターのチェック {#checking-the-application-rate-limiter}

リクエストレート制限のログにブロックが見つからない場合は、アプリケーションレート制限を確認してください。これは Issue の作成やプロジェクトエクスポートのダウンロードなど、個々の操作に適用されます。
Kibana では `json.message` が `Application_Rate_Limiter_Request` の行を検索します。
`json.env` にはレート制限キーの末尾に `_request_limit` を付けた値が記録され、個々の制限を特定できます。`json.remote_ip` と `json.username` での絞り込みも可能です。

![アプリケーションレートリミッターを確認](/images/support/application_rate_limit.png)

### フィールド {#fields}

#### 主要なフィールド {#primary}

以下のフィールドは、複数のリクエストの最も重要な詳細を一目で取得するため、検索クエリに追加するのに最適です。

- `json.message` - レート制限のログ行ではリミッターを示します。`Rate_Limit_Block`（LabKit レートリミッター）、`Rack_Attack`（Rack Attack によるスロットリングまたは認証失敗によるブロック）、`Application_Rate_Limiter_Request`（Application Rate Limiter）のいずれかです。
- `json.status` - リクエストに返された HTTP ステータスコードです。通常確認するのは `429`（Too Many Requests）、`401`（Unauthorized）、`403`（Forbidden）です。
- `json.path` - リクエストがアクセスした GitLab.com のパスまたは API エンドポイントです。
- `json.method` - `GET`、`POST`、`PUT`、`PATCH`、`DELETE` のいずれかです。最初の三つが特によく使われます。認証失敗によるブロックのログ行では代わりに `json.request_method` を使用します。
- `json.matched` - `Rate_Limit_Block` と `Rack_Attack` のスロットリングのログ行では、超過した制限の名前です。通常は `RateLimit-Name` ヘッダーと同じ値で、どの[現行の制限](https://docs.gitlab.com/user/gitlab_com/rate_limits/#current-rate-limits)を超えたかを特定できます。
- `json.env` - `Rack_Attack` 行では `blocklist`、`throttle`、`track` のいずれかです。`blocklist` は、自動化された Git HTTP 通信などで認証失敗の回数が多すぎる場合に発生します。`throttle` はユーザーや IP の 1 分あたりのリクエスト数が多すぎることを示します。`track` はレート制限設定の変更時に使う診断用で、ユーザーへの影響はなく、サポートの調査では無視できます。`Application_Rate_Limiter_Request` 行の `json.env` は、レート制限キーの末尾に `_request_limit` を付けた値です（例：`project_download_export_request_limit`）。`Rate_Limit_Block` 行には `json.env` がなく、このフィールドで絞り込むと結果から除外されます。

#### 二次的なフィールド {#secondary}

これらのフィールドは役立つことがありますが、必須ではありません。

- `json.controller` - リクエストがアクセスした GitLab.com の機能を判断する手がかりです。`Rate_Limit_Block` と Rack Attack のスロットリングのログ行にはこのフィールドはありません。コントローラーに到達する前にリクエストが停止するためです。
- `json.params` - どのユーザーが、どのリソースに、どのような操作を行ったかを示します。コンテナレジストリへのリクエストでは対象リポジトリを確認できます。
- `json.counted_by` - `Rate_Limit_Block` 行で制限の集計対象になった IP アドレス、ユーザー、またはデプロイトークンです。
- `json.rule` - `Rate_Limit_Block` 行に記録される LabKit ルール名です。通常は `json.matched` から `throttle_` 接頭辞を除いた値です。
- `json.rate_limit_state` - Rails のリクエスト行では、ブロックの有無にかかわらず、そのリクエストを数えた LabKit ルールを示します。たとえば `rack_request:authenticated_api:allow` です。

## 一般的な原因 {#common-causes}

### コンテナレジストリ {#container-registry}

`registry.gitlab.com` への push または pull の失敗が多数あると、IP ブロックを引き起こす可能性があります。[認証失敗によるアクセス禁止のドキュメント](https://docs.gitlab.com/user/gitlab_com/rate_limits/#git-and-container-registry-failed-authentication-ban)には、次のように記載されています。

> GitLab.com は、単一の IP アドレスから 1 分間に 300 件の認証失敗リクエストが送信されると、15 分間にわたって `403 Forbidden` ステータスコードを返します。

提供された IP アドレスを検索し、`json.path` に `/jwt/auth` の 一致フィルターを設定することで、コンテナレジストリへのヒットに関するすべてのログ結果をリストできます。

#### 役立つフィールド {#useful-fields}

- `json.status`
- `json.path`
- `json.params`
- `json.controller`

#### push と pull の失敗の例 {#failed-push-and-pull-examples}

##### push {#push}

レジストリへの失敗した push は常に `json.controller` フィールドが `JwtController` で、`json.path` フィールドが `/jwt/auth` になります。`json.params` フィールドの `:push,pull` に注目してください。これはリクエストが push であることを示しています。

失敗した push は Kibana で以下のように見えます。

![失敗した push](/images/support/ipblocks_registry_failed_push.png)

##### pull {#pull}

push と同様に、レジストリからの失敗した pull は常に `json.controller` フィールドが `JwtController` で、`json.path` フィールドが `/jwt/auth` になります。ただし、`json.params` には `:pull` のみが存在します。

失敗した pull は Kibana で以下のように見えます。

![失敗した pull](/images/support/ipblocks_registry_failed_pull.png)

#### `gitlab-ci-token` の pull {#gitlab-ci-token-pulls}

`gitlab-ci-token` ユーザーは、コンテナレジストリ（JWT）リクエストに対する[認証失敗によるアクセス禁止](https://docs.gitlab.com/user/gitlab_com/rate_limits/#git-and-container-registry-failed-authentication-ban)の適用対象から除外されています。

### LFS {#lfs}

LFS オブジェクトを含むリポジトリへの push または pull は、ユーザーが認可されていない場合に IP ブロックを引き起こす可能性があります。

#### 役立つフィールド {#useful-fields-1}

- `json.action`
- `json.controller`
- `json.method`
- `json.status`

#### 例 {#examples}

##### push {#push-1}

失敗した LFS push では、必ず `json.action` が `upload_authorize`、`json.controller` が `Repositories::LfsStorageController`、`json.method` が `PUT` になります。

失敗した LFS push は Kibana で以下のように見えます。

![失敗した LFS push](/images/support/ipblocks_lfs_failed_push.png)

### クローンの失敗 {#cloning-fails}

リポジトリが認証なしで HTTPS 経由で十分な回数クローンされると、IP がブロックされる可能性があります。

リクエストは以下のように見えます。

![失敗した clone のログ結果](/images/support/ipblocks_failed_clone.png)

#### 役立つフィールド {#useful-fields-2}

- `json.status`: `401`
- `json.controller`: `Repositories::GitHttpController`
- `json.action`: `info_refs`
- `json.path`: `/namespace/project.git/info/refs`
- `json.ua`：ブラウザ以外からのリクエストでは、クローンを試みたマシンの OS とインストールされた Git のバージョンが分かります。例：`git/2.11.1.windows.1`、`git/2.17.2 (Apple Git-113)`、`git/2.17.1`（Ubuntu 18.04 LTS）など。

`json.params` フィールドにも `git-upload-pack` が表示されるはずです。

### プロジェクトエクスポートのレート制限 {#project-export-rate-limiting}

お客様がプロジェクトエクスポートやエクスポートのダウンロードを急速に行いすぎると、IP がレート制限される可能性があります。[プロジェクトのインポート／エクスポート](https://docs.gitlab.com/user/project/settings/import_export/#rate-limits)を参照してください。

#### 役立つフィールド {#useful-fields-3}

- `json.message`: `Application_Rate_Limiter_Request`
- `json.env`: `project_download_export_request_limit`
- `json.path`: `/namespace/project/download_export`

同じリクエストの Rails リクエスト行では、`json.controller` は `ProjectsController`、`json.action` は `download_export` です。

### ティア別の制限と未認証リクエストの制限 {#tier-aware-and-unauthenticated-limits}

GitLab.com はユーザー単位で集計する[プラン別のレート制限](https://docs.gitlab.com/user/gitlab_com/rate_limits/#rate-limits-by-plan)のほか、未認証のトラフィックには IP アドレスごとに 1 時間あたり 60 リクエストの上限を設けています。
現在適用されている制限はリンク先を確認してください。

NAT ゲートウェイの背後で実行される CI/CD ジョブやオフィスネットワークなど、同じ IP アドレスを利用する多数のユーザーは未認証の制限を共有します。
トークンを使用せずに API を呼び出すスクリプトやツールはすぐに上限に達します。
リクエストを認証し、そのユーザーのプランの制限を適用するのが最善の解決策です。
Git over HTTPS やサインインなど一部の未認証リクエストは、この制限の集計対象外です。一覧は[ドキュメント](https://docs.gitlab.com/user/gitlab_com/rate_limits/#rate-limits-by-plan)を参照してください。

#### 役立つフィールド {#useful-fields-4}

- `json.message`: `Rate_Limit_Block`
- `json.matched`：`unauthenticated_traffic_per_ip`、`unauthenticated_paid_namespace_traffic_per_ip`、`unauthenticated_graphql_traffic_per_ip`、`burst_traffic_per_user_free_plan`、`sustained_traffic_per_user_free_plan` など、`_traffic_per_` を含む名前
- `json.counted_by`：未認証の制限では IP アドレス、プラン別の制限ではユーザー

`unauthenticated_traffic_per_ip` 制限による `429` には `RateLimit-Name` と `Retry-After` ヘッダーがありますが、`RateLimit-Limit`、`RateLimit-Observed`、`RateLimit-Remaining` はありません。

匿名の GraphQL リクエスト（`/api/graphql`）には、`unauthenticated_graphql_traffic_per_ip` という専用の制限があり、IP アドレスごとに 1 時間あたり 240 リクエストまで送信できます。
これらのリクエストは、1 時間あたり 60 リクエストという共通の上限には算入されません。
GraphQL の制限による `429` には `RateLimit-*` ヘッダーがすべて含まれます。
カウントは、最初にカウントしたリクエストから 1 時間後にリセットされます。
`RateLimit-Reset` と `Retry-After` の各ヘッダーが示すのは次の正時なので、実際のリセット時刻とは異なる場合があります。

### メール検証プロセス {#email-verification-process}

特定のケースで、お客様がパイプラインを実行するために共有ユーザーアカウントを使用している場合、新しい IP アドレスからのサインインが [アカウントメール検証](https://docs.gitlab.com/security/email_verification/)をトリガーします。これにより、サインインが検証されるまでアカウントとすべてのトークンがブロックされます。これにより、[IP ブロック](https://docs.gitlab.com/user/gitlab_com/rate_limits/#ip-blocks)を引き起こすのに十分な `401` エラーが発生する可能性があります。

#### 役立つフィールド {#useful-fields-5}

- `json.details.custom_message` : `User access locked - sign in from untrusted IP address`
- `json.custom_message`: `User access locked - sign in from untrusted IP address`
- `json.entity_path` - アカウントのユーザー名

### Cloudflare のトラブルシューティング {#cloudflare-troubleshooting}

Cloudflare によってブロックまたはレート制限される場合もあります。`RateLimit-*` ヘッダーがない `403` または `429` レスポンスで、Kibana に一致するログ行がなければ、通常は Cloudflare 側を調べます。LabKit レートリミッターが記録するのはブロックしたリクエストの一部なので、リクエストが GitLab に到達しなかったと判断する前にレスポンスヘッダーを確認してください。通常は Cloudflare の「Access Denied」ページのスクリーンショット、または `-i` フラグを付けた `curl` の実行で取得した該当ヘッダーを顧客に依頼できます。

![アクセス拒否](/images/support/workflows/assets/AccessDenied.png)

```text
curl -i --header "PRIVATE-TOKEN: *****" https://gitlab.com

HTTP/2 403
date: Thu, 18 Nov 2021 13:48:09 GMT
content-type: text/plain; charset=UTF-8
content-length: 16
x-frame-options: SAMEORIGIN
referrer-policy: same-origin
cache-control: private, max-age=0, no-store, no-cache, must-revalidate, post-check=0, pre-check=0
expires: Thu, 01 Jan 1970 00:00:01 GMT
expect-ct: max-age=604800, report-uri="https://report-uri.cloudflare.com/cdn-cgi/beacon/expect-ct"
report-to: {"endpoints":[{"url":"https:\/\/a.nel.cloudflare.com\/report\/v3?s=AbCdeFgXXXXX"}],"group":"cf-nel","max_age":604800}
nel: {"success_fraction":0.01,"report_to":"cf-nel","max_age":604800}
strict-transport-security: max-age=31536000
x-content-type-options: nosniff
server: cloudflare
cf-ray: 6b01a12345abcde-KBP
error code: 1020
```

`HTTP 403` 応答と `error code 1020` に注目してください。Cloudflare ダッシュボードで使用するため、`cf-ray` ID もメモしておくべきです。

この情報を取得したら、Cloudflare のトラブルシューティングのため [私たちのガイド](../../engineering/infrastructure-platforms/rate-limiting/troubleshooting.md)に従ってください。一部のブロックは緩和措置の結果として発生する可能性があるため、内部ボードで [連絡依頼](https://gitlab.com/gitlab-com/support/internal-requests/-/issues)が開かれていないかを確認するとよいでしょう。

[私たちの利用規約](/handbook/legal/subscription-agreement/)に従い、IP アドレスが [現在の米国禁輸対象国](https://ofac.treasury.gov/sanctions-programs-and-country-information)からのものとして識別された場合、ブロックされる可能性があります。ブロックは Cloudflare の GeoLocation ブロック方法を通じて自動的に行われ、変更できません。[IP アドレスを入力](https://www.maxmind.com/en/geoip2-precision-demo)してどのように分類されているかを確認し、[国のリスト](/handbook/legal/trade-compliance/)と照合できます。ユーザーは IP アドレスの [データ修正のリクエスト](https://www.maxmind.com/en/geoip-data-correction-request)を検討できますが、それは保証されておらず、GitLab はこのプロセスを管理することができません。

## Cloudflare や Kibana にログエントリが見つからない場合 {#unable-to-find-any-log-entries-in-cloudflare-or-kibana}

IP ブロックについて Cloudflare または Kibana にログエントリが見つからない場合、Production Engineering チームに連絡が必要な場合があります。このようなシナリオでは [Production Engineering チームに追加の支援を要請](/handbook/engineering/infrastructure-platforms/rate-limiting/troubleshooting/#requesting-further-assistance)できます。

## 誤検知の IP ジオロケーションブロック {#false-positive-ip-geolocation-block}

ユーザーが GitLab.com へのアクセスをブロックされており、誤検知のジオロケーションブロックの疑いがある場合、[Production Engineering チームに追加の支援を要請](/handbook/engineering/infrastructure-platforms/rate-limiting/troubleshooting/#requesting-further-assistance)できます。

## バイパスポリシー {#bypass-policy}

お客様がレート制限について懸念を持っている場合、可能な限り単一の IP アドレスからのトラフィックを減らすよう協力してください。

詳細は [バイパスポリシー](../../engineering/infrastructure-platforms/rate-limiting/bypass-policy.md)を参照してください。
