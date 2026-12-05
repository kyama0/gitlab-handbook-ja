---
title: 開発エスカレーションプロセスの概要（廃止）
description: "開発エスカレーションプロセスを廃止した経緯と、それに代わって機能チームが自らのサービスのオンコールを担う仕組みを説明します。"
upstream_path: /handbook/engineering/workflow/development-processes/infra-dev-escalation/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T08:28:20+00:00"
translator: claude
stale: false
lastmod: "2026-12-03T17:27:39-08:00"
---

{{% alert title="プロセス廃止" color="warning" %}}
このページで説明している開発エスカレーションプロセスは廃止されました。現在は、各機能チームが自分たちのサービスのオンコール対応を担っています。[現在の対応体制](#what-replaces-it)を参照してください。
{{% /alert %}}

## このページについて {#about-this-page}

このページでは、開発エスカレーションプロセスを導入した理由と、その後の対応体制を記録しています。旧プロセスへのリンクが引き続き機能するよう、このページを残しています。個々の手順を説明したページにも、[プロセスの廃止](/handbook/engineering/workflow/development-processes/infra-dev-escalation/process/)を明記しています。

## 背景 {#background}

開発エスカレーションプロセスは 2020 年に導入されました。当時 GitLab.com は急速に成長しており、インシデントを通じて、根本原因を特定して適切に修正するにはプロダクトについての深い知識が必要だと分かりました。そこで開発エンジニアが 1 つのオンコールローテーションに参加し、Infrastructure チームからのエスカレーションを受けました。この体制では Infrastructure チームが引き続き一次対応を担い、エスカレーションが必要だと判断した場合に限って、開発のオンコール担当者に相談していました。

アプリケーションの範囲が広がり、対応が必要になり得るあらゆる領域の専門知識を 1 人のオンコールエンジニアが持つことが難しくなったため、このプロセスは廃止されました。また、Infrastructure の対応に付き添うだけのローテーションでは、サービスを構築する人がその運用に責任を持てません。

## 現在の対応体制 {#what-replaces-it}

各チームが信頼できるサービスの構築、デプロイ、運用に責任を持ちます。GitLab の Act 2 の R&D 原則では、最初のコミットから本番環境での安定稼働まで、オンコールを含めて機能チームが自分たちのサービスを担当します。必要な人員を配置し、担当を明確にすることで、チームは障害時のサービス復旧に必要な背景知識、対応能力、権限を持てます。Site Reliability Engineering（SRE）は、インフラストラクチャ、自動化、信頼性エンジニアリング、およびプロダクトチームがサービスの運用責任を果たすのに役立つ実践方法に注力します。

具体的には、次のように対応します。

1. **原則として、サービスの担当チームが Tier 1 を担います。** サービスのアラートが発生したら、まずそのサービスの担当チームが呼び出されます。[サービスチーム向けの Tier 1](/handbook/engineering/infrastructure-platforms/incident-management/on-call/tier-1/#tier-1-for-service-teams-steoc)を参照してください。
1. **Tier 2 は Tier 1 への移行段階です。** まだ直接呼び出されていないチームは、[Tier 2 オンコールプログラム](/handbook/engineering/infrastructure-platforms/incident-management/on-call/tier-2/)を通じて専門家を配置し、[Tier 2 から Tier 1 への移行手順](/handbook/engineering/infrastructure-platforms/incident-management/on-call/tier-2-path-to-tier-1/)に従って Tier 1 に移行します。
1. **SRE は、他に対応できる人がいない場合の担当であり、エスカレーション先です。** SRE のオンコールエンジニアは、共有インフラストラクチャ、応答のなかった呼び出し、担当が手薄な時間帯や領域をカバーし、支援が必要なサービスチームをサポートします。

対応範囲、期待される役割、オンコール後の休暇など、ローテーションの組み方については[オンコールのプロセスとポリシー](/handbook/engineering/infrastructure-platforms/incident-management/on-call/)を参照してください。インシデント対応の進め方については、[インシデント管理](/handbook/engineering/infrastructure-platforms/incident-management/)を参照してください。

## 緊急ではない問題 {#non-urgent-issues}

即時対応が不要な GitLab.com の問題については、手順ページの[代替手段](/handbook/engineering/workflow/development-processes/infra-dev-escalation/process/#what-to-use-instead)に記載されている方法を使用してください。
