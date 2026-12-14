---
title: "貢献者統計バナー"
description: "貢献者統計バナー"
upstream_path: /handbook/marketing/developer-relations/engineering/showcase-your-contributions/stats-banner/
upstream_sha: "01f835f06db20910292a19bbc4a918173612b28d"
translated_at: "2026-12-14T21:07:15+00:00"
translator: claude
stale: false
lastmod: "2026-12-14T11:38:33-05:00"
---

GitLab プロフィール README、個人ウェブサイト、または SVG を埋め込めるその他の場所に動的な統計バナーを追加できます。
以下の例を参照してください:

[![Lee's Contributor Stats](https://contributors.gitlab.com/users/leetickett-gitlab/banner.svg)](https://contributors.gitlab.com/users/leetickett-gitlab)

## 使い方

README または任意の Markdown ファイルに以下の行を追加し、`USERNAME` をあなたの GitLab ユーザー名に置き換えます:

```markdown
[![GitLab Contributor Stats](https://contributors.gitlab.com/users/USERNAME/banner.svg)](https://contributors.gitlab.com/users/USERNAME)
```

例えば、あなたの GitLab ユーザー名が `awesome-tanuki` の場合、以下を使用します:

```markdown
[![GitLab Contributor Stats](https://contributors.gitlab.com/users/awesome-tanuki/banner.svg)](https://contributors.gitlab.com/users/awesome-tanuki)
```

プロフィール README をまだ設定していない場合は、これらのドキュメントに従って [GitLab プロフィールに README を追加する方法](https://docs.gitlab.com/user/profile/#add-details-to-your-profile-with-a-readme)を学んでください。

## 仕組み

バナーは [GitLab Contributor Platform](https://contributors.gitlab.com) からあなたの貢献者統計を動的に表示します。
あなたの統計はバナーが読み込まれるたびに自動的に更新されます。

### 貢献者レベル

バナーは、Contributor Platform 上のあなたのレベルに対応する、現在の貢献者レベルを表示します。

[レベルとポイントがどのように計算されるか](https://contributors.gitlab.com/docs/user-guide)について Contributor Platform で詳しく学ぶ。

## Rebased カード {#rebased-card}

[GitLab Rebased](https://rebased.gitlab.com)のカードを持っていれば、バナーに表示できます。
デフォルトでは、統計の下にカードを帯状に表示します。
別のレイアウトを使うには、バナーの URL の末尾に `?rebased=` とレイアウト名を追加してください。

| URL の末尾 | 表示結果 |
| --- | --- |
| _（何も追加しない）_ または `?rebased=stacked` | 統計の下に帯状のカードを表示します。これがデフォルトです。 |
| `?rebased=slotted` | 右側に小さなカードを表示します。 |
| `?rebased=showcase` | 右側にカード全体を表示します。 |
| `?rebased=badge` | 他のバッジの横に小さなバッジを表示します。 |
| `?rebased=off` | カードを表示せず、バナーのみを表示します。 |

たとえば、カード全体を表示するには、次のように記述します。

```markdown
[![GitLab Contributor Stats](https://contributors.gitlab.com/users/USERNAME/banner.svg?rebased=showcase)](https://contributors.gitlab.com/users/USERNAME)
```

バナーには最新の年の Rebased カードが表示されるので、新しい年のカードができると、URL を変更しなくてもカードが切り替わります。
まだ Rebased カードを持っていない場合、バナーの表示はこれまでと同じです。
バナーと Rebased がそれぞれ最大 1 時間コピーを保持するため、新しいカードや新しい年の情報が反映されるまでに最大 2 時間かかる場合があります。

`stacked` または `slotted` レイアウトのバナーコードをコピーするには、[Rebased](https://rebased.gitlab.com)のサマリーの末尾にある共有オプションを開き、**Add to my contributor banner** を選択してください。
`showcase` または `badge` を使う場合は、バナーの URL にレイアウトを手動で追加してください。

## 利用可能な対象

- **コミュニティメンバー**: あなたのバナーは、Contributor Platform 上のあなたのアクティビティに基づいて、貢献者レベルと統計を表示します。
- **GitLab チームメンバー**: あなたもバナーを使用できます！あなたのバナーは、レベルを表示する代わりに統計を表示し、チームメンバーであることを示します。
