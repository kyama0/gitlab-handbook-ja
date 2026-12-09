---
title: "Distribution チームのインフラストラクチャ: ARM"
description: "ARMパッケージのビルドに使用するインフラのハードウェアと使用方法について説明します。"
upstream_path: "/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/maintenance/arm/"
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
translated_at: "2026-12-09T13:00:51+00:00"
translator: codex
stale: false
lastmod: "2026-12-07T05:06:18-05:00"
---

## ハードウェアプロバイダー

現在、ARM64およびRaspberry PiランナーインスタンスにはAWS Gravitonを使用しています。[distribution](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/)チームの全メンバーは、自分のクレデンシャルでログインできるはずです。

## ARM関連タスクに取り組むチーム

ARMのサポートを提供するために、複数の GitLab チームが協力しています：

1. [Distribution](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/)は ARM ランナーのプロバイダーを管理し、ビルドパイプラインで発生した問題に対応します。
1. [Developer Relationsチーム](/handbook/marketing/developer-relations/)とサポートチームがフォーラムでの質問への回答とコミュニティサポートを担当します。
1. [Verify CI](/handbook/engineering/devops/verify/)はARMランナー向けパッケージのビルドをサポートします。

## 障害通知

master、stableブランチ、タグのビルド障害は、[distribution](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/)チームの Slack チャンネルに送信されます。開発者は、機能ブランチからトリガーされたパイプラインの障害通知を、他のブランチと同様にメールで受信します。

## よくある質問

### Raspberry Pi向けにどの GitLab パッケージがビルドされますか？

[メモリ要件](https://docs.gitlab.com/ee/install/requirements.html#memory)の関係で、現在Raspberry Piを本番プラットフォームとして推奨していません。そのため、Community Editionのパッケージのみをビルドしています。
