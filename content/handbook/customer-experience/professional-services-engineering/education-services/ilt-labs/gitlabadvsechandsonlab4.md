---
title: "GitLab Advanced Security ハンズオンラボ：セキュリティスキャンの実施を必須にする"
description: "このハンズオンガイドでは、スケジュールに従って実行するスキャン実行ポリシーの設定方法を説明します。"
upstream_path: /handbook/customer-experience/professional-services-engineering/education-services/ilt-labs/gitlabadvsechandsonlab4/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
lastmod: "2026-12-11T09:24:39-05:00"
translated_at: "2026-12-12T08:40:11+09:00"
translator: codex
stale: false
---

> 所要時間の目安：15 分

## はじめに {#preface}

このラボでは、**Advanced Security Demo** プロジェクトで週に 1 回、SAST、シークレット検出、依存関係スキャンを必ず実行するように、スキャン実行ポリシーを作成してスケジュールを設定します。スキャン実行ポリシーを使うと、セキュリティチームは各プロジェクトの CI/CD 設定とは独立して、複数のプロジェクトに対してセキュリティスキャンの実施を一元的に義務付けられます。

## タスク A. セキュリティポリシーエディターを開く {#task-a-navigate-to-the-security-policy-editor}

1. 以前のラボで作成した **Advanced Security Demo** プロジェクトを開きます。

1. 左側のサイドバーで **Secure > Policies** を選択します。

1. **New policy** を選択します。

1. **Select a policy type** ページで **Scan execution** を探し、**Select policy** を選択します。

## タスク B. ポリシーの詳細を設定する {#task-b-configure-the-policy-details}

1. **Name** フィールドに、`Weekly Security Scans` など、内容が分かるポリシー名を入力します。

1. **Description** フィールドに、`Runs SAST, Secret Detection, and Dependency Scanning once a week on the main branch` などの簡単な説明を入力します。

1. **Policy status** の切り替えが **Enabled** になっていることを確認します。

## タスク C. スケジュールのルールを定義する {#task-c-define-the-schedule-rule}

1. **Rules** セクションで **Add rule** を選択します。

1. ルールの種類のドロップダウンから **Schedule** を選択します。

1. **Branches** フィールドで **All default branches** を選択し、プロジェクトの `main` ブランチを対象にします。

1. **Cadence** フィールドで、週に 1 回実行するようスケジュールを設定します。都合のよい曜日と時刻を選択してください。たとえば毎週月曜日の 08:00 UTC に実行する場合は、次のように設定します。

   - **Frequency**：Weekly
   - **Day**：Monday
   - **Time**：08:00 UTC

   > **注：** スケジュールを設定したポリシーは内部で cron 構文を使います。毎週月曜日の午前 8 時に実行するスケジュールは `0 8 * * 1` に相当します。GitLab.com では UTC が基準です。

## タスク D. セキュリティスキャンのアクションを追加する {#task-d-add-the-security-scan-actions}

1. **Actions** セクションで **Add action** を選択し、最初のスキャンを追加します。

1. スキャンの種類のドロップダウンから **SAST** を選択します。

1. もう一度 **Add action** を選択し、2 番目のスキャンを追加します。

1. スキャンの種類のドロップダウンから **Secret Detection** を選択します。

1. もう一度 **Add action** を選択し、3 番目のスキャンを追加します。

1. スキャンの種類のドロップダウンから **Dependency Scanning** を選択します。

## タスク E. ポリシーを保存して内容を確認する {#task-e-save-and-review-the-policy}

1. ポリシーの設定を確認します。ここまでで、次の内容が表示されるはずです。

   - **Rule**：Schedule。すべてのデフォルトブランチで週に 1 回実行します。
   - **Actions**：SAST、Secret Detection、Dependency Scanning

1. **Configure with a merge request** を選択してポリシーを保存します。

   > GitLab はプロジェクトにリンクした**セキュリティポリシープロジェクト**を自動的に作成し、ポリシー設定ファイルを追加するためのマージリクエストを開きます。

1. 作成されたマージリクエストを確認します。ポリシーの YAML は次のような内容になります。

   ```yaml
   name: Weekly Security Scans
   description: Runs SAST, Secret Detection, and Dependency Scanning once a week on the main branch
   enabled: true
   rules:
     - type: schedule
       branches:
         - main
       cadence: '0 8 * * 1'
   actions:
     - scan: sast
     - scan: secret_detection
     - scan: dependency_scanning
   ```

1. **Merge** を選択してポリシーを適用します。

## タスク F. ポリシーが適用されたことを確認する {#task-f-verify-the-policy-is-applied}

1. **Advanced Security Demo** プロジェクトに戻ります。

1. 左側のサイドバーで **Secure > Policies** を選択します。

1. 一覧に **Weekly Security Scans** ポリシーが表示され、ステータスが **Enabled** になっていることを確認します。

   > このポリシーは、次に設定した曜日と時刻になったときにスケジュール済みのパイプラインを起動します。スケジュールを設定したポリシーは指定の時刻にのみ実行されるため、適用直後にパイプラインの実行が表示されることはありません。

## ラボガイド完了 {#lab-guide-complete}

これで、このラボの演習は完了です。このコースの他の[ラボガイド](/handbook/customer-experience/professional-services-engineering/education-services/ilt-labs/gitlabadvsechandson)も参照できます。

## 提案はありますか？ {#suggestions}

ラボの内容を変更したい場合は、マージリクエストで変更を提出してください。
