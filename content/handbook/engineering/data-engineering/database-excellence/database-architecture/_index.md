---
title: "Database Architecture チーム"
description: "Database Architecture チームは、データの増加を抑える保持・配置フレームワークと、コードベースに合わせて拡張できるデータベースレビュープロセスを通じて、GitLab のエンジニアリングチームがデータを使って持続可能な開発を行えるよう支援します。"
upstream_path: /handbook/engineering/data-engineering/database-excellence/database-architecture/
upstream_sha: "d1c0795b9f10d417ebf64a2e51eeda386a252623"
lastmod: "2026-12-10T15:56:33-05:00"
translated_at: "2026-12-11T22:15:33+09:00"
translator: claude
stale: false
---

Database Architecture チームは、[Database Frameworks チーム](/handbook/engineering/data-engineering/database-excellence/database-frameworks/)の分割によって誕生しました。

## ミッション {#mission}

データベースがプロダクトに先行して肥大化するのではなく、プロダクトとともに成長するように、GitLab のチームがデータを使って持続可能な開発を行えるよう支援します。私たちは、データの増加を抑える保持・配置フレームワークと、少数のレビュアー層の規模に依存せず、コードベースに合わせて拡張できるデータベースレビュープロセスによってこれを実現します。

## スコープ {#scope}

Database Architecture チームは以下に責任を持ちます:

* **データ配置フレームワーク** — PostgreSQL、Redis、OpenSearch、ClickHouse、オブジェクトストレージ、その他のアプリケーションデータストアにわたって、チームがニーズに合ったデータストアを選択するための意思決定フレームワークとガイダンスを提供します。[モジュール型サービス](/handbook/engineering/development/principles/#build-new-features-as-modular-services)のデータも対象です。
* **データ増加の制御** — 保持ポリシー、ライフサイクル管理、データベースサイズを長期的にサステナブルに保つための戦略など、チームがデータ増加を積極的に管理するためのフレームワークとツールを構築します。
* **データベースレビューの基準** — [リスクに基づくレビュー](/handbook/engineering/workflow/code-review/#risk-based-review)におけるデータベースレビューの基準とツールを管理します。データベーススキーマの変更とマイグレーションはリスクが高いため、独立した立場でレビューする 2 人目の人間のレビュアーが必要です。私たちはそのレビューの信頼性と速さを保ち、データベースのレビュアーとメンテナーを支援します。また、リスクの低いデータベース変更を専門家の対応を待たずにマージできるよう、自動チェックを構築します。Database Excellence の 3 チームすべてがレビューに参加します。

## チーム {#team}

チームは主にバックエンドエンジニアで構成され、インフラ・運用目標の達成を支援するリライアビリティエンジニアも在籍しています。役割にかかわらず、すべてのチームメンバーは、他の Database Excellence チームと並行して、データベースレビュー、オンコールローテーション、運用ニーズなど、ステージレベルの責務を共有します。

{{< group-by-slugs alexander-sosna amritasinha l.rosa mattkasa maximeorefice panoskanell praba.m7n vporalla >}}
