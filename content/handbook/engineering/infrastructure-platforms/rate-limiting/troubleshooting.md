---
title: "レート制限トラブルシューティング"
description: "このドキュメントは、GitLab.com のレート制限および潜在的な IP ブロックに関する調査を支援することを目的としています。"
upstream_path: "/handbook/engineering/infrastructure-platforms/rate-limiting/troubleshooting/"
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
translated_at: "2026-12-12T08:04:49+09:00"
translator: claude
stale: false
lastmod: "2026-12-11T12:22:04+05:30"
---

## 概要

レート制限の問題のトラブルシューティングは複雑な場合があります。
特に、リクエストがスタックの異なる層でスロットリングされる可能性があるためです。
このページでは、GitLab チームメンバー（適切な権限を持つ方）が、顧客のリクエストがどこでなぜレート制限されたかを見つけるために従うべき手順を提供します。

## リクエストはレート制限されたか？

レート制限されたリクエストは `429 - Too Many Requests` レスポンスを返します。

他のステータスコードに対してこれらのトラブルシューティングガイドに従うことも有益な場合があります。

## リクエストをレート制限している層はどこか？

GitLab.com へのすべてのトラフィックはレート制限の対象であり、
Cloudflare とアプリケーション内で適用される異なる[制限](/handbook/engineering/infrastructure-platforms/rate-limiting/#limits)があります。

**注意:** GitLab Pages またはレジストリに関するレート制限の問題をトラブルシューティングしている場合は、
設定方法の詳細については [その他のレート制限](/handbook/engineering/infrastructure-platforms/rate-limiting/#other-rate-limits) を参照してください。

以下のダイアグラムは、最初にどこを調べるかを判断する際の参考になります。
詳細については、関連するセクションまでスクロールしてください。

```mermaid
flowchart TD

    http[HTTP request] --> 429
    429[Was there a 429 response?]

    not-limited[The request was likely not rate limited]
    header[Does the response contain RateLimit-* Headers?]

    subgraph Cloudflare
        c-status[Filter the Cloudflare Dashboard by status code]
        c-http[Did you find the request in the Cloudflare Dashboard?]
    end

    subgraph Application
        l-logs[Did you find the request in the Rate_Limit_Block or Rack_Attack logs?]
        a-logs[Did you find the request in the ApplicationRateLimiter logs?]
        w-logs[Did you find the request in the workhorse logs?]
    end

    yay[You hopefully found what you were looking for!]
    sre[Request SRE help]

    429 -- no --> not-limited
    429 -- yes --> header

    not-limited --> c-status

    header -- no --> c-http
    header -- not sure --> c-http
    header -- yes --> l-logs

    c-status --> yay
    c-http -- yes --> yay
    l-logs -- yes --> yay
    a-logs -- yes --> yay

    c-http -- no --> l-logs
    l-logs -- no --> a-logs
    a-logs -- no --> w-logs

    w-logs -- no --> sre
    yay -- still require assistance?--> sre
```

### レート制限レスポンスヘッダー

調査の出発点を見極めるには、`RateLimit-*` レスポンスヘッダーが役立ちます。
クライアントに返るヘッダーは、どの層がリクエストを制限したかによって異なります。
この動作については、ハンドブックの[レート制限ヘッダー](/handbook/engineering/infrastructure-platforms/rate-limiting/#headers)を参照してください。

- Cloudflare は `RateLimit-*` レスポンスヘッダーを返しません。
- アプリケーションのリクエストレートリミッター（LabKit と、フォールバック時の Rack::Attack）は、ほとんどのレスポンスで `RateLimit-*` ヘッダーを返し、`429` では `Retry-After` も返します。
- `429` の `RateLimit-Name` ヘッダーには、リクエストをブロックしたスロットルまたはルールの名前（例：`throttle_authenticated_api`）が入ります。`_traffic_per_` を含む名前は GitLab.com 専用の LabKit ルールで、通常は[ティア別ルール](/handbook/engineering/infrastructure-platforms/rate-limiting/#tier-aware-rate-limits-gitlabcom-only)です。
- Grape API エンドポイントで ApplicationRateLimiter が `429` を返した場合、`RateLimit-Name` には `project_download_export` などのレート制限キーが設定されますが、クォータヘッダーは含まれません。この制限はログには `json.env: project_download_export_request_limit` と記録されます。

顧客に、たとえば `curl -i` を使ってレスポンスヘッダー全体を共有してもらってください。多くの場合、`RateLimit-Name` の値を見るのが最も早く制限を特定できる方法です。

## Cloudflare

アクセス権を持つ GitLab チームメンバーは、[SSO を使用して Cloudflare アカウントにログイン](https://dash.cloudflare.com/login)できます。
ログインするには、GitLab メールアドレスを入力すると `Log in with SSO` オプションが表示されます。

アクセスを要請するには、Cloudflare Analytics ロールの[アクセスリクエスト](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?issuable_template=Access_Change_Request)を開いてください。

[Cloudflare ダッシュボードのウォークスルー録画](https://www.youtube.com/watch?v=7oW5WrlJWp0)を視聴できます（GitLab チームメンバーのみ）。

### クイックリンク

- [Cloudflare Overview: gitlab.com ドメイン](https://dash.cloudflare.com/852e9d53d0f8adbd9205389356f2303d/gitlab.com)
- [Analytics & Logs: Network Analytics](https://dash.cloudflare.com/852e9d53d0f8adbd9205389356f2303d/network-analytics/all-traffic)
- [Analytics & Logs: gitlab.com の HTTP トラフィック](https://dash.cloudflare.com/852e9d53d0f8adbd9205389356f2303d/gitlab.com/analytics/traffic)
- [Security Center: gitlab.com のイベント](https://dash.cloudflare.com/852e9d53d0f8adbd9205389356f2303d/security-center/events?host=gitlab.com)
- [Security: gitlab.com の Bot Analytics](https://dash.cloudflare.com/852e9d53d0f8adbd9205389356f2303d/gitlab.com/security/bots)

#### 検索のカスタム日付範囲を選択する

これには2つの目的があります。

1. 検索を特定の期間に絞り込みます。
1. 同僚とスナップショットビューを共有できます。
`Previous 24 hours` はローリングウィンドウのリンクを生成します。

**注意:** UI に表示される日付はローカルタイムゾーンです。

### HTTP トラフィック分析

このダッシュボードは `gitlab.com` の HTTP トラフィックを表示します。
サンプリングされた結果が返ることがあります。
このダッシュボードを使用して、パス、IP、ソースユーザーエージェント、データセンターなどを検索してください。

<details>
<summary>Cloudflare HTTP トラフィック分析を表示するにはクリック</summary>

![Cloudflare HTTP Traffic Analytics](/images/handbook/engineering/infrastructure/rate-limiting/troubleshooting/cloudflare-http-traffic-analytics.jpeg)

</details>

#### フィルターを追加する

HTTP トラフィックを確認する際に適用できるフィルターが多数あります。
注意すべき有用なフィルターをいくつか紹介します。

- `Source IP` - 顧客の IP アドレスでフィルタリング。
- `Edge status code` - Cloudflare からのレスポンスコード。
- `Origin status code` - GitLab からのレスポンスコード。

例えば、Edge ステータスが GitLab から返された Origin ステータスと異なる場合、
リクエストが Cloudflare を通過していない可能性の兆候となる場合があります。

必要なだけフィルターを適用し、
スクロールして結果を確認してください。
デフォルトのビューはトップ5件を返しますが、
必要に応じて15件に増やせます。

### セキュリティイベント

[Security Events](https://dash.cloudflare.com/852e9d53d0f8adbd9205389356f2303d/security-center/events?host=gitlab.com) は、
ブロック、チャレンジ、またはスキップされたリクエストの量を表示します。
このダッシュボードを使用して、Cloudflare ルールがトラフィックをブロックしているかどうか（そして何が）を調査してください。

<details>
<summary>Cloudflare セキュリティイベントを表示するにはクリック</summary>

![Cloudflare Security Events](/images/handbook/engineering/infrastructure/rate-limiting/troubleshooting/cloudflare-security-events.jpeg)

</details>

#### フィルターを追加する

セキュリティイベントを確認する際に適用できる最も有用なフィルターは次のとおりです。

- `Source IP` - 顧客の IP アドレスでフィルタリング。
- `Action` - 許可、ブロック、チャレンジ、またはその他のステータスを検索。
- `Ray ID` - 特定の識別子を検索 [[Cloudflare Ray ID docs](https://developers.cloudflare.com/fundamentals/reference/cloudflare-ray-id/)]。

必要なだけフィルターを適用し、
スクロールして結果を確認してください。
デフォルトのビューはトップ5件を返しますが、
必要に応じて15件に増やせます。

**注意:** 検索結果は30日間に制限される場合があります。

#### 結果の解釈

結果をフィルタリングしたら、さらなる調査に結果を活用できます。

- **ソース IP アドレス:** リクエストは1つの IP アドレスから来ているか、複数か？
- **ユーザーエージェント:** リクエストは共通のライブラリからか？バージョンは？
- **パス:** どのリソースやパスをターゲットにしているか、パターンはあるか？
- **ファイアウォール/レート制限/マネージドルール**: どのルールがヒットしているか？これは期待される動作か？
  - 注意: Analytics アクセス権を持つユーザーには `Rule unavailable` と表示される場合がありますが、
  どのタイプのルールがリクエストをブロックしたかを把握することは依然として有益です。

結果の中に特に興味深いものがある場合、
値にカーソルを合わせると `Filter` または `Exclude` でさらに深く調査できます。

<details>
<summary>Cloudflare セキュリティイベントの結果を表示するにはクリック</summary>

以下の結果は、潜在的に機密性の高い情報を削除するために編集されています。

![Cloudflare Security Events Example](/images/handbook/engineering/infrastructure/rate-limiting/troubleshooting/cloudflare-security-events-example.jpeg)

</details>

### SSH トラフィック

[Network Analytics](https://dash.cloudflare.com/852e9d53d0f8adbd9205389356f2303d/network-analytics/all-traffic?dest-port=22) ダッシュボードでは、宛先ポートでフィルタリングできます。
`Destination port equals 22` のフィルターを設定すると、
SSH トラフィックの基本的な分析ができます。

より詳細な調査のために、ログは Google Cloud Storage (GCS) バケットにプッシュされており、
GCP にアクセスできる方がさらに調査できます。

SSH トラフィックに関する Cloudflare ログのクエリの詳細は [Cloudflare runbook](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/cloudflare/logging.md) を参照するか、
さらなる SRE 支援を要請するガイダンスに従ってください。

### ボット

[Bot Analytics](https://dash.cloudflare.com/852e9d53d0f8adbd9205389356f2303d/gitlab.com/security/bots) ダッシュボード（管理者アクセスのみ）では、
他の Cloudflare ダッシュボードと同じようにフィルタリングできます。
他のすべてのオプションを使い果たした後に、
自動化か人間のリクエストかの可能性を判断するのに役立ちます。

<details>
<summary>Cloudflare Bot Analytics を表示するにはクリック</summary>

![Cloudflare Bot Analytics Example](/images/handbook/engineering/infrastructure/rate-limiting/troubleshooting/cloudflare-bot-analytics.png)

</details>

## HAProxy

HAProxy は `gitlab.com` へのリクエストをスロットリングするためには使用されていませんが、
レジストリや Pages に関連するレート制限を調査している場合は、
[HAProxy Logging runbook](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/frontend/haproxy-logging.md) を参照してください。

## アプリケーション<a id="アプリケーション"></a> {#application}

GitLab アプリケーションには二つの主要なスロットリングの仕組みがあり、どちらも LabKit を使用します。

- [LabKit リクエストレートリミッター](/handbook/engineering/infrastructure-platforms/rate-limiting/#labkit-request-rate-limiter)は、`throttle_authenticated_api` などのリクエスト制限と、GitLab.com のティア別制限を適用します。[Rack::Attack](/handbook/engineering/infrastructure-platforms/rate-limiting/#rackattack-fallback) がリクエストを制限するのは、LabKit のコホートフラグが無効な場合だけです。
- [ApplicationRateLimiter](/handbook/engineering/infrastructure-platforms/rate-limiting/#applicationratelimiter) は、プロジェクトのエクスポートなど特定の操作を制限します。

いずれも `auth_json.log`（`json.subcomponent: auth_json`）に記録し、その内容は Kibana の Rails ログに転送されます。

| リミッター | `json.message` | ステータス | 記録されるタイミング |
| --- | --- | --- | --- |
| LabKit リクエストレートリミッター | `Rate_Limit_Block` | `429` | ブロックした一部のリクエストのみ。[LabKit レートリミッター](#labkit-rate-limiter)を参照してください。 |
| Rack::Attack によるスロットリング | `Rack_Attack`、`json.env: throttle` | `429` | Rack::Attack のフォールバックが有効な間、制限したすべてのリクエストを記録します。 |
| 認証失敗によるアクセス禁止 | `Rack_Attack`、`json.env: blocklist` | `403` | アクセス禁止の開始時に 1 行、その間に拒否したリクエストごとに 1 行を記録します。[認証失敗によるアクセス禁止](#failed-authentication-ban)を参照してください。 |
| ApplicationRateLimiter | `Application_Rate_Limiter_Request` | `429` | コントローラーや API エンドポイントで `check_rate_limit!` によって制限されたリクエスト、およびそこで捕捉した `RateLimitedService` エラーを記録します。バックグラウンドジョブなどで `throttled?` を直接呼び出して確認した制限は記録しません。 |

これらのすべての行と Rails リクエストログには `json.remote_ip` が含まれるため、このフィールドで絞り込むとすべてを検索できます。
`Rate_Limit_Block` と Rack::Attack のスロットリングの行には `json.meta.remote_ip` が含まれません。GitLab がリクエストのコンテキストを設定する前に、Rack ミドルウェアが書き込むためです。

Grafana の[レート制限の概要](https://dashboards.gitlab.net/d/rate-limiting-main/rate-limiting3a-overview)と[レート制限の詳細](https://dashboards.gitlab.net/d/rate-limiting-detail/rate-limiting-detail)ダッシュボードで、すべての傾向を確認できます。
詳細ダッシュボードの Workhorse 429 パネルには、アプリケーション層のすべてのリミッターからクライアントに返された `429` レスポンスの数が表示されます。

### クイックリンク

- [メトリクス：レート制限の概要ダッシュボード](https://dashboards.gitlab.net/d/rate-limiting-main/rate-limiting3a-overview)
- [メトリクス：レート制限の詳細ダッシュボード](https://dashboards.gitlab.net/d/rate-limiting-detail/rate-limiting-detail)
- [ログ：RackAttack と LabKit レートリミッター](https://log.gprd.gitlab.net/app/discover#/view/0026cc97-6b9a-445a-a364-7197e04053a2?_g=())
- [ログ：ApplicationRateLimiter](https://log.gprd.gitlab.net/app/discover#/view/2d2cf10e-b22a-4c07-bbda-45bb665c31ee?_g=())
- [ログ：レート制限ダッシュボード](https://log.gprd.gitlab.net/app/r/s/AJDZC)
- [ランブック：429 の発生元を特定する](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/rate-limiting/labkit-cohort-flags.md#find-the-source-of-a-429)

### LabKit レートリミッター {#labkit-rate-limiter}

デフォルトでは LabKit レートリミッターがリクエストを制限します。
ブロックされたリクエストのレスポンスには `RateLimit-*` ヘッダーが含まれます。リクエストはコントローラーや API エンドポイントに到達しないため、`production_json` や `api_json` には記録されません。
代わりに、GitLab は Rails ログに `json.subcomponent: auth_json` を含む `Rate_Limit_Block` 行を記録します。

LabKit はブロックしたリクエストのうち、各時間枠で最初にルールの上限を超えたリクエストと、その後、件数が上限の 2 の累乗倍（2 倍、4 倍、8 倍など）に達したリクエストだけを記録します。
ルールが対象とするクライアントごとに件数を集計します。
したがって、ログの行数は `429` の件数とは異なり、Workhorse の `correlation_id` と一致するログも通常は見つかりません。

[RackAttack/LabKit ログ](https://log.gprd.gitlab.net/app/discover#/view/0026cc97-6b9a-445a-a364-7197e04053a2?_g=())では、`Rack_Attack` と `Rate_Limit_Block` の両方の行を確認できます。
`json.message: Rate_Limit_Block` で絞り込んだ後、次の項目で検索してください。

- IP アドレスは `json.remote_ip` で検索します。
- ルールがカウントしたクライアントは `json.counted_by.ip` で検索します。認証済みのリクエスト元ごとにカウントするルールでは、`json.counted_by.requester_type` と `json.counted_by.requester_id` を使用します（`requester_type` は `user` または `deploy_token`）。
- スロットルは `json.matched`、LabKit ルールは `json.rule` で検索します。
- パスは `json.path` で検索します。

`json.limit`、`json.period_s`、`json.count` から、そのルールの上限と、クライアントがどれだけ上限を超えたかが分かります。
`json.remote_ip`、`json.matched`、`json.path` は `Rack_Attack` 行と同じフィールド名なので、一つのフィルターで両方のログを検索できます。
`json.path` にクエリ文字列は含まれません。

GitLab.com のティア別ルールにはスロットルがないため、`json.matched` には `unauthenticated_traffic_per_ip` などのルール名が入ります。
`unauthenticated_paid_namespace_traffic_per_ip` ルールでは、レスポンスに `RateLimit-Name: unauthenticated_traffic_per_ip` を返し、ログの `json.matched` にはそのルール自身の名前を記録します。そのため両方の名前で検索してください。

{{% alert title="注" color="primary" %}}
2026 年 11 月 5 日までは、`Rate_Limit_Block` 行の `applies_to` フィールドの構造がルールによって異なり、Elasticsearch がインデックスのマッピングに合わない行を拒否していました。
そのため、2026 年 11 月 5 日以前のデータを含む GitLab.com のインデックスでは、一部のルールの `Rate_Limit_Block` 行が Kibana に表示されない場合があります。
その期間を調べる際は、顧客から提供された `RateLimit-Name` ヘッダーを使用してください。
{{% /alert %}}

カウントされてもブロックされなかったリクエストでは、Rails のリクエストログ（`production_json` と `api_json`）の `json.rate_limit_state` に、そのリクエストをカウントした LabKit ルールが記録されます（例：`rack_request:authenticated_api:allow`）。
この情報は、顧客が上限に近づいているときや、ある種類のリクエストをどのスロットルがカウントしているかを調べるときに役立ちます。

`rate_limiter_endpoint_block_summary` フィーチャーフラグが有効な場合、各 Puma ワーカーは約 15 分ごとに `auth_json.log` に `rate_limit_block_summary` 行を記録します。
この行には、エンドポイントとルールの組み合わせごとにブロックしたリクエスト数（`json.endpoint_id`、`json.rate_limit_rule`、`json.block_count`）が記録されます。個別の組み合わせは各ワーカーにつき最大 5 件で、それを超える分は `endpoint_id` と `rate_limit_rule` を `other` に設定した 1 行にまとめます。
全ワーカーの `json.block_count` を合計すれば、サンプリングされた `Rate_Limit_Block` 行からは分からない、実際のブロック件数を求められます。
フィールドについては、[`rate_limit_block_summary` メッセージ](https://docs.gitlab.com/administration/logs/#rate_limit_block_summary-messages)を参照してください。

フィールドの全一覧は、ランブックの [429 の発生元を特定する](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/rate-limiting/labkit-cohort-flags.md#find-the-source-of-a-429)とドキュメントの [`Rate_Limit_Block` メッセージ](https://docs.gitlab.com/administration/logs/#rate_limit_block-messages)を参照してください。

### RackAttack

Rack::Attack がリクエストを制限するのは、六つの LabKit コホートのフィーチャーフラグのいずれかが無効な場合のみです。
デフォルトでは六つすべてが有効で、Rack::Attack はすべてのリクエストを許可します。
この場合、`Rack_Attack` のスロットリング行も `gitlab_rack_attack_*` メトリクスも記録されないため、Rack::Attack のパネルや検索結果が空でも正常です。
フラグについては [LabKit のコホートフラグ](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/rate-limiting/labkit-cohort-flags.md)を参照してください。

フォールバックが有効な場合、Rack::Attack が制限したリクエストのレスポンスには `RateLimit-*` ヘッダーが含まれます。[RackAttack ログ](https://log.gprd.gitlab.net/app/discover#/view/0026cc97-6b9a-445a-a364-7197e04053a2?_g=())を `json.message: Rack_Attack` と `json.env: throttle` で絞り込み、次の項目で検索してください。

- IP アドレスは `json.remote_ip` で検索します。
- ユーザーは `json.user_id` または `json.meta.user`、デプロイトークンは `json.deploy_token_id` で検索します。
- スロットルは `json.matched` で検索します。
- パスは `json.path` で検索します。

`json.env: track` の行はドライランモードのスロットルが出力したもので、ユーザーには影響しません。

### 認証失敗によるアクセス禁止 {#failed-authentication-ban}

[Git とコンテナレジストリの認証失敗によるアクセス禁止](https://docs.gitlab.com/user/gitlab_com/rate_limits/#git-and-container-registry-failed-authentication-ban)では、1 分間に 300 件の認証リクエストが失敗した IP アドレスに対して、15 分間 `403 Forbidden` を返します。
認証が成功するとカウントはリセットされます。
IPv6 では、個々のアドレスに代わってクライアントのネットワークが禁止対象になる場合があります。

禁止中は、有効な認証情報を使用しても、期間が終了するまで `403 Forbidden` が返ります。
Git over HTTPS の場合、レスポンス本文は `Too many failed authentication attempts from this IP` です。
コンテナレジストリの場合は、`Access denied: too many failed authentication attempts from this network` というメッセージを伴う `DENIED` エラーが返ります。
[RackAttack/LabKit ログ](https://log.gprd.gitlab.net/app/discover#/view/0026cc97-6b9a-445a-a364-7197e04053a2?_g=())には、`json.env: blocklist` を含む次の 2 種類の行が記録されます。

- アクセス禁止の開始時に、`json.message` が `Rack_Attack: Git auth failures has exceeded the threshold. IP has been temporarily banned from Git auth.` の行を 1 行記録します。この行には、認証に失敗したユーザー名を示す `json.login` も含まれます。
- アクセス禁止中に拒否された各リクエストについて、`json.message` が `Rack_Attack` の行を 1 行ずつ記録します。

GitLab.com では `use_labkit_git_basic_auth_ban` フィーチャーフラグが有効なので、アクセス禁止の開始時にそのことを示す行が記録されます。
このフラグが無効な場合、Rack::Attack によるアクセス禁止の実装では、開始時の行が記録されることはまれです。代わりに、リクエストごとの行で禁止の有無を確認してください。

次の項目で絞り込んでください。

- IP アドレスは `json.remote_ip` で検索します。
- パスは `json.path` で検索します。
- HTTP メソッドは `json.request_method` で検索します。このログのフィールド名は `method` ではなく `request_method` です。

アクセス禁止に至る前の認証失敗は、たとえば `Repositories::GitHttpController` や `JwtController` の Rails リクエストログに `json.status: 401` として記録されます。

### ApplicationRateLimiter

[ApplicationRateLimiter ログ](https://log.gprd.gitlab.net/app/discover#/view/2d2cf10e-b22a-4c07-bbda-45bb665c31ee?_g=())（`json.message: Application_Rate_Limiter_Request`）では、次の項目で絞り込めます。

- IP は `json.remote_ip` または `json.meta.remote_ip` で検索します。
- ユーザーは `json.username`、`json.user_id`、`json.meta.user`、`json.meta.client_id` のいずれかで検索します。
- プロジェクトは `json.meta.project` で検索します。
- スロットルは `json.env` で検索します。この値は、レート制限キーに `_request_limit` を付けたものです（例：`project_download_export_request_limit`）。
- パスは `json.path` で検索します。

### Workhorse

Cloudflare、RackAttack、LabKit レートリミッター、または ApplicationRateLimiter でリクエストが見つからない場合は、
[Workhorse ログ](https://log.gprd.gitlab.net/app/discover#/view/7b6dc396-5b27-4e86-b150-72b476255faf?_g=()) でレート制限されたレスポンスを検索できます。

- `json.remote_ip` を使用した IP
- `json.uri` を使用したパス
- `json.status` を使用したステータス

LabKit はブロックしたリクエストの一部だけをログに記録するため、Workhorse ログに `429` があり、対応する `Rate_Limit_Block` 行がなくても、LabKit レートリミッターがブロックした可能性が高いです。
同じレート制限の時間枠内で、それより前の同じ IP アドレスまたはユーザーの `Rate_Limit_Block` 行を確認してください。

## さらなる支援の要請 {#requesting-further-assistance}

このトラブルシューティングガイドに従っても探している結果が見つからない場合は、
以下の機密 Issue テンプレートのいずれかを使って、さらに支援を求めることができます。

- [Cloudflare Troubleshooting](https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/issues/new?issuable_template=Cloudflare%20Troubleshooting)
- [ユーザーのアプリケーションレート制限設定](https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/issues/new?issuable_template=request-application-rate-limiting)
- [ユーザーの Cloudflare または HAProxy のレート制限設定](https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/issues/new?issuable_template=request-rate-limiting)

## 追加リソース

- [Support Workflows: IP Blocks](/handbook/support/workflows/ip-blocks/)
- [Runbooks: Rate Limiting](https://gitlab.com/gitlab-com/runbooks/-/tree/master/docs/rate-limiting)
- [Runbooks: Cloudflare](https://gitlab.com/gitlab-com/runbooks/-/tree/master/docs/cloudflare)
- [ドキュメント：リクエストをカウントまたはブロックしたレート制限を特定する](https://docs.gitlab.com/rate_limits/precedence/#identify-the-rate-limit-that-counted-or-blocked-a-request)
- [ランブック：LabKit のコホートフラグ](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/rate-limiting/labkit-cohort-flags.md)
