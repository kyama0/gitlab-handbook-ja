---
title: "Create:Agentic Preview チーム"
description: "コミットに至るまでのユーザージャーニーを担当する Source Code チームです。エージェントに関するメタデータを取得して処理し、その先に進む前に人が確認できるプレビューに変換します。"
upstream_path: /handbook/engineering/devops/create/source-code/agentic-preview/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
lastmod: "2026-12-04T17:10:01Z"
translated_at: "2026-12-05T09:48:27+00:00"
translator: codex
stale: false
---

## 私たちの取り組み {#what-we-do}

Agentic Preview は、コミットに至るまでのユーザージャーニーを担当します。チームは、エージェントに関するメタデータを取得して処理し、その先に進む前に人が確認できるプレビューに変換します。

## 責任範囲 {#charter}

Agentic Preview は、Workspaces、Web IDE、ウェブエディタなど、コミットに至るまでの操作を担当します。スニペット、Issue からのブランチ作成、プロジェクトの初期化など、プロジェクトの開始やコード作成のための機能も担当します。

現在、Agentic Preview は Change Record と `source_code_management` 機能カテゴリを共有しており、両チームに同じエラーバジェットと SLO が適用され、オンコールも共同で担当しています。両チームはそれらのサービスについて、最初のコミットから本番環境での稼働まで責任を負います。今後、このカテゴリとエラーバジェットは両チームに分割される予定です。分割時にこのページを更新します。

## チームメンバー {#team-members}

{{< team-by-manager-role role="Engineering Manager(.*)Create:Agentic Preview" team="Create:Agentic Preview" >}}

## 固定カウンターパート {#stable-counterparts}

{{< engineering/stable-counterparts manager-role="Engineering Manager(.*)Create:Agentic Preview" role="(Product Manager|Product Designer)(.*)Create:Source Code(,|$)|Director of Engineering(.*), Plan$" >}}

Technical writer: Brendan Lynch（他の Source Code チームと兼任）。

## リンク {#links}

- [Create:Source Code チーム](/handbook/engineering/devops/create/source-code/)
- [Create:Change Record](/handbook/engineering/devops/create/source-code/change-record/)
- Slack: `#g_create_agentic-preview`
