---
title: "レート制限"
description: "このページは GitLab のレート制限ドキュメントを単一の情報源に集約するために存在します。現在のレート制限の状態を反映することを意図しており、ターゲットオーディエンスはオペレーター（SRE およびサポートチームメンバー）です。"
upstream_path: /handbook/engineering/infrastructure-platforms/rate-limiting/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
translated_at: "2026-12-12T08:04:49+09:00"
translator: claude
stale: false
lastmod: "2026-12-11T12:22:04+05:30"
---

## 概要 {#overview}

レート制限は、設定された時間枠内にユーザーまたは IP アドレスが行えるリクエスト数を制限することで、セキュリティとパフォーマンスを向上させる GitLab の重要な機能です。GitLab のレート制限アプローチは乱用を防ぎ、公平なリソース割り当てを確保し、システムの安定性を維持し、潜在的な攻撃から効果的に保護し、信頼性の高いユーザー体験を保証します。

レート制限されたリクエストは `429 - Too Many Requests` レスポンスを返します。

## プロセス {#processes}

- レート制限の変更には[変更リクエスト](../change-management/#change-request-workflows)が必要です。
- ユーザーのアプリケーションレート制限設定について支援を求める場合は、[アプリケーションレート制限のリクエストテンプレート](https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/issues/new?issuable_template=request-application-rate-limiting)を使用してください。
- ユーザーの Cloudflare または HAProxy のレート制限設定について支援を求める場合は、[レート制限のリクエストテンプレート](https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/issues/new?issuable_template=request-rate-limiting)を使用してください。
- 適用除外を希望する社内チームは、[レート制限のバイパスポリシー](/handbook/engineering/infrastructure-platforms/rate-limiting/bypass-policy/)を参照してください。

## GitLab レート制限アーキテクチャ {#gitlab-rate-limit-architecture}

### GitLab.com {#gitlabcom}

```mermaid
flowchart TD
    A[Internet]
    A -->|gitlab.com| D(Cloudflare WAF)
    A -->|customers.gitlab.com| F
    subgraph ide3 [Cloudflare WAF]
        D[gitlab.com zone]
        F[customers.gitlab.com zone]
    end
    A -->|*.gitlab.io| K
    A -->|registry.gitlab.com| N
    D --> G
    F --> H
    G[https + ssh]
    subgraph ide2 [GitLab]
        subgraph ide1 [HAProxy]
            N[registry_https]
        end
        H[nginx]
        K[pages kubernetes limits]
        K-->M[pages application limits]
        I["LabKit request rate limiter (Rack::Attack fallback)"]
        J["Gitlab::ApplicationRateLimiter (LabKit)"]
    end
    G --> I
    G --> J
```

### Cloud Connector {#cloud-connector}

```mermaid
flowchart LR
  A[Internet]
  subgraph cf [Cloudflare WAF]
      E[cloud.gitlab.com zone]
  end
  subgraph G [GitLab]
    subgraph cc_be [CloudRun / GKE]
      F[Cloud Connector backends]
    end

    subgraph GKE
      C[gitlab.com]
    end

    subgraph AWS
      D[GitLab Dedicated]
    end
  end

  E --> F
  A -->|cloud.gitlab.com| E
  C -->|cloud.gitlab.com| E
  D -->|cloud.gitlab.com| E
```

GitLab.com では複数のレイヤーにレート制限が存在し、上記のボックスで囲まれた各領域がレート制限が実装されている場所を表しています。

### 制限 {#limits}

重複を最小限に抑えるため、現在有効なレート制限を確認するには以下のソースを参照してください:

<table>
<tr>
<th>
Cloudflare
</th>
<td>

- GitLab.com:
  - [Cloudflare ダッシュボード](https://dash.cloudflare.com/852e9d53d0f8adbd9205389356f2303d/gitlab.com/security/waf/rate-limiting-rules)
  - [ベース Cloudflare ルール Terraform](https://gitlab.com/gitlab-com/gl-infra/terraform-modules/cloudflare/cloudflare-waf-rules)（Dedicated と共有）。
  - [GitLab.com Cloudflare ルール Terraform](https://ops.gitlab.net/gitlab-com/gl-infra/config-mgmt/-/blob/main/environments/gprd/cloudflare-custom-rules.tf)
- Cloud Connector:
  - [Cloudflare ダッシュボード](https://dash.cloudflare.com/852e9d53d0f8adbd9205389356f2303d/cloud.gitlab.com/security/waf/rate-limiting-rules)
  - [ランブック + TF リンク](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/cloud_connector/README.md#rate-limiting)

</td>
</tr>

<tr>
<th>
アプリケーション
</th>
<td>

- [アプリケーション設定](https://gitlab.com/admin/application_settings/network)（管理者のみアクセス可能）
  - `User and IP Rate Limits` と `Protected Paths` を参照してください
- [ランブック：管理者エリアのレート制限](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/rate-limiting/admin-area-limits.md)。各設定に対応するスロットル名と LabKit コホートを確認できます。
- [GitLab.com ドキュメント](https://docs.gitlab.com/user/gitlab_com/rate_limits/)（手動で公開）。ティアに応じた[プラン別レート制限](https://docs.gitlab.com/user/gitlab_com/rate_limits/#rate-limits-by-plan)も扱います。

</td>
</tr>

</table>

### バイパス {#bypasses}

[公開されているレート制限](https://docs.gitlab.com/user/gitlab_com/#rate-limits-on-gitlabcom)はすべての顧客とユーザーに例外なく適用されます。

バイパスを求める顧客または内部チームは[レート制限バイパスポリシー](/handbook/engineering/infrastructure-platforms/rate-limiting/bypass-policy/)を参照してください。

## トラフィック管理レート制限 {#traffic-management-rate-limits}

### Cloudflare {#cloudflare}

Cloudflare は、受信トラフィックのネットワークエッジに位置する「最外層」の保護として機能します。私たちは Cloudflare の標準的な DDoS（分散型サービス拒否）保護と、SSH 経由の git を保護するための [Spectrum](https://www.cloudflare.com/en-us/application-services/products/cloudflare-spectrum/)を使用しています。

Cloudflare でのレート制限の適用方法:

<table>
<tr>
<th>
Gitlab.com ページルール
</th>
<td>

- [config-mgmt](https://ops.gitlab.net/gitlab-com/gl-infra/config-mgmt/-/blob/main/environments/gprd/cloudflare-pagerules.tf)の Terraform で設定されています。
- URL パターンマッチング。
- Cloudflare の DDoS 介入とキャッシング（バイパス、セキュリティレベルなど）を制御します。
- デフォルトではレート制限は設定されていませんが、攻撃を受けている時に有効にできます

</td>
</tr>
<tr>

<th>
Gitlab.com レート制限
</th>
<td>

- Dedicated と共有された[ベース制限](https://gitlab.com/gitlab-com/gl-infra/terraform-modules/cloudflare/cloudflare-waf-rules/-/blob/main/cloudflare-rate-limits.tf)と [GitLab.com 固有のもの](https://ops.gitlab.net/gitlab-com/gl-infra/config-mgmt/-/blob/main/environments/gprd/cloudflare-custom-rules.tf)を持つ `config-mgmt` の Terraform で設定されています。
- 幅広いケースをカバーします:
  - `IP` ごとのグローバル制限
  - IP スコープの誤検知を避けるためのレートカウンターとして、`session`（クッキー）または `tokens`（ヘッダー）ごとのグローバル制限（例: 1 つの IP の背後にいる多数のユーザー、VPN）
- エンドポイント固有の制限。
- アプリケーションレート制限とは独立しています。

</td>
</tr>

<th>
Cloud Connector レート制限
</th>
<td>

- Terraform で設定されています（[ランブックリンク](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/cloud_connector/README.md#cloudflare)を参照）。
- IDE などのエンドユーザークライアントと、GitLab Rails インスタンス（GL.com、SM、Dedicated）の両方からのリクエストをスロットリングします。
- リクエストがどこから発生したかに関わらず、任意の GitLab ユーザーの匿名グローバルユーザー ID に対してカウントされます。
- 主に AI ベンダー制限など水平スケールできないリソースの消費をスロットリングするために使用されます。
- Cloud Connector バックエンドごとに個別に設定できます。

</td>
</tr>

</table>

**注：** Cloudflare は _アプリケーションを認識しておらず_、ユーザーとグループへのマッピング方法を知りません。

Cloudflare はまた、以下からの一部のリクエストに `X-GitLab-Rate-Limit-Bypass` ヘッダーを適用する責任があります:

- レガシーの顧客 IP レート制限バイパス
- 統合を持つサードパーティベンダー
- 内部インフラ

ヘッダーが適用される条件の完全なリストについては、[この設定](https://ops.gitlab.net/gitlab-com/gl-infra/config-mgmt/-/blob/main/environments/gprd/cloudflare-transform-rules.tf)を参照してください。

[Cloudflare ランブック](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/cloudflare/)には、このインフラレイヤーの設定に関する詳細が含まれています。

Cloudflare レート制限の変更には[変更リクエスト](../change-management/#change-request-workflows)が必要であり、実装前に[Production Engineering::Networking & Incident Management](https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/issues/new?issuable_template=request-rate-limiting) SRE チームと議論する必要があります。

### HAProxy {#haproxy}

GitLab のトラフィック管理レート制限の大部分は HAProxy から Cloudflare に移行されています（詳細については[機密 Issue](https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/issues/24699)を参照してください）。

ただし、HAProxy はそのコンポーネントが Cloudflare でフロントされていないため、レジストリのレート制限を引き続き担当しています。詳細については [レジストリ](#registry)を参照してください。

現在 HAProxy は、限られた数の特殊なパスに `X-GitLab-Rate-Limit-Bypass` を適用することも担当しています。リストは[ここ](https://gitlab.com/gitlab-cookbooks/gitlab-haproxy/-/blob/master/templates/default/frontends/https.erb?ref_type=heads#L40-43)にあります。このロジックを Cloudflare に移行する[作業が進行中](https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/issues/26205)です。

## アプリケーションレート制限 {#application-rate-limits}

アプリケーションはリクエスト元（ユーザー、デプロイトークン、プロジェクト、プラン）を識別できるため、アプリケーションのレート制限では Cloudflare よりも詳しい情報に基づいてトラフィックを管理できます。

GitLab はアプリケーションのレート制限を Rack Attack から [LabKit レート制限 SDK](https://gitlab.com/gitlab-org/ruby/gems/labkit-ruby/-/blob/master/lib/labkit/rate_limit/README.md) に移行しました。
LabKit によるリクエストレート制限は GitLab 19.3 以降[デフォルトで有効](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/250401)です。現在はどちらのアプリケーションレートリミッターも LabKit を使い、レート制限用の Redis インスタンスにカウンターを保存します。

| 仕組み | 制限対象 | 実行場所 | ログメッセージ |
| --- | --- | --- | --- |
| [LabKit リクエストレートリミッター](#labkit-request-rate-limiter) | ルート群へのリクエスト数。IP アドレスまたは認証済みのリクエスト元単位 | Rack ミドルウェア。リクエストがコントローラーや API エンドポイントに到達する前 | `Rate_Limit_Block` |
| [Rack::Attack によるフォールバック](#rackattack-fallback) | LabKit のコホートフラグが一つでも無効な場合、LabKit が許可したリクエストに対してすべてのスロットルを評価 | LabKit ミドルウェアの直下にある Rack ミドルウェア | `Rack_Attack` |
| [ApplicationRateLimiter](#applicationratelimiter) | Issue の作成やプロジェクトエクスポートのダウンロードなど、個々の操作 | コントローラー、API エンドポイント、サービス、ワーカーのコード | `Application_Rate_Limiter_Request` |
| [プラン別の上限](https://gitlab.com/gitlab-org/gitlab/-/blob/master/app/helpers/plan_limits_helper.rb) | プロジェクトの Webhook 数など、リソースの個数 | モデルのバリデーション | なし |

三つのレートリミッターは `auth_json.log` に書き込みます。このログは Kibana の Rails ログに転送されます。検索方法は[レート制限のトラブルシューティング](/handbook/engineering/infrastructure-platforms/rate-limiting/troubleshooting/#application)を参照してください。

GitLab にアプリケーションの制限を追加する方法は、[アプリケーション制限の開発](https://docs.gitlab.com/development/application_limits/)を参照してください。

### 概要 {#overview-1}

GitLab.com のリクエストレート制限の多くは 60 秒単位でリクエスト数を集計しますが、例外もあります。
たとえば、仮想レジストリの制限は 15 秒、プロジェクト一覧と `/api/v4/users/:id` の制限は 10 分、ティア別の継続レート制限は 1 時間単位です。
各制限の集計期間は [GitLab.com のレート制限](https://docs.gitlab.com/user/gitlab_com/rate_limits/)を確認してください。

<table>
<tr>
<th>

カテゴリ

</th>
<th>

識別子

</th>
</tr>

<tr>
<th>

未認証

</th>
<td>

IP アドレス

</td>
</tr>

<tr>
<th>

認証済み

</th>
<td>

リクエストレート制限ではユーザーまたはデプロイトークン。ApplicationRateLimiter の制限ではユーザー、プロジェクト、グループ、パスなどの任意の組み合わせ。

</td>
</tr>

<tr>
<th>

保護されたパス

</th>
<td>

設定可能なパスの一覧（例：`/users/sign_in`）

</td>
</tr>

</table>

### LabKit リクエストレートリミッター {#labkit-request-rate-limiter}

`Gitlab::Middleware::LabkitRackRateLimit` ミドルウェアは、**Admin** > **Settings** > **Network** で設定したリクエストレート制限を適用します。`throttle_authenticated_api`、`throttle_unauthenticated_web`、Git HTTP と Git LFS の制限、保護対象パスなどが該当します。
Warden がリクエストを認証した後、リクエストがコントローラーまたは Grape エンドポイントに届く前に実行されます。

- 各スロットルは LabKit のルールです。上限と集計期間は引き続きアプリケーション設定と `Gitlab::RackAttack` のスロットル定義から取得するため、スロットル名（`throttle_*`）は変わりません。
- 汎用リミッターでは決まった順序でルールを確認し、最初に一致した有効なルールがリクエストを集計します。保護対象パス、プロジェクト単位の Git、MCP サーバー、インシデント管理の制限は、それぞれ別に集計します。適用順序と除外対象は[リクエストレート制限の優先順位](https://docs.gitlab.com/rate_limits/precedence/)を参照してください。
- ブロックされたリクエストへの応答は `429` で、本文（`Retry later`）と `RateLimit-*` ヘッダーは Rack::Attack のものと同じです。クライアントからは二つのリミッターを区別できません。
- ブロックされたリクエストはアプリケーションに届かないため、`production_json.log` や `api_json.log` に記録されません。GitLab はその一部を `Rate_Limit_Block` メッセージとして記録します。[トラブルシューティング](/handbook/engineering/infrastructure-platforms/rate-limiting/troubleshooting/#labkit-rate-limiter)を参照してください。

GitLab インスタンスでの設定方法は、[ユーザーと IP のレート制限](https://docs.gitlab.com/administration/settings/user_and_ip_rate_limits/)を参照してください。
GitLab.com 上での運用方法は、[レート制限のランブック](https://gitlab.com/gitlab-com/runbooks/-/tree/master/docs/rate-limiting)を参照してください。

#### ティア別のレート制限（GitLab.com のみ） {#tier-aware-rate-limits-gitlabcom-only}

GitLab.com は、[プラン別のレート制限](https://docs.gitlab.com/user/gitlab_com/rate_limits/#rate-limits-by-plan)（Free、Premium、Ultimate）と、IP アドレスからの未認証トラフィックに対する 1 時間あたり 60 リクエストの上限も適用します。
これらは LabKit のルールで、Rack::Attack に対応するルールはありません。
いずれのルール名にも `_traffic_per_` が含まれます。たとえば `unauthenticated_traffic_per_ip` や `burst_traffic_per_user_free_plan` です。
`expired_oauth_token_traffic_per_token` など、プラン別の制限以外にも、名前に `_traffic_per_` を含む GitLab.com 固有の LabKit ルールがあります。
各プランの制限、プランごとの MCP の継続レート制限、未認証の制限、未認証の GraphQL の制限には、それぞれ `_info` と `_enforce` の一対のフィーチャーフラグがあります。そのため、観測モードと適用モードの切り替えにデプロイは不要です。MCP のバースト制限にはフラグがありません。
`_enforce` フラグは、対応する `_info` フラグも有効な場合にのみ機能します。

匿名の GraphQL リクエストには専用の上限 `unauthenticated_graphql_traffic_per_ip`（IP アドレスごとに 1 時間あたり 240 リクエスト）があります。
この上限が適用されると、匿名の GraphQL リクエストは 1 時間あたり 60 リクエストという共通の上限ではなく、専用の上限に算入されます。この適用には未認証の制限も有効である必要があります。
それまでは共通の上限に算入されます。
`unauthenticated_traffic_per_ip` の場合と異なり、この制限による `429` には `RateLimit-Limit`、`RateLimit-Observed`、`RateLimit-Remaining` の各ヘッダーが含まれます。

現在適用されているプラン別の制限は、[GitLab.com ドキュメント](https://docs.gitlab.com/user/gitlab_com/rate_limits/#rate-limits-by-plan)を確認してください。
設計については、[ティア別スロットル](https://internal.gitlab.com/handbook/engineering/architecture/design-documents/rate-limiting/tier-aware-throttles/)（社内限定）を参照してください。

<a id="rackattack"></a>

### Rack::Attack によるフォールバック {#rackattack-fallback}

LabKit への移行が完了するまで、Rack::Attack もインストールされています。
六つのフィーチャーフラグ `rate_limiter_use_labkit_rack_cohort_<1|2|3>` と `rate_limiter_use_labkit_rack_cohort_<1|2|3>_enforce` によって、スロットルのグループ（コホート）ごとに LabKit が制限を適用するかどうかを制御します。六つともデフォルトで有効です。

- 六つのフラグがすべて有効な場合は、LabKit がすべての制限を適用し、Rack::Attack はすべてのリクエストを許可します。そのため Rack::Attack はスロットリングを行わず、`Rack_Attack` のスロットリングのログ行も `gitlab_rack_attack_*` メトリクスも出力しません。これが想定される状態です。
- フラグが一つでも無効な場合、LabKit が許可したリクエストに対して、Rack::Attack がすべてのスロットルを改めて評価します。Rack::Attack はルールの順序を使わないため、一つのリクエストが複数のスロットルで集計されることがあります。

コホートフラグは GitLab 19.7 で削除する予定です（[production-engineering#29663](https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/work_items/29663)）。
インシデント時にどのフラグを変更するかは、[LabKit コホートフラグ：症状別の対応](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/rate-limiting/labkit-cohort-flags.md)を参照してください。

Git およびコンテナレジストリの[認証失敗によるブロック](https://docs.gitlab.com/user/gitlab_com/rate_limits/#git-and-container-registry-failed-authentication-ban)は、リクエストのスロットリングとは別の仕組みです。
設定には `rack_attack.git_basic_auth` を使用します。`use_labkit_git_basic_auth_ban` フィーチャーフラグによって Rack::Attack と LabKit のどちらで実行するかが決まります。GitLab.com のブロックには LabKit を使います。
どちらも `env: blocklist` の `Rack_Attack` メッセージを記録します。[認証失敗によるブロック](/handbook/engineering/infrastructure-platforms/rate-limiting/troubleshooting/#failed-authentication-ban)を参照してください。

### ApplicationRateLimiter {#applicationratelimiter}

`Gitlab::ApplicationRateLimiter` は一つの操作を制限します。コントローラー、API、サービス、ワーカーのレベルでスロットリングできるため、リクエストレート制限より柔軟な制御が必要な場合に使います。
各レート制限キーは LabKit ルールであり、[`supported_rate_limits.rb`](https://gitlab.com/gitlab-org/gitlab/-/blob/master/lib/gitlab/application_rate_limiter/labkit_adapter/supported_rate_limits.rb)（および対応する EE 側のファイル）に登録します。
集計単位は各制限が定め、任意の値を組み合わせられます。ユーザー単位やプロジェクト単位（または両方）が一般的ですが、ほかの値でも構いません。たとえば `raw_blob` はプロジェクトとパスの組み合わせで集計します。

- `check_rate_limit!` で検査するリクエストは、レート制限の適用除外を示すヘッダーに従います。ユーザーの許可リストに対応する制限もあります。グループ単位またはプロジェクト単位の適用除外はありません。
- 上限に達すると GitLab は `429` レスポンスを返し、`Application_Rate_Limiter_Request` メッセージを記録します。`env` フィールドにはレート制限キーの末尾に `_request_limit` を付けた値が入ります（例：`project_download_export_request_limit`）。
- これらの制限は `RateLimit-*` のクォータヘッダーには反映されません。[ヘッダー](#headers)を参照してください。

これらのレート制限を追加する手順は [GitLab ドキュメント](https://docs.gitlab.com/development/application_limits/#implement-rate-limits-using-gitlabapplicationratelimiter)を参照してください。

GitLab に新しいレート制限を導入する詳細については、[製品プロセスハンドブック](/handbook/product/product-processes/#introducing-application-limits)ページを参照してください。

## その他のレート制限 {#other-rate-limits}

### GitLab Pages {#gitlab-pages}

GitLab Pages は CloudFlare の背後になく CDN サポートもないため、レート制限は複数の場所で設定されています:

1. GitLab.com の [Kubernetes 設定](https://gitlab.com/gitlab-com/gl-infra/k8s-workloads/gitlab-com/-/blob/1c12c9ac84921893ac774e95e1087f144dd3b04a/releases/gitlab/values/values.yaml.gotmpl#L492)内。
2. Pages 用の [Go ratelimiter モジュール](https://gitlab.com/gitlab-org/gitlab-pages/-/blob/master/internal/ratelimiter/ratelimiter.go?ref_type=heads)内。

詳細については [Pages レート制限ドキュメント](https://docs.gitlab.com/ee/administration/pages/index.html#rate-limits)を参照してください。

### レジストリ {#registry}

レジストリは Cloudflare でフロントされていません（理由の詳細については[機密 Issue](https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/issues/16468)を参照してください）。アプリケーションレベルの設定もありません（それを追加する[オープンな機能リクエスト](https://gitlab.com/gitlab-org/gitlab/-/issues/438690)はあります）。そのため、レジストリのレート制限が実装されている唯一の場所は [HAProxy 内](https://gitlab.com/gitlab-cookbooks/gitlab-haproxy/-/blob/master/templates/default/frontends/registry_https.erb)です。

レジストリについては利用可能なレート制限の例外はありません。

## ヘッダー {#headers}

レート制限に関する事実上の標準として使われるレスポンスヘッダーの一覧は、[レスポンスヘッダー](https://docs.gitlab.com/administration/settings/user_and_ip_rate_limits/#response-headers)のドキュメントを参照してください。

- `Cloudflare` は、どのリクエストにもレート制限のレスポンスヘッダーを返しません。
- リクエストレートリミッター（LabKit、およびフォールバック時の Rack::Attack）は、共有キャッシュに保存できないレスポンスに対して、適用される最も厳しい制限の `RateLimit-Limit`、`RateLimit-Name`、`RateLimit-Observed`、`RateLimit-Remaining`、`RateLimit-Reset` を返します。スロットリングした場合のレスポンス（`429`）には `Retry-After` と `RateLimit-ResetTime` も含まれます。
- `429` レスポンスの `RateLimit-Name` は、リクエストをブロックしたスロットルまたはティア別ルールの名前です（例：`throttle_authenticated_api`、`unauthenticated_traffic_per_ip`）。LabKit と Rack::Attack は同じヘッダーを送るため、このヘッダーではどちらが `429` を返したのかは分かりません。
- `unauthenticated_traffic_per_ip` からの `429` は `RateLimit-Limit`、`RateLimit-Observed`、`RateLimit-Remaining` を省略し、名前とリセットのヘッダーだけを含みます。
- `ApplicationRateLimiter` の制限はクォータヘッダーには反映されません。Grape API エンドポイントからの `429` には、レート制限キーを値とする `RateLimit-Name` と `Retry-After` が含まれます。それ以外の `ApplicationRateLimiter` のレスポンスにはレート制限ヘッダーはありません。
- Projects、Groups、Users API の制限による `429` レスポンスには、クォータヘッダーは含まれません。

レート制限応答ヘッダーの返却改善については[この Issue](https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/issues/25372)を参照してください。

## クライアントサイドのベストプラクティス {#client-side-best-practices}

レート制限に達するリスクを最小化するために、以下を試すことができます:

1. リトライロジックの実装
    - 失敗した試みに対して[指数バックオフとリトライ](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/retry-backoff.html)を設定します。
    - `429` レスポンスステータスと `Retry-After` ヘッダーを尊重します。
    - 持続的な失敗に対してサーキットブレーカーを実装します。
1. 自動化パイプラインのずらし実行
    - 同時に行われるリクエスト量を削減します。
1. リクエストバッチ処理
    - 可能な場合、複数の操作を単一のリクエストに結合します。
    - クライアントサイドのキュー管理を実装します。
1. キャッシングの実装
    - リクエスト頻度を削減するため可能な場合はレスポンスをキャッシュします。
    - 例えば `If-Modified-Since` を利用した条件付きリクエストを実装します。
1. レート制限されたレスポンスの監視
    - レート制限されたリクエストの予期しない増加をログに記録してアラートを発します。
    - 適用可能な場合はレート制限のレスポンスとヘッダーを追跡します。

## トラブルシューティング {#troubleshooting}

[レート制限トラブルシューティング](/handbook/engineering/infrastructure-platforms/rate-limiting/troubleshooting/)を参照してください。

## 重要なリンク {#important-links}

- [ドキュメント：GitLab.com](https://docs.gitlab.com/user/gitlab_com/rate_limits/)
- [ドキュメント：Self-Managed（および Dedicated）](https://docs.gitlab.com/rate_limits/)
- [ドキュメント：リクエストレート制限の優先順位](https://docs.gitlab.com/rate_limits/precedence/)
- [ドキュメント：アプリケーション制限の開発](https://docs.gitlab.com/development/application_limits/)
- [ランブック：GitLab.com のレート制限](https://gitlab.com/gitlab-com/runbooks/-/tree/master/docs/rate-limiting)
- [ランブック：LabKit コホートフラグの症状別の対応](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/rate-limiting/labkit-cohort-flags.md)
- [ハンドブック：統合レート制限のアーキテクチャ](/handbook/engineering/architecture/design-documents/unified_rate_limiting/)
- [ハンドブック：GitLab.com の IP ブロックの原因の特定](/handbook/support/workflows/ip-blocks/)
