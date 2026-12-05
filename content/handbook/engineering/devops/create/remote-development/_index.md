---
title: 'Create:Remote Development グループ'
description: >-
  Remote Development グループは Create ステージに属し、Workspace と Web IDE の 2 つのカテゴリに注力していました。
upstream_path: /handbook/engineering/devops/create/remote-development/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T09:48:27+00:00"
translator: claude
stale: false
lastmod: "2026-12-04T12:52:21Z"
---

{{% alert title="注記" color="primary" %}}
Create:Remote Development グループはすでに解散しています。グループの原則、開発者向けチートシート、コミュニティからのコントリビューションに関するガイドは今後も役立つ可能性があるため、このページとその配下のページを参考資料として残しています。
{{% /alert %}}

## 概要

このグループは [Create ステージ](/handbook/engineering/devops/create/)に属していました。このステージは [Dev サブ部門](/handbook/engineering/devops/)の一部です。グループは `Workspace` と `Web IDE` の 2 つの[カテゴリ](https://about.gitlab.com/direction/create/#categories-in-create)に注力していました。

### 🤴 グループの原則

<span id="-team-principles" data-message="alias anchor for old links"></span>

[Create:Remote Development の原則](principles/)では、このグループがどのような原則を掲げていたかを説明しています。

### 📚 アーキテクチャ設計ドキュメント

設計ドキュメントは、アーキテクチャ設計ワークフローの中心となる成果物です。これから実装する機能の指針となる技術的なビジョンと原則を記述し、チームが同じ方針で進めるようにします。

- [Workspaces](../../../architecture/design-documents/workspaces/_index.md)

## 🔗 その他の役立つリンク

### 🏁 開発者向けチートシート

[開発者向けチートシート](developer-cheatsheet/)には、チーム内外のエンジニアに役立つヒント、コツ、覚えておきたいことを集めています。

### 🤗 幅広いコミュニティからのコントリビューションを育む

私たちは、Create:Remote Development チームのどの分野にも、外部のコントリビューターが参加しやすくしたいと考えています。
コントリビューションの対象になりそうな Issue は、特に丁寧に扱ってください。チームメンバーの Paul Slaughter が書いたガイドをぜひご覧ください。

[幅広いコミュニティからのコントリビューションを育む](community-contributions/)では、私たちが広くコミュニティからのコントリビューションを育む理由と、その方法をまとめています。

### 📹 GitLab Unfiltered プレイリスト

Remote Development グループは、グループとそのメンバーに関するすべての録画を[プレイリスト](https://www.youtube.com/playlist?list=PL05JrBw4t0KrRQhnSYRNh1s1mEUypx67-)にまとめています。このリストは YouTube の [GitLab Unfiltered](https://www.youtube.com/channel/UCMtZ0sc1HHNtGGWZFDRTh5A) チャンネルにあります。

### ボードの列を広げる

ボードのリストは、デフォルトの列幅では一度に見える項目が少なく、何度もスクロールしなければならず、使いにくいことがあります。

[この問題に対処するための Issue](https://gitlab.com/gitlab-org/gitlab/-/issues/15927)がオープンされています。解決するまでは、[この Issue のコメント](https://gitlab.com/gitlab-org/gitlab/-/issues/15927#note_214871708)で提案された次の JavaScript ブックマークレットを使うと、ボードの幅全体をリストに使えます。「Wider board lists」という名前のブックマークを作成し、次のコードをリンク先に指定してください。

```text
javascript:(function(){var el=document.getElementsByClassName('boards-list');for(i=0;i<el.length;++i){el[i].style.padding=0;el[i].style.display='table';}el=document.getElementsByClassName('board');for(i=0;i<el.length;++i){el[i].style.padding=0;el[i].style.border='0';el[i].style.display='table-cell';}el=document.getElementsByClassName('board-inner');for(i=0;i<el.length;++i){el[i].style.padding=0;el[i].style.border='0';}})();
```
