---
title: ナレッジ記事のライフサイクル
description: Support のナレッジ記事を作成してから廃止するまでの流れ
upstream_path: "/handbook/support/knowledge-base/kb-lifecycle/"
translator: codex
upstream_sha: da181d02f81621b3b3fd20147a7c15cb42b7902a
lastmod: "2026-12-22T12:56:07-05:00"
translated_at: "2026-12-22T21:18:09.054Z"
stale: false
---

## ライフサイクルの概要

どの方法で記事を作成しても、最後に記事リポジトリにマージリクエストを提出し、それをマージすると記事が公開されます。

![ナレッジ管理](/images/support/assets/supportarticlelifecycle.png)

## 記事の作成

まず、ナレッジベースと[記事リポジトリ](https://gitlab.com/gitlab-com/support/articles)を検索してください。同じ問題を扱う記事がすでにあれば、その記事を更新します。

| 方法 | 適した場面 | 手順 | 利用状況 |
| --- | --- | --- | --- |
| [KB Creation Agent](https://gitlab.com/gitlab-com/support/support-project-portfolio/-/work_items/84) | 解決済みのチケットから記事を作成するとき（推奨） | Glean の「Ticket to KB」または `/create-kb` が計画案を作成します。依頼者が承認すると、Duo Developer がマージリクエストを作成します。 | 2026 年 9 月 21 日から提供中 |
| Slack の Compass | Slack の会話で得た知識を記事にするとき | Compass に KB 記事の作成を依頼してフォームに記入すると、Compass がマージリクエストを作成します。 | テスト中 |
| 手作業 | チケットがないときや、最初から執筆するとき | Web IDE でテンプレートをコピーし、`master` を対象に「New KB Article」マージリクエストを作成します。 | 利用可能 |

自分で記事を書かずに作成を依頼する場合は、Slack で次のコマンドを実行します。記事の下書きではなく、依頼用の Issue が作成されます。

```text
/gitlab gitlab-com/support/articles issue new <title>
<description>
```

## チェック、人によるレビュー、公開

**すべてのナレッジ記事は、公開前に人がレビューする必要があります。** AI が下書きした記事を含め、どの方法で作成した記事にも適用されます。

1. **作成者による確認。** 依頼者は、内容の正確さ、公開範囲（`public: true` または `false`）、公開記事に顧客データや社内リンクが含まれていないことを確認します。
2. **自動チェック。** CI がフロントマター、タイトルの重複の有無、ファイルの配置を検証します。トリアージフローが `product_categories` を入力します。
3. **Knowledge Champion によるレビュー。** [Article Publishers](https://gitlab.com/groups/gitlab-com/support/article-publishers/-/group_members?with_inherited_permissions=exclude)のメンバーが、技術的な正確さ、テンプレートに沿った書式、リンクを確認します。修正が必要な場合は作成者に差し戻します。
4. **公開。** レビュアーが承認してマージします。その後、`instances` の設定に従って [Global](https://support.gitlab.com/hc/en-us/sections/15215649512604-Knowledge-Base)と [US Government](https://federal-support.gitlab.com/hc/en-us/sections/29015014994068-Knowledge-Base)のサポートポータルに記事が同期されます。

詳しくは[記事作成のワークフロー](/handbook/support/knowledge-base/article-creation-workflow/)を参照してください。

## 記事の保守と廃止

- **再利用の機会にレビューします。** 記事を使ったときに、誤りや古くなった情報があれば修正します。
- **更新**には「Existing KB Article」マージリクエストを使います。大きな変更には技術レビューが必要です（[ナレッジ記事のワークフロー](/handbook/support/knowledge-base/knowledge-workflow/)を参照）。
- **定期レビュー。** 各分野の専門家と Knowledge Champion が定期レポートに基づいて記事をレビューします（[記事のレビュープロセス](/handbook/support/knowledge-base/article-review/)を参照）。
- **廃止**するには、リポジトリから記事を削除した後、Customer Support Systems（CSS）にポータルからの削除を依頼します。
