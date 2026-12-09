---
title: Build Security グループ
description: >-
  Build Security グループは、SLSA、悪意のあるパッケージの検出、
  強化されたビルドパイプラインを担当します。
upstream_path: /handbook/engineering/development/sec/security-platform/build-security/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
lastmod: "2026-12-04T11:39:43Z"
translated_at: "2026-12-09T13:05:28+00:00"
translator: codex
stale: false
---

## ミッション

SLSA への準拠、悪意のあるパッケージの検出、強化されたビルドパイプラインを担当します。

## チーム

| ロール | 担当者 |
| --- | --- |
| Engineering Manager | Mark Mishaev（`@mmishaev`、暫定） |
| Tech Lead | 採用予定 |

グループの人員を配置中です。現在のメンバー情報は Workday を情報源とし、[プロダクトカテゴリページ](/handbook/product/categories/#sec-section)で公開しています。

## 私たちの働き方 {#how-we-work}

### タイムゾーンと同期での作業 {#time-zones-and-sync}

Engineering Manager、エンジニア、連携する Product Manager とデザイナーは、互いの時差がおおむね 3 時間以内の地域で働き、同期で計画を立て、ペア作業を行い、意思決定できるようにしています。他チームとは非同期で協働し、人もエージェントも引き継げるよう、決定事項とその背景を Issue やこのページに記録します。この方針でグループの人員を配置します。

### 担当するサービス {#services-we-own}

グループは次の本番サービスについて、最初のコミットからデプロイ、監視、オンコールまで担当します。

- SLSA レベル 3 の来歴情報の生成。

### オンコール {#on-call}

グループは自分たちが担当するサービスのオンコールを担います。グループ独自のローテーションが整うまでは、[Sec のオンコールローテーション](/handbook/engineering/development/sec/oncall/)に参加します。

### コードレビュー {#code-review}

[Engineering 全体のリスクに基づくコードレビュープロセス](/handbook/engineering/workflow/code-review)に従います。

## ラベル

| スコープ | ラベル |
| --- | --- |
| ステージ | `devops::security platform` |
| グループ | `group::build security` |

## Slack

グループの Slack チャンネル名の変更は進行中であり、[Sec 再編 Issue 2](https://gitlab.com/gitlab-org/software-supply-chain-security/reorg-act2-2026-06/-/issues/2)で追跡しています。

## 沿革

このグループは、FY27 の Sec 再編で設立されました。前身となるグループはなく、ラベル履歴も継承していないため、メトリクスは再編の切り替え時点から始まります。

グループからの貢献を歓迎します。[ハンドブックの更新方法](/handbook/about/)を参照してください。
