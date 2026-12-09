---
title: "Compliance グループ"
description: "Compliance グループは、GitLab 内で組織のコンプライアンス態勢への可視性を提供し、非準拠の活動を特定してコンプライアンス要件を強制するためのツールを提供します。"
upstream_path: /handbook/engineering/development/sec/security-governance/compliance/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
lastmod: "2026-12-04T10:17:32+13:00"
translated_at: "2026-12-09T13:18:33+00:00"
translator: codex
stale: false
---

## ミッション {#mission}

Compliance グループのミッションは、GitLab 内で組織のコンプライアンス態勢への可視性を提供し、組織が非準拠の活動を特定し、コンプライアンス要件の強制範囲を定めるためのツールを提供することです。

## 担当領域 {#areas}

1. 監査イベント。イベントのストリーミングとデータ保持を含みます。
1. コンプライアンスフレームワーク、要件、統制。
1. コンプライアンスレポートと違反。

## 私たちが取り組むこと {#what-we-work-on}

- 私たちの大きな目標は、上記のミッションと担当領域に示しています。
- その目標から取り組むエピックを絞り込んで優先順位を付け、`group::compliance` ラベルを付けます。各エピックの `roadmap::` ラベルで着手予定時期を示します。[`roadmap::now` のエピック](https://gitlab.com/groups/gitlab-org/-/epics?label_name%5B%5D=group%3A%3Acompliance&label_name%5B%5D=roadmap%3A%3Anow)を参照してください。
- 各マイルストーンの計画にはこの一覧を使い、AI Governance、AI Control Plane の両グループと共同で計画します（下記の「計画」を参照）。

## チーム内の取り決め {#working-agreements}

- エンジニアはインド、ドイツ、ウェールズにおり、グループは APAC と EMEA のタイムゾーンにまたがっています。
- Act 2 では、原則として新機能を単一のチームが所有するモジュール型サービスとしてリリースします。この方針に沿って、グループは自ら構築したサービスを所有し、その信頼性に責任を持ちます。エラーバジェットも自分たちで管理します。

{{% include "includes/engineering/security-governance-compliance-ai-ways-of-working.md" %}}

## グループメンバー {#group-members}

以下の人々がグループの常任メンバーです。

{{< engineering/stable-counterparts role="Software Supply Chain Security.+Compliance" >}}

## ラベル {#labels}

| スコープ | ラベル |
| --- | --- |
| ステージ | `devops::security governance` |
| グループ | `group::compliance` |

## リンクとリソース {#links}

- GitLab
  - [gitlab-org/software-supply-chain-security/compliance](https://gitlab.com/gitlab-org/software-supply-chain-security/compliance)
  - [一般 Issue とディスカッション](https://gitlab.com/gitlab-org/software-supply-chain-security/compliance/general/-/issues)
  - [計画エピック](https://gitlab.com/groups/gitlab-org/software-supply-chain-security/compliance/-/epics/2)
  - [エンジニアリング Issue とディスカッション](https://gitlab.com/gitlab-org/software-supply-chain-security/compliance/engineering)
  - Compliance エイリアス： `@gitlab-org/software-supply-chain-security/compliance`
  - Compliance エンジニアリングエイリアス： `@gitlab-org/software-supply-chain-security/compliance/engineering`
  - [マイルストーンレトロスペクティブ](https://gitlab.com/gl-retrospectives/govern/compliance/-/issues)
  - Issue ボード
    - [ビルドボード](https://gitlab.com/groups/gitlab-org/-/boards/1305010)
    - [計画ボード](https://gitlab.com/groups/gitlab-org/-/boards/4657720)
- 私たちの Slack チャンネル
  - Compliance [#sec-compliance](https://gitlab.slack.com/archives/CN7C8029H)
  - 日次スタンドアップとチーム共通チャンネル [#sec-comply-govern-control-team](https://gitlab.slack.com/archives/C0BANSQARCP)
  - グループ関連のアラート [#sec-compliance-alerts](https://gitlab.slack.com/archives/C05GEBG97V3)
  - チームチャンネル [#sec-compliance_team](https://gitlab.slack.com/archives/C013E163FD0)
  - グループのエイリアス：`@sec_compliance_governance_control`

- GitLab Unfiltered チャンネルのグループプレイリスト
  - [プロダクト](https://www.youtube.com/playlist?list=PL05JrBw4t0KqWds1BN41IJxLd1AvpZxGu)
  - [ミーティング](https://www.youtube.com/playlist?list=PL05JrBw4t0Kq7_yBKIYHi8qvCWeU0Q3yH)

{{% include "includes/engineering/software_supply_chain_security-shared-links.md" %}}

## 沿革 {#history}

FY27 の Sec 再編で、AI 固有のガバナンス業務は [AI Governance グループ](/handbook/engineering/development/sec/security-governance/ai-governance/)に移りました。`group::compliance` のラベル履歴は Compliance が引き継いでいます。
