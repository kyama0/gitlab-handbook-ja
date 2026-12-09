---
title: Policy Engine グループ
description: >-
  Policy Engine グループは、ポリシーのルールを入力に対して実行し、
  判定を返す方法を担う評価コアを所有します。
upstream_path: /handbook/engineering/development/sec/security-governance/policy-engine/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
lastmod: "2026-12-04T09:33:30-08:00"
translated_at: "2026-12-09T13:18:33+00:00"
translator: codex
stale: false
---

## ミッション

ポリシーのルールを入力に対して実行し、判定を返す方法を担う評価コアを所有します。
これには、OPA と Rego の統合、評価言語の選択、エージェント型のスケールでの評価パフォーマンス、
および評価を純粋かつ高速に保つサンドボックス境界が含まれます。

## チーム

| ロール | 担当者 |
| --- | --- |
| Engineering Manager | Alan Paruszewski（`@alan`） |
| Tech Lead | Martin Cavoj（`@mcavoj`） |

現在のメンバー情報は Workday を情報源とし、
[プロダクトカテゴリページ](/handbook/product/categories/#sec-section)で公開しています。

## 担当領域 {#areas}

- OPA と Rego の統合、および評価に使う言語の選択。
- エージェントが大規模に利用する場合の評価性能。
- 評価に副作用がなく、高速に実行されるようにするサンドボックスの境界。
- Policy Platform（Policy Store）サービスを通じたポリシーの保存と配布。
- GitLab の認可サブシステム [GLAZ](https://gitlab.com/gitlab-org/auth/glaz/-/tree/main/crates/glaz-govern) の `glaz-govern` クレート。

## チーム内の取り決め {#working-agreements}

- チームメンバーは EMEA と AMER のタイムゾーンで働いています。
- 同期ミーティングは週 1 回です。毎週水曜日の EMEA と AMER の両方が参加しやすい時間帯に [Policy Management](/handbook/engineering/development/sec/security-governance/policy-management/) と合同で開催します。
- それ以外のやり取りはすべて、Issue、マージリクエスト、Slack を使って非同期で行います。

## 私たちの働き方 {#how-we-work}

- **サービスのオーナーシップ：** 私たちは Policy Platform（Policy Store）サービスと `glaz-govern` について、最初のコミットから本番運用まで、信頼性とエラーバジェットも含めて責任を持ちます。Rails モノリスに残っている評価コードも担当します。
- **オンコール：** チームメンバーは [Sec Tier 2 のオンコールローテーション](/handbook/engineering/development/sec/oncall/)に参加します。
- **コードレビュー：** 変更のリスクに応じてレビューの度合いを決め、24 時間以内の完了を目指します。
  - 低リスク：Duo の指摘に対応し、必須チェックに合格するとマージされます。人によるレビューは不要です。
  - 中リスク：1 人のレビュアーが必要です。エージェントに指示したエンジニアも担当できます。
  - 高リスク（データベーススキーマ、認証と認可、請求、シークレット、顧客データ、公開 API の契約）：独立した 2 人目のレビュアーが必要です。
- **エージェントを使った開発：** エンジニアはエージェントを使ってコードを書き、テストし、改善します。時間のかかるタスクもひとまとまりでエージェントに委任します。
- **計画：** Engineering Manager が計画とデリバリーを担当します。[Policy Management の計画プロセス](/handbook/engineering/development/sec/security-governance/policy-management/planning/)に従います。

## ラベル

| スコープ | ラベル |
| --- | --- |
| ステージ | `devops::security governance` |
| グループ | `group::policy engine` |

## Slack

グループの Slack チャンネル名の変更は進行中であり、
[Sec 再編 Issue 2](https://gitlab.com/gitlab-org/software-supply-chain-security/reorg-act2-2026-06/-/issues/2)で追跡しています。

## 沿革

このグループは、FY27 の Sec 再編で旧 Security Policies グループを分割して設立されました。
`group::security policies` ラベルの履歴は、従来のスコープにより近い責務を持つ
[Policy Management](/handbook/engineering/development/sec/security-governance/policy-management/)へ移されました。
Policy Engine の作業項目は、切り替え後にラベルが付け替えられます。
