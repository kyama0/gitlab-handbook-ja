---
title: "Developer Experience: Platform Enablement"
description: "Platform Enablement は、各チームがサービスを本番環境に投入する前に、そこで動作することを確認できるよう支援します。Deployment Interfaces、Deployment Environments、Performance Enablement の 3 チームを統括しています。"
upstream_path: "/handbook/engineering/infrastructure-platforms/developer-experience/platform-enablement/"
upstream_sha: "75f4d1c53f36d399155837ac3b381b21e6a1b486"
lastmod: "2026-12-01T14:23:17Z"
translated_at: "2026-12-04T23:36:33+00:00"
translator: codex
stale: false
---

## 概要 {#overview}

Platform Enablement には、GitLab のサービスを構築する人々と、それらのサービスが稼働する環境をつなぐ 3 つのチームが集まっています。サービスをリリースするどのチームにも「本番環境で動くのか」という共通の疑問があります。私たちの各チームが、この疑問の一部に答えます。

## 機能別チーム {#functional-teams}

Platform Enablement は、機能別に次の 3 チームに分かれています。

- [Deployment Interfaces](deployment-interfaces.md)：GitLab が稼働するすべての環境にデプロイできるでしょうか。Deployment Interfaces が担当する Fairway は、サービスを記述した短いマニフェストを、どの環境にもデプロイできる Helm チャートに変換します。
- [Deployment Environments](deployment-environments.md)：手元のノート PC だけでなく、実際のインフラでも動くでしょうか。Deployment Environments が担当する Hangar は、エンジニアとエージェントが必要なときに使える、本番に近い環境を提供します。
- [Performance Enablement](performance-enablement.md)：実際の負荷に耐えられるでしょうか。Performance Enablement は、各チームがそれを確かめるためのツールを担当します。

## ミッション {#mission}

すべてのチームが、自分たちのサービスを本番環境に投入する前に、そこで動くことを自分たちの手で確かめられるようにします。

## ビジョン {#vision}

サービスがステージングに到達する前に、担当チームはすでに 3 点を確認できています。GitLab が稼働するどの環境にもデプロイできること、実際のインフラで動作すること、負荷に耐えられることです。チームは私たちの対応を待つことなく、Fairway、Hangar、私たちのパフォーマンスツールを使って自力で確認します。エンジニアもエージェントも同じ手順を使います。

これは、[Theseus](/handbook/engineering/architecture/design-documents/theseus_platform_vision/)のプラットフォーム契約に、実際に動作するという裏付けを加えたものです。各チームが必要なものを宣言し、オペレーターがその提供方法を決め、私たちはその仕組みが機能することを容易に実証できるようにします。

## チームメンバー {#team-members}

このチームのメンバーは次のとおりです。

{{< team-by-manager-slug manager="mkomor1" team="(Deployment Environments|Deployment Interfaces|Performance Enablement)(.*)" >}}

## 私たちとの協働方法 {#working-with-us}

| 項目 | リンク |
|------|-------|
| **Slack** | [`#g_platform-enablement`](https://gitlab.enterprise.slack.com/archives/C0BPRFV6WNA) |

機能別の各チームには、それぞれ専用の Slack チャンネルと Issue トラッカーがあります。各チームのページに掲載しています。

## 私たちの働き方 {#how-we-work}

各四半期の作業は [Platform Enablement の四半期エピック](https://gitlab.com/groups/gitlab-org/quality/-/epics/468)に集約します。
