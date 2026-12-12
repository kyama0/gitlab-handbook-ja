---
title: "GitLab Advanced Security - ハンズオンラボ：認証"
description: "このハンズオンガイドでは、認証を設定してアプリケーションに対して DAST スキャンを実行する方法を説明します"
upstream_path: /handbook/customer-experience/professional-services-engineering/education-services/ilt-labs/gitlabadvsechandsonlab3/
upstream_sha: 268c06e14ae370d36a0ee4cc36d9feec84b6b906
lastmod: "2026-12-11T09:24:39-05:00"
translated_at: "2026-12-12T09:40:50+09:00"
translator: gemini
stale: false
---

> 推定所要時間：15 分

## はじめに {#preface}

このラボでは、稼働中の Web アプリケーションに対して DAST（動的アプリケーションセキュリティテスト）スキャンを設定します。対象アプリケーションとして OWASP Juice Shop を使用し、CI/CD サービスとして起動したうえで、マスクされた CI/CD 変数を使って認証付きスキャンを設定し、検出された脆弱性を確認します。

DAST は稼働中のライブアプリケーションを外部からスキャンし、攻撃者がアプリケーションを操作する様子をシミュレートします。認証を設定すると、ログイン後にのみアクセスできるページや機能も DAST でスキャンできるようになり、はるかに深いカバレッジが得られます。

> **警告：** 本番環境システムに対して認証付き DAST スキャンを決して実行しないでください。認証付きスキャンは、データの変更や削除を含め、ログイン中のユーザーが実行できるあらゆる操作を実行する可能性があります。

## タスク A. Advanced Security Demo プロジェクトを開く {#task-a-open-the-advanced-security-demo-project}

1. 以前のラボで作成した **Advanced Security Demo** プロジェクトを開きます。

1. 以前のラボで作成した `.gitlab-ci.yml` ファイルがリポジトリのルートにあることを確認します。

## タスク B. 認証情報をマスクされた CI/CD 変数として保存する {#task-b-store-authentication-credentials-as-masked-cicd-variables}

`.gitlab-ci.yml` ファイルで認証情報が露出するのを防ぐため、GitLab UI でユーザー名とパスワードをマスクされた CI/CD 変数として保存する必要があります。

1. 左サイドバーで **Settings > CI/CD** を選択します。

1. **Variables** セクションを展開します。

1. **Add variable** を選択し、1 つ目の変数を設定します。

   - **Key**：`DAST_AUTH_USERNAME`
   - **Value**：`admin@juice-sh.op`
   - **Type**：Variable
   - ジョブログに値が表示されないように **Mask variable** にチェックを入れます
   - すべてのブランチで実行されるように **Protect variable** のチェックを外します

1. **Add variable** を選択して保存します。

1. もう一度 **Add variable** を選択し、2 つ目の変数を設定します。

   - **Key**：`DAST_AUTH_PASSWORD`
   - **Value**：`admin123`
   - **Type**：Variable
   - **Mask variable** にチェックを入れます
   - **Protect variable** のチェックを外します

1. **Add variable** を選択して保存します。

## タスク C. DAST を実行するように CI/CD パイプラインを更新する {#task-c-update-the-cicd-pipeline-to-run-dast}

1. 左サイドバーで **Code > Repository** を選択します。

1. `.gitlab-ci.yml` ファイルを選択し、**Edit > Edit single file** を選択します。

1. ファイルの内容全体を次のように置き換えます。

```yaml
stages:
  - test
  - dast

include:
  - component: gitlab.com/components/sast/sast@~latest
  - template: Security/DAST.gitlab-ci.yml

dast:
  services:
    - name: bkimminich/juice-shop:v16.0.0
      alias: juiceshop
  variables:
    DAST_TARGET_URL: "http://juiceshop:3000"
    DAST_AUTH_URL: "http://juiceshop:3000/#/login"
    DAST_AUTH_USERNAME_FIELD: "css:[name=email]"
    DAST_AUTH_PASSWORD_FIELD: "css:[name=password]"
    DAST_AUTH_SUBMIT_FIELD: "css:button[type=submit]"
    DAST_AUTH_VERIFY_LOGIN_URL: "http://juiceshop:3000"
    DAST_SCOPE_EXCLUDE_URLS: "http://juiceshop:3000/#/logout"
```

   > **注：** `DAST_AUTH_USERNAME` 変数と `DAST_AUTH_PASSWORD` 変数は、意図的にここでは定義**していません**。これらは、タスク B で作成したマスクされた CI/CD 変数から自動的に読み取られます。

1. **Commit message** フィールドに `Add DAST scan with Juice Shop authentication` と入力します。

1. **Commit to the current main branch** が選択されていることを確認し、**Commit changes** を選択します。

## タスク D. パイプラインを監視する {#task-d-monitor-the-pipeline}

1. 左サイドバーで **Build > Pipelines** を選択します。

1. 最新のパイプラインを選択して開きます。

1. `test`（SAST を実行）と `dast` の 2 つのステージが表示されます。`dast` ジョブが表示されるまで待ち、それを選択してライブログ出力を表示します。

1. ジョブログで、次のように認証が成功したことを示す `AUTH` で始まる行を探します。

   ```yaml
   INF AUTH  login attempt succeeded
   ```

   `login attempt failed` と表示される場合は、マスクされた CI/CD 変数と `.gitlab-ci.yml` 内のフィールドセレクターを再確認してください。

1. `dast` ジョブが完了するまで待ちます。ブラウザーがアプリケーションをクロールするため、DAST スキャンには数分かかる場合があります。

## タスク E. DAST の検出結果を確認する {#task-e-review-the-dast-findings}

1. パイプラインが完了したら、左サイドバーで **Secure > Vulnerability report** を選択します。

1. **Tool** フィルターで **DAST** を選択し、DAST の検出結果のみを表示します。

1. 検出された脆弱性の一覧を確認します。スキャンが認証付きで実行されたため、公開ページに加えて、ログインユーザーが必要なページにわたる脆弱性も表示されるはずです。

1. 任意の脆弱性を選択して、次の詳細を確認します。

   - **Description**：その脆弱性が何であり、なぜリスクになるのか。
   - **Location**：脆弱性が見つかった URL。
   - **Solution**：推奨される修正手順。

## ラボガイドの完了 {#lab-guide-complete}

これでこのラボ演習は完了です。このコースの他の[ラボガイド](/handbook/customer-experience/professional-services-engineering/education-services/ilt-labs/gitlabadvsechandson)も確認できます。

## ご提案はありますか？ {#suggestions}

ラボに変更を加えたい場合は、マージリクエストで変更を提出してください。
