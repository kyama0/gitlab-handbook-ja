---
title: "Operational Excellence"
description: "Operational Excellence ミーティングは、私たちのプラットフォームの健全性をレビューする週次シリーズです。"
upstream_path: /handbook/engineering/infrastructure-platforms/operational-excellence/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
lastmod: "2026-12-04T12:53:36-08:00"
translated_at: "2026-12-05T09:34:58+00:00"
translator: codex
stale: false
---

## Operational Excellence

Operational Excellence ミーティングは、Engineering リーダーシップとすべての Engineering Manager が、私たちのシステムの健全性と信頼性をレビューし、顧客への影響についてチームに説明責任を持たせ、組織全体で継続的改善を推進する週次シリーズです。

- **頻度**: 週次
- **対象者**: Engineering リーダーシップとすべての Engineering Manager
- **アジェンダ**: 最新のアジェンダとダッシュボードは [Operational Excellence アジェンダドキュメント](https://docs.google.com/document/d/1WpiY-07KVXZx0wmgK1oz9i79-umODSJu64M2TOuKNwI/edit?usp=sharing)にあります。

### ミーティングの目的

- **可視性**: 私たちのシステム全体の健全性と信頼性を評価します。システムの信頼性を統一的に見られる単一のダッシュボードができるまでは、Customer Metrics Dashboard、Pipeline Dashboard、SaaS Dashboard、infradev Tableau をレビューします。
- **説明責任**: 異常なメトリクスをレビューし、顧客への影響を理解し、その影響を軽減するために何が行われているかを議論します。
- **学習**: 過去数週間の S1/S2 インシデントから得た学びを 2 件レビューします。インシデントは SRE チームが選びます。
- **チームの運用責任**：各チームの信頼性を示す指標を確認します。[エラーバジェット](/handbook/engineering/error-budgets/#contract)を超過したチーム（消費状況が回復するまで機能開発を停止）、チームごとのインシデントと変更の取り消し、各チームのオンコールが適切に機能しているかなどを確認します。
- **障害となる要因**：信頼性の維持やデリバリーを妨げている要因を明らかにし、担当者を明記して R&D の週次運営会議に持ち込みます。
- **継続的改善**: 運用上の成果を共有し、チーム横断で予防措置を徹底します。

### Weekly Incident Review との関係

このミーティングでのインシデントの詳細分析は、[Weekly Incident Review ミーティング](/handbook/engineering/infrastructure-platforms/incident-review/#weekly-incident-review-meeting)によって補完されます。Operational Excellence は完了したインシデントレビューに焦点を当てますが、Weekly Incident Review はまだレビュー中の可能性がある最近のインシデントに焦点を当てます。
