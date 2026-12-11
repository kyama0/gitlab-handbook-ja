---
title: "AI Platform"
description: "AI Platform ステージは、AI Gateway、Duo Workflow Service、モデル評価、セマンティックコード検索、モデル選択など、GitLab Duo の機能を支える共通インフラストラクチャとモデルサービスを担当します。"
upstream_path: /handbook/engineering/ai/ai-platform/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
lastmod: "2026-12-02T12:09:58+01:00"
translated_at: "2026-12-12T08:22:27+09:00"
translator: codex
stale: false
---

## 🚀 ミッション {#-mission}

AI Platform ステージは、GitLab Duo の機能を支える共通インフラストラクチャとモデルサービスを提供します。私たちは AI Gateway と Duo Workflow Service の信頼性を維持し、他のチームが利用する評価ツールとセマンティックコード検索を提供します。また、どのモデルを提供し、どのように選択するかにも責任を持ちます。

---

## 🧭 グループ {#-groups}

このステージは二つのグループで構成され、各グループにはそれぞれのチームがあります。

| グループ | 担当領域 | EM | PM | UX |
| ----- | ------------- | -- | -- | -- |
| [AI Core Infra](/handbook/engineering/ai/ai-platform/ai-core-infra/) | AI Gateway と Duo Workflow Service のインフラストラクチャと信頼性、CEF、セマンティックコード検索 | Martin Wortschack | 該当なし | 該当なし |
| [AI Model Services](/handbook/engineering/ai/ai-platform/ai-model-services/) | GitLab Duo の顧客向けモデル層、Duo の稼働状況と接続性、内部イベントと使用量に基づく課金イベント | Mohamed Hamda | Sam Wiskow | 該当なし |

## 👥 リーダーシップ {#-leadership}

{{< group-by-slugs martin-w >}}

---

## 💬 連絡先 {#-where-to-find-us}

### Slack {#slack}

| 対象 | チャンネル | 用途 |
| ----- | ------- | ------- |
| 組織全体 | `#s_ai-platform` | 職種を問わず、AI Platform についてチームをまたいで議論する場 |

各グループには、ファンクショナルチームごとのチャンネルと、グループ全体のエンジニアリングチャンネルがあります。

### プロダクトカテゴリー {#product-categories}

AI Platform の各チームは、[DevOps ライフサイクル](/handbook/product/categories/#devops-stages)の [AI Platform ステージ](/handbook/product/categories/#ai-platform-stage)に属するプロダクトカテゴリーを担当します。
