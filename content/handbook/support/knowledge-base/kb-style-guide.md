---
title: ナレッジベーススタイルガイド
description: サポートのナレッジベース記事を執筆するためのガイドライン
upstream_path: /handbook/support/knowledge-base/kb-style-guide/
upstream_sha: 6c73093986242c762a8f4a2769fbfba69b31fcf9
translated_at: "2026-05-08T13:00:00Z"
translator: claude
stale: false
lastmod: "2025-05-27T07:53:35-04:00"
---

このガイドでは、GitLab Support のナレッジベースに掲載する記事の執筆基準を説明します。記事の目的は、今まさに問題に直面しているお客様が自分で解決できるようにすること、また、サポートが必要な場合にも解決までの時間を短縮することです。このガイドに沿って執筆することで、どの記事でも一貫した形式と文体で情報をお届けできます。

## ナレッジベースの文体

KB 記事では、要点を簡潔に、わかりやすく正確に伝えてください。困った状況で記事を読むユーザーが多いため、できる限り明快でシンプルな説明を心がけましょう。

## フォーマット

特に指定がない限り、[ドキュメントスタイルガイド](https://docs.gitlab.com/development/documentation/styleguide/) に従い、[推奨用語リスト](https://docs.gitlab.com/development/documentation/styleguide/word_list/) を使ってください。重要なのは、顧客が信頼できる標準テンプレートに従って明確な情報を提供することです。

特に次のことに注意してください:

- [ローカリゼーションを意識した執筆](https://docs.gitlab.com/development/documentation/styleguide/#writing-for-localization)
- [大文字／小文字](https://docs.gitlab.com/development/documentation/styleguide/#capitalization)、特に機能名や製品名について
- [順序付きリストと順序なしリスト](https://docs.gitlab.com/development/documentation/styleguide/#choose-between-an-ordered-or-unordered-list)、それぞれの使い分け
- [略語](https://docs.gitlab.com/development/documentation/styleguide/#acronyms)

### タイトル

H1 ヘッダーが Zendesk 上のドキュメントタイトルになります。例:

```text
# This is the page title
```

テンプレートから新しい KB 記事を作成する際、Zendesk で記事を正しく公開するためにタイトルを変更する必要があります。

良いタイトルは、簡潔さを保ちながら記事の内容を端的に説明します。最初の単語と固有名詞のみ大文字にし、迷ったらドキュメントスタイルガイドの [大文字／小文字](https://docs.gitlab.com/development/documentation/styleguide/#capitalization) を参照してください。関連性があればエラースニペットを含めてもよいですが、タイトルの長さに注意してください。

一般的に次の内容を扱います:

- Break/fix: 問題が起きたときにお客様が実際に目にする症状
- How-to: 特定のタスクを完了する方法
- Q&A: 顧客が抱きそうな質問

例:

- Break/fix: [504 Gateway timeouts and performance degradation after losing PostgreSQL nodes](https://support.gitlab.com/hc/en-us/articles/16783619814044-504-Gateway-timeouts-and-performance-degradation-after-losing-PostgreSQL-nodes)
- How-to: [How to update the Primary email address of multiple users](https://support.gitlab.com/hc/en-us/articles/16784431039132-How-to-update-the-Primary-email-address-of-multiple-users-LDAP-and-SAML)
- Q&A: 環境をアップグレードするために必要な手順は何か？

### 説明

このセクションでは、解決が必要な症状、タスク、または状況を記述します。現時点では、検索エンジン最適化（SEO）のために最初の 140 文字がインデックスされると考えています。

- 実際に起きた問題について書いてください。仮定の話は避け、未確認の状況にも触れる必要がある場合は補足として記載します。
- エントリは重要度の高い順に上から下へ並べます。
- 関連するコンテキストをできるだけ多く含めます。小さな症状の一つひとつが、顧客の自己診断を助けるデータポイントです。
- 検索性を高めるため、ユーザーが遭遇する正確なエラーやメッセージを説明文にテキストとして含めます。エラーメッセージの画像は避けます。
- エラーメッセージは引用ブロックに入れます。
- 複数の項目には順序なしリストを使います。

### 環境

環境セクションは、その KB に関連するカスタム構成、インストールタイプ、またはバージョンを素早く強調します。可能な限り具体的にしてください。

- 可能な限り順序なしリストを使う
- 影響を受けるオファリング - ドキュメントページの Offering セクションと整合させる
- 影響を受けるバージョン - 影響を受けるバージョンを強調する。
  - ドキュメントが製品のすべてのバージョンに影響する場合、最善の判断でバージョンセクションを省略するか、すべてのバージョンが影響を受ける旨を記載します。
  - バージョン番号について話す際は [earlier](https://docs.gitlab.com/development/documentation/styleguide/word_list/#earlier) と [later](https://docs.gitlab.com/development/documentation/styleguide/word_list/#later) を使います。
  - バージョンには製品名を併記します。例: `GitLab 17.4.4` や `GitLab Runner 14.3.1`。
  - 明確さのため、影響を受けるパッチバージョンを必ず示します。これはドキュメントスタイルガイドとは異なります。
    - マイナーバージョンの全パッチが影響を受ける場合、`All GitLab 17.4.x versions` のように書きます。
    - 修正がバックポートされた場合、`GitLab 17.4.0 to 17.4.6, fixed in 17.4.7` のように書きます。複数のマイナーバージョンが影響を受ける場合はこれを繰り返せます。

いくつかの例:

```markdown
- **Impacted offerings:**
  - GitLab Dedicated
  - GitLab Self-Managed
- **Impacted versions:**
  - GitLab 16.3.0 to 16.3.7, fixed in GitLab 16.3.8
  - GitLab 16.4.3 to 16.4.5, fixed in GitLab 16.4.8
```

```markdown
- **Impacted offerings:**
  - GitLab Self-Managed
- **Impacted versions:**
  - GitLab 17.0.4 and later
- GitLab Geo is configured
- LDAP is configured
```

```markdown
- **Impacted offerings:**
  - GitLab.com
- Project is configured with SAST scanning
```

### 解決策と回避策

「解決策」では、ユーザーが問題を解決するための手順を明確に示します。手順の前に概要を添えても構いません。解決策と回避策の両方がある場合は、レベル 3（###）の小見出しを設けて回避策を記載します。

1. このセクションのタイトルを内容に最も合うものに変更します: Solution または Workaround
1. 問題を解決または回避する手順を、次の例のようにできる限り簡潔に説明します。

    ```text
    1. On a rails or database node, connect to the database with `sudo gitlab-psql connect`
    1. Run:
    
        ```pgsql
        --- comment: explain what complicated command does if not obvious
        <complicated command>
        ```
    ```

- 異なる環境については、コマンドをサブ項目として並べます:
  - Linux: `<command>`
  - macOS: `<command>`
- 順番に完了する必要のあるタスクには順序付きリストを使います。将来ステップを追加または削除できるよう、すべての項目で `1.` を使います。
- 順序のないステップには順序なしリストを使います。
- 可能な限り既存のドキュメントへリンクします。

### 原因

ここでは、問題を引き起こしたのは **何か**、わかっていれば、その原因が **なぜ** 生じたのかも説明します。

原因がわかっても、すぐに問題を診断したり解決したりできるとは限りません。そのため、「原因」は「説明」と「解決策」の後に独立したセクションとして設けます。

原因がまだ調査中の場合は、原因不明と記載します。

必要に応じて、ドキュメント、ブログ記事、Issue、その他の資料へインラインでリンクします。

### 追加情報

追加情報の提供は任意ですが、他のセクションで扱われていない関連トピックを共有するのに役立ちます。ほとんどのセクションは簡潔で明確であるべきですが、ここでは以下のような情報や手順をより深く掘り下げられます:

- 「説明」で触れたログ、エラー、その他のデータの具体的な保存場所
- 「解決策」で使う情報を別の方法で調べるためのコマンド
- 賛成票を投じる価値のある関連機能の要望

### 関連リンク

このセクションは任意です。必要に応じて、関連する機能要望やバグの Issue、その他の情報へのリンクを載せてください。書式は[関連トピック](https://docs.gitlab.com/development/documentation/topic_types/index/related-topics)に従います。

ほかのセクションの本文中にリンクを挿入した場合も、ここにまとめておくと後からすぐに参照できます。

## 既存のドキュメントをできる限り活用する

すでにあるドキュメントはできる限り活用しましょう。問題を解決する手順がドキュメントや別の KB 記事に記載されている場合は、その箇所にリンクし、必要に応じて追加の手順や背景情報を記事に補足します。既存の解決策に追加すべき手順が新たにわかったら、元の解決策にその手順を書き加え、新しい記事から参照してください。

例:

- [情報を重複させずにドキュメントへリンクするよう Solution を更新](https://gitlab.com/gitlab-com/support/support-pages/-/merge_requests/98/diffs?diff_id=1210778953&start_sha=a6936a6ac8d26199db694ad1e44198368edc7efd)
- [手順を KB で更新するか、ドキュメントで更新するかについての議論](https://gitlab.com/gitlab-com/support/support-pages/-/merge_requests/98#note_2245546605)
