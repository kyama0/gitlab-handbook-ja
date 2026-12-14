---
title: "GitLab Rebased"
description: "GitLab Rebased カードを共有する方法"
upstream_path: /handbook/marketing/developer-relations/engineering/showcase-your-contributions/rebased/
upstream_sha: "01f835f06db20910292a19bbc4a918173612b28d"
translated_at: "2026-12-14T21:07:15+00:00"
translator: codex
stale: false
lastmod: "2026-12-14T11:38:33-05:00"
---

[GitLab Rebased](https://rebased.gitlab.com)では、GitLab での 1 年をゲームで振り返れます。
各レベルはあなたの 1 年間の貢献をもとに作られ、最後にクラスが決まり、共有用のカードを受け取れます。

## カードを入手する

1. [rebased.gitlab.com](https://rebased.gitlab.com)にアクセスします。
1. 自分の 1 年をプレイします。
1. 最後にカードと、自分の貢献を数字で確認できるダッシュボードが表示されます。

## カードを共有する

- **リンクを共有する。** Rebased のリンクを投稿すると、プレビューにカードが表示されます。
- **プロフィール README に埋め込む。** 以下の画像のいずれかを使い、`USERNAME` を自分の GitLab ユーザー名に置き換えてください。

| 画像 | 表示内容 |
| --- | --- |
| `https://rebased.gitlab.com/USERNAME/strip.svg` | カードを載せた帯状の画像 |
| `https://rebased.gitlab.com/USERNAME/mini.svg` | 小さなカード |
| `https://rebased.gitlab.com/USERNAME/card.svg` | カード全体 |
| `https://rebased.gitlab.com/USERNAME/badge.svg` | バッジ |
| `https://rebased.gitlab.com/USERNAME/cards.svg` | カードを取得したすべての年のカード |

たとえば、Markdown ファイルにカード全体を表示するには、次のように記述します。

```markdown
![GitLab Rebased card](https://rebased.gitlab.com/USERNAME/card.svg)
```

帯状の画像、小さなカード、カード全体、バッジの各画像には、最新のカードが表示されます。
`cards.svg` の画像には、すべての年のカードが表示されます。

## 貢献者統計バナーにカードを表示する

[貢献者統計バナー](/handbook/marketing/developer-relations/engineering/showcase-your-contributions/stats-banner#rebased-card)に Rebased カードを表示できます。
`stacked` または `slotted` レイアウトのバナーコードをコピーするには、[Rebased](https://rebased.gitlab.com)のサマリーの末尾にある共有オプションを開き、**Add to my contributor banner** を選択してください。
`showcase` または `badge` を使う場合は、バナーの URL にレイアウトを手動で追加してください。
