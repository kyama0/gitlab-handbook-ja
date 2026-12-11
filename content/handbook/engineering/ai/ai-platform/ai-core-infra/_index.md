---
title: AI Core Infra グループ
description: "AI Core Infra グループは、AI Abstraction Layer と GitLab の AI 機能開発により、GitLab の他のプロダクトグループをどのように支援するかに重点を置いています。"
upstream_path: /handbook/engineering/ai/ai-platform/ai-core-infra/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
lastmod: "2026-12-02T17:06:12+01:00"
translated_at: "2026-12-12T08:22:27+09:00"
translator: codex
stale: false
---

## 概要 {#overview}

AI Core Infra グループは、Duo Workflow Service と AI gateway のインフラストラクチャおよび信頼性改善、すべての AI 機能が依存するモデル評価ツール、ならびに Semantic Code Search を所有しています。

## チームメンバー {#team-members}

以下のチームメンバーは AI Core Infra Group の常任メンバーです。

{{< team-by-manager-slug manager="martin-w" role="AI Framework" >}}

## 安定的なカウンターパート {#stable-counterparts}

他のファンクショナルチームの以下のメンバーは、私たちの安定的なカウンターパートです。

| **名前**                                                 | **役割** |
| ---------------------------------------------------------| ------------------------------------------------------------------------------- |
| [Ashraf Khamis](/handbook/company/team#ashrafkhamis)     | [Senior Technical Writer](/job-description-library/product/technical-writer/) |

## ファンクショナルチーム {#functional-teams}

1. [Duo Service Infra](duo-service-infra/) - セルフホスト型 AIGW、および AI Gateway と Duo Workflow Service の可観測性と信頼性の改善
1. [Model Evaluation Infra](model-evaluation-infra/) - GitLab で AI 機能を評価するための一元的なソリューションを提供するよう設計された CEF フレームワーク
1. [Semantic Code Search](semantic-code-search/) - コードリポジトリの意味的理解を提供する GitLab の RAG 実装
