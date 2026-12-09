---
title: Security Platform ステージ
description: >-
  Security Platform ステージは、GitLab プラットフォームの認証、認可、不正利用防止、
  シークレット管理、ソフトウェアサプライチェーンの基盤を構築します。
upstream_path: /handbook/engineering/development/sec/security-platform/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
lastmod: "2026-12-04T11:39:43Z"
translated_at: "2026-12-09T13:05:28+00:00"
translator: codex
stale: false
---

Security Platform エンジニアリングステージは、GitLab の他のすべての部分がアイデンティティと信頼のために依存するプラットフォームプリミティブ、すなわち認証、認可、不正利用防止、シークレット管理、ソフトウェアサプライチェーンを担当します。

このステージは、旧 Software Supply Chain Security ステージと Dynamic Analysis グループを基に、FY27 の Sec 再編で設立されました。

[活動方針と働き方](charter/)のページでは、ステージのミッション、担当範囲、各チームの働き方を説明しています。

## リーダーシップ {#leadership}

| ロール | 担当者 |
| --- | --- |
| Stage lead | Mark Mishaev（`@mmishaev`） |
| Senior Staff Engineer | Rane Hebden（`@ranehebden`） |

## チーム {#teams}

| グループ | Engineering Manager | Tech Lead | ラベル |
| --- | --- | --- | --- |
| [Authentication](authentication/) | Mike Eddington（`@mikeeddington`） | Smriti Garg（`@sgarg_gitlab`） | `group::authentication` |
| [GATE Infra](gate-infra/) | Mike Eddington（`@mikeeddington`） | Matthias Käppler（`@mkaeppler`） | `group::gate infra` |
| [GATE Core](gate-core/) | Mike Eddington（`@mikeeddington`） | Shilpa Kundapur（`@skundapur`） | `group::gate core` |
| [Authorization](authorization/) | Jordon Proctor（`@jpr0c`） | Ian Anderson（`@imand3r`） | `group::authorization` |
| [Abuse Engineering](abuse-engineering/) | Jordon Proctor（`@jpr0c`） | Jay Swain（`@jayswain`） | `group::abuse engineering` |
| [Build Security](build-security/) | Mark Mishaev（`@mmishaev`、暫定） | 採用予定 | `group::build security` |
| [Dependency Firewall](dependency-firewall/) | Ryan Wells（`@ryaanwells`） | Rane Hebden（`@ranehebden`） | `group::dependency firewall` |
| [Secrets Manager (Application)](secrets-manager/application/) | Connor Fleming（`@cfleming3`） | Erick Bajao（`@iamricecake`） | `group::secrets manager application` |
| [Secrets Manager (OpenBAO)](secrets-manager/openbao/) | Connor Fleming（`@cfleming3`） | Fabien Catteau（`@fcatteau`） | `group::secrets manager openbao` |

グループメンバー情報は Workday を情報源とし、[プロダクトカテゴリページ](/handbook/product/categories/#sec-section)で公開しています。

## ラベル {#labels}

このステージの作業には、`devops::security platform` ステージラベルに加えて、担当グループの `group::` ラベルが付けられます。どちらもスコープ付きラベルであり、`gitlab-org` と `gitlab-com` のトップレベルグループに存在します。

## Slack {#slack}

各グループのチャンネルは、それぞれのグループページに記載されています。複数のチャンネル名変更がまだ進行中であり、[Sec 再編 Issue 2](https://gitlab.com/gitlab-org/software-supply-chain-security/reorg-act2-2026-06/-/issues/2)で追跡しています。

## オンコール {#on-call}

このステージのチームは Sec オンコールローテーションに参加します。[Sec オンコールハンドブック](/handbook/engineering/development/sec/oncall/)を参照してください。
