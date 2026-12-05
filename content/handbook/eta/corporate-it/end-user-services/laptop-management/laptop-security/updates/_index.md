---
title: "ラップトップソフトウェアアップデート"
aliases:
  - /handbook/security/corporate/end-user-services/laptop-management/laptop-security/updates/
upstream_path: /handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/updates/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
lastmod: "2026-12-01T12:49:05-06:00"
translated_at: "2026-12-05T10:00:55+00:00"
translator: codex
stale: false
---

## 概要

悪用可能な脆弱性のリスクを軽減するため、すべてのエンドポイントオペレーティングシステムとインストール済みソフトウェアで、セキュリティパッチを最新の状態に維持することを重視しています。

## 想定されること

macOS の新しいバージョンは、リリース後にまず [CorpSec のベータテスター](/handbook/security/security-change-management-procedure/#corpsec---rollout-of-mass-deployments)が検証し、その後、社内の Mac に順次配信されます。自分の Mac に通常のアップデート通知が届いたら、期限までに再起動してインストールを完了してください。都合のよい時間に早めにインストールするとスムーズです。

ソフトウェアアップデートには 30 〜 60 分かかることを見込んでください。再起動前に作業を保存し、アプリケーションウィンドウを閉じられるため、勤務日の終わりまたは週の終わりに行うのが最も簡単です。

GitLab チームメンバー: バージョン要件と強制適用のタイムラインを含む完全な macOS アップデートポリシーについては、内部ハンドブックページの [承認済みチームメンバーエンドポイントオペレーティングシステム](https://internal.gitlab.com/handbook/security/corporate/operating-systems)を参照してください。

## 構成手順

セキュリティパッチに対して自動ソフトウェアアップデートを実行するよう macOS が構成されていることを確認する必要があります。

すべてのアプリケーションは、メニューバーの左上にあるアプリケーション名に移動し、`About` または `Check for Updates` オプションを選択して（アプリケーションによって異なります）、定期的にアップデートを確認する必要があります。

`brew` またはパッケージマネージャーを使用している場合は、[ソフトウェアを自動的に最新の状態に保つ](https://docs.brew.sh/FAQ#how-do-i-update-my-local-packages)ことができます。

- [ベンダードキュメント - Apple MacOS](https://support.apple.com/guide/mac-help/keep-your-mac-up-to-date-mchlpx1065/mac)
- [ベンダードキュメント - Brew パッケージ](https://docs.brew.sh/FAQ#how-do-i-update-my-local-packages)
- [ベンダードキュメント - 1Password](https://support.1password.com/update-1password/)
- [ベンダードキュメント - Chrome](https://support.google.com/chrome/answer/95414?hl=en&co=GENIE.Platform%3DDesktop)
- [ベンダードキュメント - Slack](https://slack.com/help/articles/360048367814-Update-the-Slack-desktop-app)
- [ベンダードキュメント - VS Code](https://code.visualstudio.com/docs/setup/setup-overview#_update-cadence)
- [ベンダードキュメント - Zoom](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060716)
