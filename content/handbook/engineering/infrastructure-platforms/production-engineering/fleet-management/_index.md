---
title: "Fleet Management チーム"
description: "Fleet Management チームは、GitLab の本番環境を支えるコア Kubernetes クラスター、VM、標準化された OS イメージ、主要な Infrastructure-as-Code プラットフォームを含む基盤インフラストラクチャをプロビジョニングし、セキュリティを確保し、保守します。"
upstream_path: "/handbook/engineering/infrastructure-platforms/production-engineering/fleet-management/"
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T09:36:40+00:00"
translator: codex
stale: false
lastmod: "2026-12-04T19:52:44+10:00"
---

Production Engineering の中で、Fleet Management チームは GitLab のコアインフラストラクチャ管理ユニットとして機能します。私たちは、コア Kubernetes クラスター、仮想マシン、標準化された OS イメージ、シークレット管理を含む基盤をプロビジョニング、スケール、セキュア化します。低レベルのコンピュートレイヤーを所有することで、社内のお客様が摩擦なく自分たちのサービスの構築とデプロイに完全に集中できるようにします。

## ミッション {#mission}

私たちのミッションは、GitLab の各チームに、安全でスケーラブルなコアインフラストラクチャと、最初のコミットから本番環境での安定稼働まで自分たちのサービスに責任を持つために必要な自動化の仕組みや実践方法を提供することです。

## 所有範囲と責任 {#ownership-and-responsibilities}

Fleet Management チームは次に注力します。

1. **コア Kubernetes インフラストラクチャ:** GitLab のコア GKE クラスターのプロビジョニング、スケーリング、健全性管理。
2. **Kubernetes ワークロード管理:** クラスターへワークロードをデプロイするために必要なツールとプラットフォーム（例: ArgoCD、Helmfile、Helm charts）の管理。
3. **仮想マシンおよび OS イメージ管理:** フリート全体の OS ベースライン、OS イメージシステムの設計と保守、および大規模 VM 移行の管理。
4. **Ops インフラストラクチャ:** [ops.gitlab.net](https://ops.gitlab.net/)と関連する Ops runners の所有と保守。
5. **シークレット管理:** GitLab のシークレット管理（Vault）のための基盤インフラストラクチャの所有と運用。
6. **Infrastructure-as-Code (IaC) および共有ツール:** 標準化されたデプロイを確保するため、主要な設定リポジトリ（例: `infra-mgmt`、core Chef、Terraform scaffolding）と共有 CI テンプレート（例: Common CI Tasks）を保守する。
7. **クラウドベンダーエンゲージメント管理:** 私たちのコアフリートとインフラストラクチャのニーズを支えるため、クラウドベンダーとの関係とエンゲージメントを管理する。

## 支援を受ける {#getting-assistance}

- **Slack:** [#g_fleet_management](https://gitlab.enterprise.slack.com/archives/C0ACE4T2R6W)

## よく使うリンク {#common-links}

| | |
|--------------------------------|---------------------------------------------------------------------------------------------------|
| **ワークフロー**               | [Infrastructure Platforms Project Management](/handbook/engineering/infrastructure-platforms/project-management/) |
| **GitLab.com**                 | `@gitlab-org/production-engineering/fleet-management` |
| **チーム Slack チャンネル**    | [#g_fleet_management](https://gitlab.enterprise.slack.com/archives/C0ACE4T2R6W) - チームチャンネル |

## チームメンバー {#team-members}

{{< team-by-manager-slug manager="galon3" department="Production Engineering Fleet Management Team" >}}

## 私たちの働き方 {#how-we-work}

私たちは [Infrastructure Platforms 全体のプロセス](/handbook/engineering/infrastructure-platforms/project-management/)に従い、GitLab の価値観に沿って仕事を進めることを基本としています。

### ラベル {#labels}

Fleet Management のラベルはすべて、GitLab.com の `gl-infra` グループにあります。作業の追跡に ops.gitlab.net は使用しません。

Production Engineering 全体で作業状況を把握するため、次の部門ラベルを使用してください。

- すべてのエピックと Issue に `group::Fleet Management`、`section::production engineering`、`devops::production_engineering` を付けます。
- `workflow-infra::` で現在のステータスを示します。
- すべてのエピックに `infra-category::` を付け、`KTLO`、`Tech Debt`、`Customer Innovation`、`Internal Innovation` のいずれかを指定します。

チーム内の計画には、次のチームラベルを使用します。

- `fleet::` は作業領域を示します。`access-auth`、`capacity-management`、`security-patching`、`dependency-automation`、`dr-failover`、`ops-gitlab-instance`、`vault`、`charts`、`reliability`、`ci-tooling`、`os-images`、`terraform-modules`、`iac-infra`、`gitops-k8s` のいずれかを指定します。
- `Fleet::` は作業の種類を示します。`KTLO`、`Meta`、`Project Work`、`Requests` のいずれかを指定します。
- `fleet-roadmap::` はチームのロードマップ上の区分を示します。`committed`、`likely`、`exploratory`、`backlog` のいずれかを指定します。

Fleet Management に支援を依頼するには、プロジェクトにかかわらず、対象の Issue に `Fleet::Requests` と `group::Fleet Management` を付けてください。

### ミーティングと儀式 {#meetings-and-rituals}

- **週次チームミーティング:** チームは毎週 60 分のミーティングを開き、新しい infradev Issue のトリアージも行います。
- **レトロスペクティブ:** 私たちのプロセスを振り返り、継続的改善の文化を促進するため、チームレベルのレトロスペクティブ Issue を定期的に作成します。
- **オンコール:** 私たちが所有するインフラストラクチャの信頼性を維持するため、すべてのチームメンバーがオンコールの当番に加わります。

### Infradev ワークフロー {#infradev-workflow}

Fleet Management に割り当てられた [infradev](/handbook/engineering/workflow/#infradev) Issue をトリアージするために、次のワークフローを使用します。このワークフローは提案段階であり、何がうまく機能するかを学びながらイテレーションすることを想定しています。

1. **トリアージ状態での自動割り当て:** 新しい infradev Issue が私たちのチームにルーティングされると、[triage-ops](https://gitlab.com/gitlab-org/quality/triage-ops)がすべてのチームメンバーをその Issue に自動的に割り当て、トリアージ状態であることを示します。
2. **協働トリアージ:** チームの誰でも Issue をトリアージできます。目的は次を確認することです。
   1. Issue が妥当であり、対応するのに十分なコンテキストがある。
   1. Fleet Management がその Issue を所有する適切なチームである。
   1. 優先度ラベルが適切である。
   1. 期限が現実的である。
3. **作業準備完了:** Issue がトリアージを通過したら、すべてのチームメンバーの割り当てを解除し、`~"workflow-infra::ready"` ラベルを適用して準備完了キューに移動します。
4. **準備完了キューから取得:** チームメンバーはキャパシティに応じて準備完了キューから作業を取得します。期限が近づいている場合、何も抜け落ちないように、bot がランダムに Issue をチームメンバーに割り当てる場合があります。
