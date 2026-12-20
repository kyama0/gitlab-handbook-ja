---
title: "Policy-as-code"
upstream_path: /handbook/security/security-assurance/security-compliance/policy-as-code/
upstream_sha: "52419353ea755a1ac823553385f8636ff2fcde17"
translated_at: "2026-11-01T05:20:40+00:00"
translator: claude
stale: false
lastmod: "2026-10-30T14:17:26-04:00"
---

## Policy-as-code とは？ {#what-is-policy-as-code}

Policy as Code（PaC）とは、組織運営のさまざまな側面（特にコンプライアンス、セキュリティ、リスク管理）を規定するポリシー、ルール、規制をコードとして定義・管理するプラクティスを指します。具体的には、これらのポリシーを機械可読なコードへと落とし込み、組織のシステムやインフラストラクチャ全体で自動的に適用し、継続的に監視できるようにします。

## Policy-as-code を導入する理由とメリット {#why-use-policy-as-code--what-are-the-benefits}

Policy as Code（PaC）は、DevSecOps モデルを推進する組織にいくつかの大きなメリットをもたらします。第 1 に、ポリシーを機械可読な形式で定義し、自動化によって適用することで、インフラストラクチャ全体の一貫性と標準化を担保できます。この一貫性により設定ミスのリスクが最小限に抑えられ、デプロイされるすべてのリソースが組織の基準に確実に準拠するようになり、システム全体の信頼性とセキュリティが高まります。

第 2 に、ポリシー適用プロセスの自動化と効率化を実現できます。ポリシーをコード化して Infrastructure as Code（IaC）ツールと連携させることで、事前定義されたポリシーに照らしたインフラ構成の評価を自動化できます。これにより手作業への依存が減り、時間と労力を節約しながら精度を高められます。さらに、自動適用メカニズムによってポリシー違反をリアルタイムで検知できるため、迅速な是正対応が可能になり、セキュリティ侵害やコンプライアンス違反が発生するリスクを抑えられます。

第 3 に、組織内の監査対応、説明責任、スケーラビリティが向上します。ポリシーをコードとして定義することで、コンプライアンス状況の可視性が高まり、変更履歴や監査証跡、過去のコンプライアンスデータを容易に追跡できるようになります。この透明性により規制要件への準拠が進めやすくなり、ポリシー適用状況の明確な記録が残ることで説明責任も強化されます。また、PaC はスケーラビリティと柔軟性にも優れており、インフラ要件の変化に合わせて大きな手作業を伴わずにポリシーを更新・調整できます。この俊敏性によって、変化するコンプライアンス要件やビジネスニーズに素早く対応し、ポリシーと実運用を常に一致させることができます。

## GitLab において Security Compliance は Policy-as-code をどのように、どこに導入するか？ {#how-and-where-does-security-compliance-implement-policy-as-code-at-gitlab}

Security Compliance チームでは、[SAST](https://docs.gitlab.com/ee/user/application_security/sast/) や Checkov といったコード解析ツールおよび Infrastructure-as-Code（IaC）スキャンツールなどの既存ツールを活用して、Policy as Code（PaC）を導入する計画です。

このアプローチをさらに確かなものにするには、ドッグフーディングを重視し、GitLab 自体をツールとして徹底活用することが不可欠です。GitLab の機能を最大限に引き出すことで、PaC の導入を効率化し、コラボレーションを促進し、セキュリティプラクティスの可視性を高める、実績あるスケーラブルな仕組みを設計できます。

このようにツールとプラクティスを包括的に統合することで、Security Compliance の取り組みが強化されるだけでなく、プロアクティブなリスク管理とセキュリティ体制の継続的改善に向けた強固な基盤が整います。

## ロードマップ {#roadmap}

この取り組みの展開状況については、機密エピック（社内限定）を参照してください。

## <i class="fas fa-id-card" style="color:rgb(110,73,203)" aria-hidden="true"></i> チームへの連絡先 {#contact-the-team}

- Slack
  - Security Compliance チーム全体に連絡したい場合は、`@dedicated_compliance` または `@sec-compliance-team` をメンションしてお気軽にお問い合わせください
  - 当チームに関する質問は、`#security-help` または `#security-discuss` Slack チャンネルにお寄せください（上記のメンションを添えてください）
  - FedRAMP に関する質問は `# wg_fedramp` チャンネルにお寄せください
- GitLab でのメンション
  - `@gitlab-com/gl-security/security-assurance/team-security-dedicated-compliance`
- メール
  - `security-compliance@gitlab.com`
- 当チームの GitLab.com 上の[サブグループとプロジェクト](https://gitlab.com/gitlab-com/gl-security/security-assurance/security-compliance-commercial-and-dedicated/team-security-dedicated-compliance)はこちらです
- 当チームへの参加に興味がありますか？詳しくは[こちら](/job-description-library/security/security-assurance-job-family)をご覧ください！
