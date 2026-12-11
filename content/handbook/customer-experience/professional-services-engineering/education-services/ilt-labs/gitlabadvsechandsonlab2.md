---
title: "GitLab Advanced Security - ハンズオンラボ：GitLab のコードを保護する"
description: "このハンズオンガイドでは、CODEOWNERS ファイルの設定方法を説明します。"
upstream_path: /handbook/customer-experience/professional-services-engineering/education-services/ilt-labs/gitlabadvsechandsonlab2/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
lastmod: "2026-12-11T09:24:39-05:00"
translated_at: "2026-12-12T08:40:11+09:00"
translator: codex
stale: false
---

> 推定所要時間：20 分

## はじめに {#preface}

このラボでは、`CODEOWNERS` ファイルと、ルールのさまざまな書き方を学びます。`CODEOWNERS` ファイルには、リポジトリ内の特定のファイルやディレクトリの責任者を定義できます。保護ブランチと組み合わせると、適切な担当者によるレビューと承認をマージの必須条件にできます。

`CODEOWNERS` ファイルを段階的に作成しながら、次の設定を試します。

- ワイルドカードを使ったデフォルトのオーナー設定
- ファイルやディレクトリごとのオーナー設定
- セクションによるルールの整理
- 承認が任意のセクション
- 複数の承認の必須化

このラボでは、ラボ環境に用意された次の 2 つのアカウントを使用します。

- `@root`：管理者アカウント
- `@user*`：自分のラボ用ユーザーアカウント（例：`@user1`）

> **注：** 以下のすべての例で、`@user*` を実際のラボ用ユーザー名（例：`@user1`）に置き換えてください。

## タスク A. 保護ブランチでコードオーナーの承認を有効にする {#task-a-enable-code-owner-approval-on-the-protected-branch}

`CODEOWNERS` ファイルによって承認を必須にするには、まず保護されている `main` ブランチでコードオーナーの承認を有効にする必要があります。

1. **Advanced Security Demo** プロジェクトを開きます。

1. 左サイドバーで **Settings > Repository** を選択します。

1. **Branch rules** を展開します。

1. `main` のブランチルールの横にある **View details** を選択します。

1. **Require approval from code owners** の切り替えをオンにします。

1. **Save changes** を選択します。

## タスク B. CODEOWNERS ファイルを作成する {#task-b-create-the-codeowners-file}

1. 左サイドバーで **Code > Repository** を選択します。

1. **+ > New file** を選択します。

1. **File name** フィールドに `CODEOWNERS` と入力します。ファイル名は大文字と小文字が区別されるため、すべて大文字で入力してください。

   > GitLab は、最初にルートディレクトリ、次に `docs/`、最後に `.gitlab/` の順で `CODEOWNERS` ファイルを探します。このラボではルートに配置します。

1. いったんファイルを空のまま **Commit changes** を選択し、`main` に直接コミットします。

## タスク C. ワイルドカードでデフォルトのオーナーを指定する {#task-c-default-ownership-with-a-wildcard}

`CODEOWNERS` ファイルでは、まず `*` ワイルドカードですべてに一致するルールを記述するのが一般的です。これにより、リポジトリ内のファイルのうち、より具体的なルールに一致しないすべてのファイルにオーナーが割り当てられます。

1. `CODEOWNERS` ファイルを選択し、**Edit > Edit single file** を選択します。

1. 次の内容を追加します。

```plaintext
# Assign @root as the default owner for all files in the repository
* @root
```

1. 変更を `main` に直接コミットします。

1. リポジトリ内の `reporting.js` ファイルを開きます。ファイルの表示画面の上部に、コードオーナーとして **@root** が表示されます。

## タスク D. ファイルやディレクトリごとにオーナーを指定する {#task-d-file-and-directory-specific-ownership}

より具体的なルールを使うと、ワイルドカードで設定したデフォルトのオーナーを上書きできます。個々のファイル、拡張子、ディレクトリ全体を対象にできます。

1. `CODEOWNERS` ファイルを選択し、**Edit > Edit single file** を選択します。

1. ファイルの内容を次のように置き換えます。

```plaintext
# Default owner for everything
* @root

# Assign your user account as owner of all JavaScript files
*.js @user*

# Assign @root as the owner of the CI/CD configuration
/.gitlab-ci.yml @root

# Assign your user account as owner of everything inside the .gitlab directory
/.gitlab/ @user*
```

   > **忘れずに：** `@user*` を実際のラボ用ユーザー名に置き換えてください。

1. 変更を `main` に直接コミットします。

1. `reporting.js` ファイルを開きます。`*.js` ルールは `*` ワイルドカードより具体的なので、今度は自分のユーザーアカウントがコードオーナーとして表示されます。

1. `.gitlab-ci.yml` ファイルを開きます。コードオーナーとして **@root** が表示されます。

   > **重要なポイント：** 複数のルールが同じファイルに一致する場合、ファイル内で後に定義されたルールが、先に定義されたルールより優先されます。

## タスク E. セクションを使ってルールを整理する {#task-e-organizing-rules-with-sections}

セクションを使うと、関連するオーナー設定のルールを名前付きの見出しの下にまとめられます。各セクションはマージリクエストで個別の承認要件として表示されるため、どのチームがどの変更を承認する必要があるかが明確になります。

1. `CODEOWNERS` ファイルを選択し、**Edit > Edit single file** を選択します。

1. ファイルの内容を次のように置き換えます。

```plaintext
# Default owner for all files not matched by a section rule
* @root

[Application Code]
*.js @user*
*.toml @user*

[CI/CD Configuration]
/.gitlab-ci.yml @root
/.gitlab/ @root
```

1. 変更を `main` に直接コミットします。

1. 新しいブランチで `reporting.js` に小さな変更を加え、新規マージリクエストを作成します。

   - `reporting.js` ファイルを選択し、**Edit > Edit single file** を選択します。
   - ファイルの先頭にコメント `// Updated for CODEOWNERS demo` を追加します。
   - **Target branch** フィールドに `codeowners-demo` などの新しいブランチ名を入力します。
   - **Commit changes** を選択します。
   - 確認を求められたら、**Create merge request** を選択します。

1. マージリクエストのページで **Approvals** セクションまでスクロールします。次の 2 つの承認要件が個別に表示されます。

   - **Application Code**：自分のユーザーアカウントからの承認が必要です。
   - **CI/CD Configuration**：CI/CD のファイルは変更していないため、この要件は適用されません。

1. マージせずにマージリクエストをクローズします。次のタスクではこのブランチを再利用します。

## タスク F. 承認が任意のセクション {#task-f-optional-sections}

承認が任意のセクションは、マージを妨げずにコードオーナーに通知します。セクションの先頭には `^` を付けます。変更は把握しておきたいものの、自分たちの承認をマージの必須条件にしたくないチームに役立ちます。

1. `CODEOWNERS` ファイルを選択し、**Edit > Edit single file** を選択します。

1. ファイルの内容を次のように置き換えます。

```plaintext
# Default owner for all files not matched by a section rule
* @root

[Application Code]
*.js @user*
*.toml @user*

[CI/CD Configuration]
/.gitlab-ci.yml @root
/.gitlab/ @root

# This section is optional - owners are notified but approval is not required
^[Security Review]
*.js @root
```

1. 変更を `main` に直接コミットします。

1. `codeowners-demo` ブランチでオープン中のマージリクエストに戻ります（または、`.js` ファイルに変更を加える新しいマージリクエストを作成します）。

1. マージリクエストの **Approvals** セクションに、次の要件が表示されます。

   - **Application Code**：自分のユーザーアカウントからの承認が必須です。
   - **Security Review**：承認は任意と表示され、通知先のオーナーには **@root** が表示されます。

   > 承認が任意のセクションはマージリクエストのウィジェットに表示されますが、マージを妨げません。

## タスク G. 複数の承認を必須にする {#task-g-requiring-multiple-approvals}

重要なファイルについては、複数のコードオーナーからの承認を必須にできます。セクション名の後に、必要な承認数を角括弧で囲んで記述します。

1. `CODEOWNERS` ファイルを選択し、**Edit > Edit single file** を選択します。

1. ファイルの内容を次のように置き換えます。

```plaintext
# Default owner for all files not matched by a section rule
* @root

# This section requires approval from 2 Code Owners before merging
[Application Code][2]
*.js @user*
*.toml @root

[CI/CD Configuration]
/.gitlab-ci.yml @root
/.gitlab/ @root

^[Security Review]
*.js @root
```

1. 変更を `main` に直接コミットします。

1. マージリクエストに戻ります。**Approvals** セクションを確認すると、**Application Code** セクションには**承認が 2 件必要**と表示されます。このセクションでは `@user*` と `@root` の両方が `.js` ファイルのオーナーとして記載されているため、マージリクエストをマージするには両方の承認が必要です。

   > **注：** ラボ環境では、`@root` アカウントと `@user*` アカウントを切り替え、それぞれのアカウントからマージリクエストを承認して、承認数の変化を確認できます。

## ラボガイドの完了 {#lab-guide-complete}

これでラボの演習は完了です。このコースの他の[ラボガイド](/handbook/customer-experience/professional-services-engineering/education-services/ilt-labs/gitlabadvsechandson)も参照できます。

## ご提案はありますか？ {#suggestions}

ラボを変更したい場合は、マージリクエストで変更内容を提出してください。
