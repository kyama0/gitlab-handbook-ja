---
title: Security Incident Response Team - SIRT
description: GitLab Security Incident Response Team の概要
upstream_path: /handbook/security/security-operations/sirt/
upstream_sha: "d1c0795b9f10d417ebf64a2e51eeda386a252623"
translated_at: "2026-12-11T22:17:12+09:00"
translator: claude
stale: false
lastmod: "2026-12-09T17:15:43+01:00"
---

Security Incident Response Team (SIRT) は、GitLab.com および会社としての GitLab に影響を与えるセキュリティイベントの検知、対応、調査を専門に担当する GitLab のチームであり、ビジネス、プラットフォーム、そしてユーザーからの信頼を守ります。

## <i class="fas fa-rocket"></i> 私たちのビジョン {#our-vision}

人間がインテリジェントな自動化を指揮し、セキュリティ脅威を迅速に把握して封じ込め、すべてのインシデントを通じて GitLab のレジリエンスを高めます。

### 私たちのミッションステートメント {#our-mission-statement}

私たちは、セキュリティ脅威に迅速に対応し、調査し、封じ込めることで、GitLab と顧客を守ります。専門の対応担当者と AI ネイティブの自動化を組み合わせ、インシデントから得た学びを、防御の強化とシステム全体に及ぶリスクの低減につなげます。

## <i class="fas fa-users"></i> チーム {#the-team}

### チームメンバー {#team-members}

| | |
|---|---|
|Manny Mulatu|[Director SIRT](/job-description-library/security/security-leadership/#director-security)|
|Mitra Jozenazemian|[Security Manager - APAC](/job-description-library/security/security-incident-response-team/#manager-security-incident-response-team)|
|Laurens Van Dijk|[Security Manager - EMEA](/job-description-library/security/security-incident-response-team/#manager-security-incident-response-team)|
|Seth Allen|[Security Manager - AMERS](/job-description-library/security/security-incident-response-team/#manager-security-incident-response-team)|

| | |
|---|---|
|Austin Bollinger|[Senior Security Engineer](/job-description-library/security/security-incident-response-team/#senior-security-incident-response-team-engineer)|
|Bala Allam|[Senior Security Engineer](/job-description-library/security/security-incident-response-team/#senior-security-incident-response-team-engineer)|
|Chathura Kuruwita|[Senior Security Engineer](/job-description-library/security/security-incident-response-team/#senior-security-incident-response-team-engineer)|
|David Truong|[Senior Security Engineer](/job-description-library/security/security-incident-response-team/#senior-security-incident-response-team-engineer)|
|Dylan Stephenson|[Security Engineer](/job-description-library/security/security-incident-response-team/#security-incident-response-team-engineer-intermediate)|
|Ellis Coulson|[Security Engineer](/job-description-library/security/security-incident-response-team/#security-incident-response-team-engineer-intermediate)|
|Ethan Morrison|[Security Engineer](/job-description-library/security/security-incident-response-team/#security-incident-response-team-engineer-intermediate)|
|Hasan Chawich|[Security Engineer](/job-description-library/security/security-incident-response-team/#security-incident-response-team-engineer-intermediate)|
|Janina Roppelt|[Senior Security Engineer](/job-description-library/security/security-incident-response-team/#senior-security-incident-response-team-engineer)|
|Joel Clarke|[Security Engineer](/job-description-library/security/security-incident-response-team/#security-incident-response-team-engineer-intermediate)|
|Josh Boyce|Principal Incident Commander|
|Leslie Anzures|[Security Engineer](/job-description-library/security/security-incident-response-team/#security-incident-response-team-engineer-intermediate)|
|Lior Wandel|[Senior Security Engineer](/job-description-library/security/security-incident-response-team/#senior-security-incident-response-team-engineer)|
|Neil McDonald|[Staff Security Engineer](/job-description-library/security/security-incident-response-team/#staff-security-incident-response-team-engineer)|
|Shawn Penniall|[Senior Security Engineer](/job-description-library/security/security-incident-response-team/#senior-security-incident-response-team-engineer)|
|Timothy Bourke|[Senior Security Engineer](/job-description-library/security/security-incident-response-team/#senior-security-incident-response-team-engineer)|

## <i class="fas fa-stream"></i> 提供しているサービス {#services-we-provide}

1. リアクティブ - 進行中のインシデント対応に対応するように設計されたサービス。以下を含みますがこれらに限られません。
    - インシデント分析
    - インシデントレスポンスの支援と調整
    - インシデントレスポンスの解決
    - 検知およびレスポンスエンジニアリング
1. プロアクティブ - インシデントが発生または検知される前に GitLab のインフラストラクチャおよびセキュリティプロセスを改善するために設計されたサービス。主な目標は、インシデントを回避し、発生した場合の影響と範囲を縮小することです。
    - 脆弱性警告およびセキュリティアドバイザリのサイバー脅威分析
    - 将来の脅威を特定するための敵対者の活動および関連トレンドの監視
    - セキュリティツール、アプリケーション、インフラストラクチャの構成と保守
    - 検知およびレスポンスエンジニアリング
1. 管理 - GitLab の Legal および HR 部門からのリクエストに対応するように設計されたサービス。

## <i class="fas fa-bullseye"></i> SIRT へのエンゲージ {#engaging-sirt}

SIRT は、あらゆるセキュリティインシデントの支援のために [24/7/365](/handbook/engineering/infrastructure-platforms/incident-management/on-call/#security-team-on-call-rotation)のオンコール体制を取っています。緊急のセキュリティインシデントが特定された場合、またはインシデントが発生した可能性があると思われる場合は、[Security Engineer On-Call へのエンゲージ](/handbook/security/security-operations/sirt/engaging-security-on-call/)を参照してください。

SIRT の責任とインシデントオーナーシップに関する情報は、[SIRT オンコールガイド](/handbook/security/security-operations/secops-oncall/)で確認できます。

## <i class="fas fa-receipt"></i> インシデント管理とレビュー {#incident-management-and-review}

インシデント管理とレビューのプロセスの一環として、SIRT は毎週月曜日に行う定例ミーティングを実施しています。このミーティングでは、前週のすべてのインシデント、および現在オープンのすべてのインシデントがレビューされます。レビュープロセスでは、インシデントの範囲、影響、軽減と是正のために実施した作業、次のステップ、ブロッカー、現在のステータスを取り上げます。これらのミーティングは、対応に問題のあったインシデントやプロセス改善について議論する機会でもあります。

## アクセス制限 {#limited-access}

セキュリティインシデントや調査に関する情報は [限定アクセス](/handbook/communication/confidentiality-levels/#limited-access)として扱われ、デフォルトではすべてのチームメンバーには共有されません。セキュリティインシデントは、機密性の高い可能性がある情報を保護し、運用上のセキュリティを維持するため、適切な機密保持プロトコルにより取り扱われます。

セキュリティインシデント対応のワークフローは次のとおりです。

```mermaid
graph TD
    A[Security incident occurs] --> |Incident reported| B[SIRT automation creates a private project]
    B -->C[SIRT automation creates issue in new project]
    C -->D[Reporter added to the issue/project]
    D -->E[Other team members are added as needed*]
```

\*事前に定義されたチームメンバーのリストは、インシデントが `~severity::1` の場合に自動的に追加されます。
