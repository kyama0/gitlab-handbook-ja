---
title: AI Governance グループ
description: >-
  AI Governance グループは、Duo Agent Platform と Software Factory のための
  プラットフォーム全体の Flow ID と監査機能を構築します。
upstream_path: /handbook/engineering/development/sec/security-governance/ai-governance/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
lastmod: "2026-12-04T10:17:32+13:00"
translated_at: "2026-12-09T13:18:33+00:00"
translator: codex
stale: false
---

## ミッション

Duo Agent Platform と Software Factory のためのプラットフォーム全体の Flow ID と、
MCP カタログおよびガバナンスダッシュボードを含む監査機能を構築します。

## 担当領域 {#areas}

1. AI Governance のダッシュボードと設定。
1. 外部エージェントのセッションと AI 監査イベント。
1. Claude Compliance API からのデータ取り込み。

## 私たちが取り組むこと {#what-we-work-on}

- 私たちの大きな目標は、上記のミッションと担当領域に示しています。
- その目標から取り組むエピックを絞り込んで優先順位を付け、`group::ai governance` ラベルを付けます。各エピックの `roadmap::` ラベルで着手予定時期を示します。[`roadmap::now` のエピック](https://gitlab.com/groups/gitlab-org/-/epics?label_name%5B%5D=group%3A%3Aai%20governance&label_name%5B%5D=roadmap%3A%3Anow)を参照してください。
- 各マイルストーンの計画にはこの一覧を使い、Compliance、AI Control Plane の両グループと共同で計画します（下記の「計画」を参照）。

## チーム内の取り決め {#working-agreements}

- エンジニアはニュージーランド、インド、カナダ、米国にいます。
- Act 2 では、原則として新機能を単一のチームが所有するモジュール型サービスとしてリリースします。この方針に沿って、グループは自ら構築したサービスを所有し、その信頼性に責任を持ちます。エラーバジェットも自分たちで管理します。

{{% include "includes/engineering/security-governance-compliance-ai-ways-of-working.md" %}}

## グループメンバー {#group-members}

次のメンバーがグループに常時所属しています。

{{< engineering/stable-counterparts role="AI Governance" >}}

## ラベル

| スコープ | ラベル |
| --- | --- |
| ステージ | `devops::security governance` |
| グループ | `group::ai governance` |

## リンクとリソース {#links}

- GitLab
  - [全般的な Issue とディスカッション](https://gitlab.com/gitlab-org/software-supply-chain-security/compliance/general/-/issues)
  - [計画エピック](https://gitlab.com/groups/gitlab-org/software-supply-chain-security/compliance/-/epics/2)
  - Issue ボード
    - [ビルドボード](https://gitlab.com/groups/gitlab-org/-/boards/1305010)
    - [計画ボード](https://gitlab.com/groups/gitlab-org/-/boards/4657720)
- 私たちの Slack チャンネル
  - AI Governance `#sec-ai-governance`
  - 日次スタンドアップとチーム共通チャンネル [#sec-comply-govern-control-team](https://gitlab.slack.com/archives/C0BANSQARCP)
  - グループ関連のアラート `#sec-ai-governance-alerts`
  - チームチャンネル `#sec-ai-governance-team`
  - グループのエイリアス：`@sec_compliance_governance_control`
- GitLab Unfiltered チャンネルのグループプレイリスト
  - [プロダクト](https://www.youtube.com/playlist?list=PL05JrBw4t0KqWds1BN41IJxLd1AvpZxGu)
  - [ミーティング](https://www.youtube.com/playlist?list=PL05JrBw4t0Kq7_yBKIYHi8qvCWeU0Q3yH)

{{% include "includes/engineering/software_supply_chain_security-shared-links.md" %}}

## 沿革

このグループは、FY27 の Sec 再編で旧 Compliance グループを分割して設立されました。
`group::compliance` ラベルの履歴は
[Compliance](/handbook/engineering/development/sec/security-governance/compliance/)に残り、
AI Governance の作業は再編の切り替え時点から始まります。

グループからの貢献を歓迎します。[ハンドブックの更新方法](/handbook/about/)を参照してください。
