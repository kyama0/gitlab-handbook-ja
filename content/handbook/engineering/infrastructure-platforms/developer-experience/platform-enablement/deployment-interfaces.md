---
title: "Developer Experience: Platform Enablement / Deployment Interfaces"
description: "Deployment Interfaces チームは、GitLab を構築するチームと運用する人々の間の共通の契約を担当します。"
upstream_path: "/handbook/engineering/infrastructure-platforms/developer-experience/platform-enablement/deployment-interfaces/"
upstream_sha: "75f4d1c53f36d399155837ac3b381b21e6a1b486"
lastmod: "2026-12-01T14:23:17Z"
translated_at: "2026-12-04T23:36:33+00:00"
translator: codex
stale: false
---

## ミッション {#mission}

私たちは、GitLab を構築するチームと運用する人々の間の契約を担当しています。これにより、エンジニアのノート PC、GitLab.com、Dedicated、Cells、すべての Self-Managed のお客様の環境など、GitLab が稼働するどの環境にも同じ方法でサービスをデプロイできます。

## 私たちの担当範囲 {#what-we-own}

Deployment Interfaces は [Fairway](https://gitlab.com/gitlab-com/gl-infra/platform/runway/fairway)を担当しています。開発者がサービスを記述した短いマニフェストを作成すると、Fairway がデプロイ可能な Helm チャートに変換します。

モジュール化されたサービスへの移行に伴い、新しいサービスはすべて、ローカル、CI、GitLab.com、Dedicated、Self-Managed のどの環境でも動作する必要があります。Fairway がなければ、各チームがそれぞれ異なるチャートを作成することになり、大半のチームはロールアウトの段階で初めて、いずれかの環境の制約を見落としていたことに気づきます。Fairway が環境ごとの制約に対応するため、各チームはその専門知識を身につけなくても、どのサービスも同じ方法で構築できます。

## ビジョン {#vision}

どのチームも、基盤の仕組みを知らなくても、サービスの構想からすべての環境へのデプロイまで進められます。

これは [Theseus](/handbook/engineering/architecture/design-documents/theseus_platform_vision/)の契約を具体化したものです。チームが必要なものを宣言すると、Fairway がどこにでもデプロイできるチャートを生成します。[Caproni](https://gitlab.com/gitlab-org/caproni)は同じチャートをローカルで実行するため、環境に起因する問題はロールアウト前に手元のノート PC で見つかります。

## プラットフォームバインディング {#platform-bindings}

Fairway のマニフェストに記述するのは、サービスが必要とするものです。それをどう用意するかは環境ごとに決まります。たとえば「PostgreSQL 互換のデータベースが必要」という行は要求を表し、各環境のオペレーターが、その環境に合った方法で要求を満たします。Theseus はこれを[プラットフォームバインディング](/handbook/engineering/architecture/design-documents/theseus_platform_vision/#platform-bindings)と呼びます。サービスを開発するチームは、実際にどの実装が割り当てられるかを知る必要はありません。

## 何を開発するかの判断基準 {#how-we-decide-what-to-build}

- **個別対応より共通で使える標準手順を優先します。** 最も多くのチームに役立つものを作り、最も簡単なリリース方法が適切な方法になるようにします。単一のチームやサービスだけに向けた機能は作りません。
- **どのチームのリリースも妨げません。** Fairway がまだ対応していないケースでも、用意された回避手段を使ってリリースできます。そのケースは、次に何を作るかを決める際の判断材料にします。
- **初めから汎用性を考えて設計します。** 新しいサービスパターンには、Fairway を作り直すことなく、小さな変更で対応できるようにします。

## チームメンバー {#team-members}

{{< team-by-manager-slug manager="mkomor1" team="Deployment Interfaces(.*)" >}}

## 主要プロジェクト {#primary-projects}

| 名前 | 説明 |
|------|-------------|
| [Fairway](https://gitlab.com/gitlab-com/gl-infra/platform/runway/fairway) | サービスのデプロイ構成と依存するインフラを宣言した `FairwayManifest` から、自己完結した Helm チャートを生成します。Fairway は Kubernetes ベースのデプロイ先に向けた Deployment Interfaces の契約を具体化した実装です。 |

## 今四半期の重点事項（FY27 Q4） {#current-focus-fy27-q4}

私たちは、リクエストごとに個別対応を追加せずに済むよう、あらゆるサービスパターンを扱える設計に Fairway を作り替えています。2027 年 1 月 29 日の Theseus の一般提供開始までに、新しく参加するチームが、私たちの直接の支援を受けずに自分たちでサービスのオンボーディングを最初から最後まで進められるようにするのが目標です。進捗は [&472](https://gitlab.com/groups/gitlab-org/quality/-/epics/472)で追跡しています。

この取り組みには次の項目が含まれます。

- [1 つのチャートで複数のワークロードを扱う](https://gitlab.com/gitlab-com/gl-infra/platform/runway/fairway/-/work_items/33)
- [マイグレーション専用のステップを設ける](https://gitlab.com/gitlab-com/gl-infra/platform/runway/fairway/-/work_items/49)

## 今後の方向性（FY28） {#direction-fy28}

- **Fairway を標準にします。** 新しいモジュール化サービスに限らず、すべてのチームが Fairway でデプロイします。
- **恩恵を受けるチームの数で優先度を決めます。** 変更がいくつのチームに役立つかを基準に、作業に優先順位を付けます。
- **エージェントが使いやすい設計を標準にします。** 小さく検証済みのマニフェストは、手書きの Helm チャートに比べ、エージェントが記述しやすく、レビュアーも確認しやすくなります。common-template-copier の [Fairway スキル](https://gitlab.com/gitlab-com/gl-infra/platform/runway/fairway/-/work_items/42)がその第一歩です。

## 私たちとの協働方法 {#working-with-us}

| 項目 | リンク |
|------|-------|
| **Slack** | [`#g_deployment-interfaces`](https://gitlab.enterprise.slack.com/archives/C0BJ19WFZV3) |
| **リクエストとバグ** | [Fairway の Issue トラッカー](https://gitlab.com/gitlab-com/gl-infra/platform/runway/fairway/-/issues) |
| **ドキュメント** | [Fairway の README](https://gitlab.com/gitlab-com/gl-infra/platform/runway/fairway) |
| **Theseus** | [Theseus のドキュメント](https://theseus.gitlab.net/) |

## 私たちの働き方 {#how-we-work}

各四半期の作業は [Platform Enablement の四半期エピック](https://gitlab.com/groups/gitlab-org/quality/-/epics/468)に集約します。
