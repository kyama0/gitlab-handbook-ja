---
title: "Create:Change Record チーム"
description: "コードのコミットとマージ後の変更追跡の流れに注力し、変更の記録と、その利用者への見せ方を担当する Source Code チームです。"
upstream_path: /handbook/engineering/devops/create/source-code/change-record/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
lastmod: "2026-12-04T17:10:05Z"
translated_at: "2026-12-05T09:48:27+00:00"
translator: codex
stale: false
---

## 私たちの取り組み {#what-we-do}

Change Record は、コードのコミットとマージ後の変更追跡の流れに注力します。チームは、変更の記録と、その利用者への見せ方を担当します。

## 責任範囲 {#charter}

Change Record は、コードのコミットとマージ後に変更を記録し、利用者にその記録を提示する機能を担当します。担当範囲は、リポジトリの閲覧（ファイルツリー、blob 表示、raw 表示、ファイル検索、blame）、コミット画面、比較画面、履歴、タグ、フォーク、プロジェクトおよびファイルのテンプレートです。

現在、Change Record は Agentic Preview と `source_code_management` 機能カテゴリを共有しており、両チームに同じエラーバジェットと SLO が適用され、オンコールも共同で担当しています。両チームはそれらのサービスについて、最初のコミットから本番環境での稼働まで責任を負います。今後、このカテゴリとエラーバジェットは両チームに分割される予定です。分割時にこのページを更新します。

## チームメンバー {#team-members}

{{< team-by-manager-role role="Engineering Manager(.*)Create:Change Record" team="Create:Change Record" >}}

## 固定カウンターパート {#stable-counterparts}

{{< engineering/stable-counterparts manager-role="Engineering Manager(.*)Create:Change Record" role="(Product Manager|Product Designer)(.*)Create:Source Code(,|$)|Director of Engineering(.*), Plan$" >}}

Technical writer: Brendan Lynch（他の Source Code チームと兼任）。

## リンク {#links}

- [Create:Source Code チーム](/handbook/engineering/devops/create/source-code/)
- [Create:Agentic Preview](/handbook/engineering/devops/create/source-code/agentic-preview/)
- Slack: `#g_create_change-record`
