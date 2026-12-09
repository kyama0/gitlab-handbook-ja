---
title: Security Controls グループ
description: >-
  Security Controls グループは、GitLab のセキュリティ機能のイネーブルメントと
  プロダクト主導の成長を担当します。
upstream_path: /handbook/engineering/development/sec/security-governance/security-controls/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
lastmod: "2026-12-04T09:33:30-08:00"
translated_at: "2026-12-09T13:09:35+00:00"
translator: codex
stale: false
---

## ミッション

セキュリティインベントリ、セキュリティ属性とプロジェクト分類、設定プロファイル、およびそれらを基盤とするエージェント型イネーブルメントワークフローを含め、GitLab のセキュリティ機能のイネーブルメントとプロダクト主導の成長を担当します。

## チーム

| ロール | 担当者 |
| --- | --- |
| Engineering Manager | Alan Paruszewski（`@alan`） |
| Tech Lead | Gal Katz（`@gkatz1`） |

現在のメンバー情報は Workday を情報源とし、[プロダクトカテゴリページ](/handbook/product/categories/#sec-section)で公開しています。

## 担当領域 {#areas}

- セキュリティインベントリ。
- セキュリティ属性とプロジェクトの分類。
- 自動トリアージと修復のプロファイルを含む、[セキュリティ設定プロファイル](https://docs.gitlab.com/user/application_security/configuration/security_configuration_profiles/)。
- これらの機能をもとに、エージェントの活用を可能にするワークフロー。

## チーム内の取り決め {#working-agreements}

- チームメンバーは EMEA と AMER のタイムゾーンで働いています。
- 毎週火曜日に 1 回、EMEA と AMER の両方が参加しやすい時間帯に同期ミーティングを開催します。
- それ以外のやり取りはすべて、Issue、マージリクエスト、Slack を使って非同期で行います。

## 私たちの働き方 {#how-we-work}

- **サービスのオーナーシップ：** 私たちの機能は Rails モノリス内にあり、単独で稼働するサービスはまだありません。最初のコミットから本番運用まで、信頼性も含めて機能に責任を持ちます。
- **オンコール：** チームメンバーは [Sec Tier 2 のオンコールローテーション](/handbook/engineering/development/sec/oncall/)に参加します。
- **コードレビュー：** 変更のリスクに応じてレビューの度合いを決め、24 時間以内の完了を目指します。
  - 低リスク：Duo の指摘に対応し、必須チェックに合格するとマージされます。人によるレビューは不要です。
  - 中リスク：1 人のレビュアーが必要です。エージェントに指示したエンジニアも担当できます。
  - 高リスク（データベーススキーマ、認証と認可、請求、シークレット、顧客データ、公開 API の契約）：独立した 2 人目のレビュアーが必要です。
- **エージェントを使った開発：** エンジニアはエージェントを使ってコードを書き、テストし、改善します。時間のかかるタスクもひとまとまりでエージェントに委任します。
- **計画：** Engineering Manager が計画とデリバリーを担当します。

## ラベル

| スコープ | ラベル |
| --- | --- |
| ステージ | `devops::security governance` |
| グループ | `group::security controls` |

## Slack

グループの Slack チャンネル名の変更は進行中であり、[Sec 再編 Issue 2](https://gitlab.com/gitlab-org/software-supply-chain-security/reorg-act2-2026-06/-/issues/2)で追跡しています。

## 沿革

このグループは、FY27 の Sec 再編で Security Platform Management から名称変更されました。`group::security platform management` ラベルは `group::security controls` に名前が変更されたため、ラベル ID とそれに紐づくすべての Issue およびマージリクエストが引き継がれ、メトリクスの履歴も保持されています。
