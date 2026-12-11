---
title: "AutoFlow - 自動化のためのワークフロー"
status: ongoing
creation-date: "2024-02-16"
authors: [ "@ash2k", "@ntepluhina", "@timofurrer" ]
coach: "@grzesiek"
approvers: [ "@nagyv-gitlab", "@nmezzopera" ]
dris: [ "@nicolewilliams", "@sgonugunta1" ]
owning-stage: "~section::primitives"
participating-stages: []
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/autoflow/"
upstream_sha: "d1c0795b9f10d417ebf64a2e51eeda386a252623"
translated_at: "2026-12-11T13:03:53+00:00"
translator: claude
stale: false
lastmod: "2026-12-04T14:47:28-08:00"
---


{{< engineering/design-document-header >}}


GitLab AutoFlow を使用すると、DevSecOps ドメインオブジェクトと外部システム間の対話のワークフローをエンコードできます。

このデザインドキュメントは [AutoFlow design-doc プロジェクト](https://gitlab.com/gitlab-org/architecture/autoflow/design-doc) で公開されています。

## 現状 {#status}

AutoFlow は、ほかのサービスが基盤として利用する GitLab Platform のプリミティブで、実行状態を保持するワークフローエンジンです。ワークフローは直接起動することも、トリガーで起動することもできます。

この設計は 2024 年に提案されました。現在は実装が進んでおり、GitLab のチームは AutoFlow サービスを早期アクセスで利用できます。

## 関係者

<!-- vale gitlab.Spelling = NO -->

| 関係者            | 役割                       |
|-------------------|----------------------------|
| Sandeep Gonugunta | Sr. Director of Engineering, Primitives |
| Nicole Williams   | Engineering DRI, Workflow Engine |
| Mikhail Mazurskiy | Senior Staff Engineer         |
| Timo Furrer       | Staff Engineer        |

<!-- vale gitlab.Spelling = YES -->
