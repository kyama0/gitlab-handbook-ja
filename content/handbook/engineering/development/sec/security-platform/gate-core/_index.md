---
title: GATE Core グループ
description: >-
  GATE Core グループは、GATE のレイヤー、認証フロー、認可ポリシー、
  Policy Decision Point を担当します。
upstream_path: /handbook/engineering/development/sec/security-platform/gate-core/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
lastmod: "2026-12-04T11:39:43Z"
translated_at: "2026-12-09T13:05:28+00:00"
translator: codex
stale: false
---

## ミッション

GATE のレイヤー、すなわち認証フロー、認可ポリシー、およびそれらを評価する Policy Decision Point を担当します。

## チーム

| ロール | 担当者 |
| --- | --- |
| Engineering Manager | Mike Eddington（`@mikeeddington`） |
| Tech Lead | Shilpa Kundapur（`@skundapur`） |

現在のメンバー情報は Workday を情報源とし、[プロダクトカテゴリページ](/handbook/product/categories/#sec-section)で公開しています。

## 私たちの働き方 {#how-we-work}

### タイムゾーンと同期での作業 {#time-zones-and-sync}

Engineering Manager、エンジニア、連携する Product Manager とデザイナーは、互いの時差がおおむね 3 時間以内の地域で働き、同期で計画を立て、ペア作業を行い、意思決定できるようにしています。他チームとは非同期で協働し、人もエージェントも引き継げるよう、決定事項とその背景を Issue やこのページに記録します。

### 担当するサービス {#services-we-own}

グループは次の本番サービスについて、最初のコミットからデプロイ、監視、オンコールまで担当します。

- Policy Decision Point。
- IAM リポジトリと OAuth の Rails コード。

### オンコール {#on-call}

グループは自分たちが担当するサービスのオンコールを担います。グループ独自のローテーションが整うまでは、[Sec のオンコールローテーション](/handbook/engineering/development/sec/oncall/)に参加します。

### コードレビュー {#code-review}

Engineering 全体のリスクに基づくコードレビュープロセスに従います。低リスクの変更は、自動チェックと Duo レビューの指摘に対応すればマージできます。中リスクの変更には 1 人のレビュアーが必要です。認証、認可、シークレットに関わる変更などの高リスクの変更には、独立した 2 人目のレビュアーが必要です。

## ラベル

| スコープ | ラベル |
| --- | --- |
| ステージ | `devops::security platform` |
| グループ | `group::gate core` |

## Slack

グループの Slack チャンネル名の変更は進行中であり、[Sec 再編 Issue 2](https://gitlab.com/gitlab-org/software-supply-chain-security/reorg-act2-2026-06/-/issues/2)で追跡しています。

## 沿革

このグループは、FY27 の Sec 再編で設立されました。IAM リポジトリと OAuth Rails コードの変更を扱い、Authentication と Authorization の両方からメンバーが参加しています。意図的に Authorization のラベル履歴を継承していないため、メトリクスは再編の切り替え時点から始まります。

グループからの貢献を歓迎します。[ハンドブックの更新方法](/handbook/about/)を参照してください。
