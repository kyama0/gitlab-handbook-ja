---
title: 開発エスカレーションプロセス（廃止）
upstream_path: /handbook/engineering/workflow/development-processes/infra-dev-escalation/process/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T08:28:20+00:00"
translator: claude
stale: false
lastmod: "2026-12-03T17:27:39-08:00"
---

{{% alert title="プロセス廃止（1 月 5 日付）" color="warning" %}}
開発エスカレーションプロセスは 1 月 5 日付で廃止されました。専門家の支援が必要な場合は、**Tier 2 オンコールプログラム**を利用してください。
{{% /alert %}}

## プロセスの変更 {#process-change}

開発エスカレーションプロセスは廃止されました。このプロセスは当初、Infrastructure 部門に Rails モノリスのサポートを提供するために設けられました。その後、Infrastructure と Support の両チームにアプリケーション全般のサポートを提供するようになりました。しかし、アプリケーションの範囲が広がり、対応が必要な領域について、1 人のオンコールエンジニアが専門知識を持っていることを期待するのは難しくなりました。

## 代替手段 {#what-to-use-instead}

GitLab の Act 2 の R&D 原則では、最初のコミットから本番環境での安定稼働まで、オンコールを含めて機能チームが自分たちのサービスを担当します。サービスの一次対応は、そのサービスの担当チームが担います。[Tier 1 のサービスチームローテーション](/handbook/engineering/infrastructure-platforms/incident-management/on-call/tier-1/#tier-1-for-service-teams-steoc)では直接呼び出しを受け、直接の呼び出しを引き継ぐまでは Tier 2 オンコールプログラムの専門家として対応します。

専門家の支援が必要なエスカレーションには、**[Tier 2 オンコールプログラム](/handbook/engineering/infrastructure-platforms/incident-management/on-call/tier-2/)**を利用してください。

緊急ではない問題には、次の方法があります。

1. `security` ラベルを付け、`@gitlab-com/security/appsec` チームをメンションして、[Application Security のトリアージローテーション](/handbook/security/product-security/security-platforms-architecture/application-security/)の一環として通知されるようにします。
1. `infradev` ラベルを付けて、[Infra/Dev トリアージボード](https://gitlab.com/groups/gitlab-org/-/boards/1193197?label_name[]=gitlab.com&label_name[]=infradev)に取り上げられるようにします。
1. 該当するプロダクトステージまたはグループの Slack チャンネルに相談します。
1. Slack の [#is-this-known](/handbook/communication/#asking-is-this-known) チャンネルで質問します。
