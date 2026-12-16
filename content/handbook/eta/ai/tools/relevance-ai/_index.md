---
title: "Relevance.ai"
description: "Relevance.ai は、全社規模の自律エージェントのための GitLab のエージェント型 AI プラットフォームです。"
upstream_path: /handbook/eta/ai/tools/relevance-ai/
upstream_sha: 60db84426cd8c717ff0748c78a8b0da9058ab5f0
lastmod: "2026-12-16T20:32:06+01:00"
translated_at: "2026-12-17T06:09:44+09:00"
translator: claude
stale: false
---

## GitLab における Relevance.ai とは

Relevance.ai は、全社規模の自律エージェントのための GitLab のエージェント型 AI プラットフォームです。スケジュールに従って、あるいはイベントに応答して動作するエージェントを構築・デプロイ・運用でき、接続済みシステムをまたいで複数ステップのアクションを実行し、各ステップを人間が逐一駆動することなく作業をエンドツーエンドで完遂させることができます。

## Relevance.ai を選ぶとき

エージェントに人間と並んでではなく **GitLab として** 動作してほしいときに、Relevance.ai を選びます。つまり、エージェントが自分自身の権限で動作し、自分自身の ID で送信・実行を行い、ループに人間がいない状態で稼働するということです。

Claude と Glean は、エージェントが特定のチームメンバーに代わって動作し、そのチームメンバーがループに残り続ける、人の作業を補強するエージェントの場面で適切な選択肢です。Claude Managed Agents は Relevance.ai が占める「GitLab として」の領域へと移行し始めているため、これら 2 つのプラットフォームはおそらくオーバーラップすることになります。この状況が進展するなかで、ユースケースごとに正しい選択肢を選びます。

Relevance.ai は、処理の途中で AI による判断が必要なエージェントに使います。ワークフローの全工程をルールで記述できる場合は、[Enterprise Architecture & Intelligent Automation](/handbook/business-technology/enterprise-applications/integrations/)が担当します。Relevance.ai は実行ごとに課金されるため、ルールで処理できる業務に Relevance.ai を使うと費用がかさみ、サポートも難しくなります。「[ETA のどのチームに依頼すればよいですか？](/handbook/eta/#which-eta-team-should-solve-this)」を参照してください。

## アクセスとエンゲージメント

Relevance.ai は現時点ではセルフサービスではありません。ユースケースは Enterprise AI または所属部門の [AI Transformation Owner](/handbook/eta/ai/strategy/hub-and-spoke/) (ATO) を通じて入ってきます。彼らが私たちと作業のスコープを定め、プラットフォームへとルーティングしてくれます。

## ヘルプの受け方

Slack の [**#enterprise-ai-collab**](https://gitlab.enterprise.slack.com/archives/C0AE5DX6SQJ) で質問してください。
