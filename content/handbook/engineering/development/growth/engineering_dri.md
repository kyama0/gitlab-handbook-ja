---
title: 大規模イニシアチブのエンジニアリング DRI
description: "Growth チーム内の複雑なワークストリームとエピックの管理"
upstream_path: "/handbook/engineering/development/growth/engineering_dri/"
upstream_sha: 5ae72d6bca3a19c307a70ea6410b7d685cbe4221
translated_at: "2026-12-07T21:06:16+00:00"
translator: claude
stale: false
lastmod: "2026-12-07T13:33:18-05:00"
---

## 大規模イニシアチブのエンジニアリング DRI

大規模な調整を必要とする重要なエピックやプロジェクトに対して、エンジニアリング DRI（Directly Responsible Individual）を指名します。このロールは、チーム内の複雑なワークストリームを管理する上で重要な役割を担います。

エンジニアリング <abbr title="Directly Responsible Individual">DRI</abbr> は、通常 2 つのシナリオで任命されます:

1. 規模の大きなイニシアチブが問題の検証に入った場合。Engineering が最初から問題の明確化と解決策の検討に加われるようにします。通常、このイニシアチブの [Engineering のカウンターパート](/handbook/engineering/development/growth/initiative_refinement_estimation/#initiative-counterparts)がこの役割を担います。
1. Issue がスコープと複雑さの点で成長し、エピックへの昇格が必要になった場合。

重要なのは、業務をより小さく管理しやすいタスクに分解する前に <abbr title="Directly Responsible Individual">DRI</abbr> を任命することです。この早期任命が重要なのは、<abbr title="Directly Responsible Individual">DRI</abbr> の主要な責任の 1 つが計画プロセスをリードし、エピックまたはプロジェクトを実行可能な成果物に戦略的に分解することを促進することだからです。

<abbr title="Directly Responsible Individual">DRI</abbr> を任命する前に、イニシアチブに [Staff+ エンジニアの参加が必要か](staff-plus-engagement)、また必要ならどの役割を依頼するかを確認してください。

これらの大規模イニシアチブに専任の <abbr title="Directly Responsible Individual">DRI</abbr> を置くことで、複雑なエンジニアリング取り組みの開発ライフサイクル全体を通じて、焦点を絞ったリーダーシップ、明確な説明責任、効果的な調整を確保します。

### ロールの責任

<abbr title="Directly Responsible Individual">DRI</abbr> は組織の枠を越え、課題への取り組みから顧客による導入、本番環境での安定稼働まで、顧客が得る成果に責任を持ちます。依存関係の管理と、必要に応じたエスカレーションも担当します。

*進捗のコミュニケーションとヘルスステータスの管理*

エンジニアリング <abbr title="Directly Responsible Individual">DRI</abbr> はエピックの週次更新を監督し、進捗、障害、新たなリスクを含む全体的なヘルスステータスを追跡します。

- エピックのヘルスステータス（順調、リスクあり、ブロック中）を継続的にモニタリングして報告し、変更についてのコンテキストを提供します。
- 進捗の更新は、開発業務を含むエピック（通常 OKR にリンク）の最上位コメントを通じて報告されます。
- 更新は <abbr title="Directly Responsible Individual">DRI</abbr> の週の最終稼働日の終業時までに提出します。

*業務の分解の促進*

このロールは、エピックをより小さく管理しやすい成果物に分解する上で重要であり、タスクが明確に定義されて開発の準備ができている状態を確保します。

*着実な進捗の確保*

担当者は作業項目がかんばんフローをスムーズに進んでいることを確保し、一貫した進捗を維持するために十分な業務が開発のために準備されている状態にします。

*リスク管理とミティゲーション*

潜在的なリスクの早期発見と、ミティゲーション戦略を開発するためのチームとの積極的な協業がこのロールの重要な責任です。これにより、問題のコミュニケーションだけでなく、積極的な管理と解決においてもロールが強化されます。

*レトロスペクティブと継続的改善*

完了時、エピックが期限を超過した場合、または協業者から要求があった場合には、成功した点と改善領域についてフィードバックを収集するための簡単なレトロスペクティブセッションを実施すべきです。この実践はプロセスを改善し、将来のエピックの処理を向上させます。

*プロダクトとデザインとの協業*

エピックのスコープをビジネス目標とユーザー体験の基準に合わせるには、問題の検証段階から Product Manager や Designer と積極的に協力することが不可欠です。

*リソース配分とエスカレーション*

任命された担当者は、追加のリソースやサポートが必要な時期を特定し、Issue を迅速にエスカレーションする権限を持っています。これはタイムラインが守られ業務がスムーズに進むことを確保するのに役立ちます。

*注:* タイムリーな納品に責任を持ちますが、<abbr title="Directly Responsible Individual">DRI</abbr> はすべてのタスクを自ら実行することは期待されていません。

### 標準化されたステータス更新テンプレート

コミュニケーションの一貫性と明確性を確保するために、Growth チーム全体でのステータス更新に向けて標準化されたコメントテンプレートを実装しています。このテンプレートは triage-ops ボットによって毎週特定の日に促進されます。
コメントテンプレートの使用方法については、[コメントテンプレート使用ガイド](https://docs.gitlab.com/ee/user/project/description_templates.html#use-the-templates)を参照してください。
