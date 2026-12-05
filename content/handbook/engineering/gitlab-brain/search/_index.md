---
title: "Search & Retrieval"
description: "GitLab で情報を見つける仕組みです。あらゆるコンテンツタイプを横断する検索と、その基盤となるインデックスを扱います。"
upstream_path: /handbook/engineering/gitlab-brain/search/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
lastmod: "2026-12-04T18:49:25+01:00"
translated_at: "2026-12-05T08:11:49+00:00"
translator: codex
stale: false
---

## 担当範囲 {#scope}

Search & Retrieval は、[GitLab Brain](/handbook/engineering/gitlab-brain/) セクションのステージの 1 つです。GitLab で情報を見つける仕組みを担当します。あらゆるコンテンツタイプ（コード、Issue、マージリクエスト、エピック、コメント、コミット、Wiki、ユーザー、プロジェクト）を横断する検索と、その基盤となるインデックスが対象です。

## グループ {#groups}

このステージには 2 つのグループがあります。

### Search Experience {#search-experience}

このグループは、GitLab を検索したときに利用者が触れる部分を担当します。あらゆるコンテンツタイプの検索体験、人とエージェントがそれぞれの権限で呼び出す検索 API、検索結果のランキングが対象です。ランキングをこのグループの担当とするのには理由があります。結果の関連性は検索体験の質を左右するため、その品質に責任を持つグループがランキングを調整できるようにしています。ランキングの変更でエンジンのコードにも手を入れる必要がある場合は、このグループが仕様を定め、Search Infrastructure がレビューします。インデックスの内部実装は引き続き Search Infrastructure が担当します。

### Search Infrastructure {#search-infrastructure}

このグループは GitLab のすべての検索インデックスを運用します。[Exact Code Search](https://docs.gitlab.com/user/search/exact_code_search/)を支える Zoekt、[Advanced Search](https://docs.gitlab.com/user/search/advanced_search/)を支える Elasticsearch、両者のインデックスを最新に保つパイプラインが対象です。複雑なサブシステムを扱うグループとして、限られた領域に深い専門知識を持っています。SLO、インデックスの鮮度、キャパシティ、コスト、アップグレードに責任を持ちます。その上で提供する検索体験とランキングは Search Experience が担当します。

## チーム {#team}

| 役職 | チームメンバー |
|---|---|
| Engineering Manager（代行） | {{< member-by-gitlab "johnmason" >}} |

チームメンバー、日々のプロセス、働き方については、[Global Search Group](/handbook/engineering/ai/search/)のページに記載しています。

## 私たちへの相談・依頼 {#working-with-us}

- Slack チャンネル [#g_global_search](https://gitlab.slack.com/app_redirect?channel=g_global_search)（社内限定）
