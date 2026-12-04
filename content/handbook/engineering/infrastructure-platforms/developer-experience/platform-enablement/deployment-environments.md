---
title: "Developer Experience: Platform Enablement / Deployment Environments"
description: "Deployment Environments チームは Hangar を担当しています。Hangar は、エンジニアとエージェントが必要なときに使える、本番に近い GitLab 環境を提供します。"
upstream_path: "/handbook/engineering/infrastructure-platforms/developer-experience/platform-enablement/deployment-environments/"
upstream_sha: "75f4d1c53f36d399155837ac3b381b21e6a1b486"
lastmod: "2026-12-01T14:23:17Z"
translated_at: "2026-12-04T23:36:33+00:00"
translator: codex
stale: false
---

## ミッション {#mission}

私たちはエンジニアとエージェントに、本番に近い環境で自分の変更を動かせる場所を提供し、使用後は環境を確実に削除します。

## 私たちの担当範囲 {#what-we-own}

Deployment Environments は [Hangar](https://gitlab.com/gitlab-org/quality/hangar)を担当しています。Hangar は、手元のノート PC では足りないときに [Caproni](https://gitlab.com/gitlab-org/caproni) 環境を動かせる共有の場所です。Caproni は [Development Tooling](/handbook/engineering/infrastructure-platforms/developer-experience/development-tooling/) チームが担当します。私たちが担当するのは、Caproni をリモートで実行する環境と、その環境を安全に共有するための仕組みです。

GitLab が相互に連携する複数のサービスに分かれていくにつれ、こうした環境はますます重要になります。自分の変更を本番に近い環境で動かして確認したいとき、ノート PC で使えるのは自分にしか見えない単一ノードだけですし、CI を自分で対話的に操作することもできません。人が手作業で立ち上げた環境は後片付けされず、いつの間にかコストがかさみます。Hangar はこの隙間を埋めます。

## ビジョン {#vision}

エンジニアでもエージェントでも、本番に似た環境を立ち上げ、変更をテストし、使い終わった環境を破棄できます。低コストで互いに隔離され、「Hangar では動いた」という結果が意味を持つほど本番に近い環境を目指します。

[Theseus](/handbook/engineering/architecture/design-documents/theseus_platform_vision/)にとって、これは検証を開発の早い段階に移す取り組みです。サービスがステージングに到達する前に、ローカルで使っているのと同じ Caproni 構成で、実際のオペレーターと組み合わせて動かします。これは私たちの AI ファーストの方針にも合っています。エージェントは人間をはるかに上回る数の環境を作成するようになります。テストに合格したことに加えて、変更が実際に動くことを示せる環境が必要です。

## 責任の範囲 {#boundaries}

- **私たちの担当範囲**は、共有ホストクラスターと、それを取り巻くすべての仕組みです。チームごとの実験環境、チーム間の分離、ルーティング、有効期限とクリーンアップ、クォータ、コストの可視化を含みます。
- **Development Tooling の担当範囲**は Caproni 自体で、Caproni を使って GitLab をデプロイする方法も含みます。
- **対象外の作業**
  - `staging-ref` の置き換え
  - 長期間使い続ける共有環境の提供。環境は各自で作成し、有効期限が来ると失効します。
  - GitLab.com のフリート運用

## チームメンバー {#team-members}

{{< team-by-manager-slug manager="mkomor1" team="Deployment Environments(.*)" >}}

## 主要プロジェクト {#primary-projects}

| 名前 | 説明 |
|------|-------------|
| [Hangar](https://gitlab.com/gitlab-org/quality/hangar) | 単一の共有ホストクラスター上で、必要に応じて作成できる本番に近い GitLab 環境です。各チームには専用の実験環境があり、その中に短期間だけ使う環境を必要な数だけ作成できます。Caproni がそこに GitLab をデプロイします。 |

## 今四半期の重点事項（FY27 Q4） {#current-focus-fy27-q4}

今四半期は、個人に加えてチームでも Hangar を活用できるようにしています。各チームにクォータ付きの専用の実験環境を提供し、使われていない環境を削除し、チームが支出を確認できるようにします。目標日は 2027 年 1 月 29 日です。チームごとのコストレポートには、ホストクラスターの恒久的な設置先と課金の仕組みが必要なため、この部分の提供は遅れる可能性があります。進捗は [&463](https://gitlab.com/groups/gitlab-org/quality/-/epics/463)で追跡しています。

## 今後の方向性（FY28） {#direction-fy28}

- **マルチクラスターへの対応。** Caproni のマルチクラスター化に合わせて、Hangar も対応する必要があります。そうしないと、クラスターをまたぐバグが本番で初めて見つかることになります。
- **デプロイ先と同じオペレーターの使用。** Hangar でも各デプロイ先の環境と同じオペレーターを動かし、実際にリリースするシステムをテストします。
- **エージェント利用への対応。** エージェントは、人よりはるかに頻繁に環境を作成・破棄するようになります。Hangar はその量を処理しながら、コストやクリーンアップを管理できる必要があります。

## 私たちとの協働方法 {#working-with-us}

| 項目 | リンク |
|------|-------|
| **Slack** | [`#g_deployment-environments`](https://gitlab.enterprise.slack.com/archives/C0BQ47JJH9N) |
| **リクエストとバグ** | [Hangar の Issue トラッカー](https://gitlab.com/gitlab-org/quality/hangar/-/issues) |
| **利用を始めるには** | [Hangar のドキュメント](https://gitlab.com/gitlab-org/quality/hangar/-/blob/main/docs/README.md)のうち、まず[デプロイガイド](https://gitlab.com/gitlab-org/quality/hangar/-/blob/main/docs/deploying-gitlab-to-remote-vcluster.md)を参照してください。 |
| **Caproni** | [Caproni のドキュメント](https://gitlab-org.gitlab.io/caproni/) |

Hangar 環境には社内 VPN からのみアクセスできます。

## 私たちの働き方 {#how-we-work}

各四半期の作業は [Platform Enablement の四半期エピック](https://gitlab.com/groups/gitlab-org/quality/-/epics/468)に集約します。
