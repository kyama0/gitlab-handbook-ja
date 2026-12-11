---
title: データベース戦略
upstream_path: /handbook/engineering/data-engineering/database-excellence/database-frameworks/doc/strategy/
upstream_sha: "d1c0795b9f10d417ebf64a2e51eeda386a252623"
translated_at: "2026-12-11T22:15:33+09:00"
translator: claude
stale: false
lastmod: "2026-12-10T09:22:54+01:00"
---

## データベース戦略: 提案されるデータベース変更のガイダンス

GitLab は[単一のアプリケーション](/handbook/product/categories/gitlab-the-product/single-application/)として提供されています。GitLab の Rails モノリスは[単一のデータストア](/handbook/product/categories/gitlab-the-product/single-application/#single-data-store)にデータを保存します。[すべての新機能はモジュール型サービスとして構築し](/handbook/engineering/development/principles/#build-new-features-as-modular-services)、各サービスが自身のデータを所有します。詳しくは[データベースアーキテクチャのガイドライン](/handbook/engineering/architecture/guidelines/database/)を参照してください。このハンドブックのページは、モノリスのデータストアのアーキテクチャに対する変更や追加を検討する際の指針です。ツール、マイグレーション、デバッグ、ベストプラクティスに関する情報については、[データベースガイド](https://docs.gitlab.com/ee/development/#database-guides)を参照してください。このガイドは [GitLab Docs](https://docs.gitlab.com/) に掲載されています。

### 要件

データベースの変更は[リスクに基づくレビュー](/handbook/engineering/workflow/code-review/#risk-based-review)に従います。スキーマの変更とマイグレーションはリスクが高いため、[データベースレビュー](https://docs.gitlab.com/ee/development/database_review.html#database-review-guidelines)に加え、独立した立場でレビューする 2 人目の人間のレビュアーが必要です。データベースレビューはデプロイ直前まで待たず、開発の早い段階で始めてください。

### PostgreSQL

GitLab のウェブアプリはデータの永続化に [PostgreSQL](https://docs.gitlab.com/ee/development/architecture.html#postgresql) を使用しています。サポート対象のバージョンについては、[PostgreSQL の要件](https://docs.gitlab.com/ee/install/requirements.html#postgresql-requirements)を参照してください。

#### 別のデータストアを検討する場合

これまで、NoSQL など別の種類のデータストアを使う提案がありました。モノリスの永続データには引き続き PostgreSQL を使用します。[Database Architecture](/handbook/engineering/data-engineering/database-excellence/database-architecture/) チームは、モジュール型サービスも含め、PostgreSQL、Redis、OpenSearch、ClickHouse、オブジェクトストレージからデータストアを選ぶための[意思決定フレームワーク](https://docs.gitlab.com/development/database/datastore_guidance/)を提供しています。[データベースアーキテクチャのガイドライン](/handbook/engineering/architecture/guidelines/database/)も参照してください。

#### シングルデータストア {#single-data-store}

GitLab の Rails モノリスのデータはシングルデータストアに保存することを意図的に要求しています。この場合、単一のデータベースを意味します。「データベース」という用語はさまざまな意味で使われます。以下の用語の使い方を説明します。

- [database（データベース）](https://www.postgresql.org/docs/11/manage-ag-overview.html) - データベースは SQL オブジェクト（「データベースオブジェクト」）の名前付きコレクションです。一般的に、すべてのデータベースオブジェクト（テーブル、関数など）は 1 つのデータベースにのみ属します。
- [database cluster（データベースクラスター）](https://www.postgresql.org/docs/8.1/creating-cluster.html) - データベースクラスターは、稼働中のデータベースサーバーの単一インスタンスによって管理されるデータベースのコレクションです。
- [schema（スキーマ）](https://www.postgresql.org/docs/8.1/ddl-schemas.html) - データベースには 1 つ以上の名前付きスキーマが含まれ、スキーマにはテーブルが含まれます。スキーマにはデータ型、関数、演算子などの他の種類の名前付きオブジェクトも含まれます。同じオブジェクト名を異なるスキーマで衝突なく使用できます。たとえば、schema1 と myschema の両方に mytable という名前のテーブルが含まれていてもかまいません。データベースとは異なり、スキーマは厳密に分離されていません。ユーザーは接続しているデータベース内のどのスキーマのオブジェクトにも、権限があればアクセスできます。

##### なぜ単一のデータベースなのか？

- 私たちの会社戦略は[シングルアプリケーションの利点](/handbook/product/categories/gitlab-the-product/single-application/)を中心に構築されています。
  - Sid は[このビデオ](https://youtu.be/TGulb4sGJ9g?t=877)で、シングルデータベース戦略と 2 つのターボを持つフライホイールの重要性を説明しています。
- データベーススケーラビリティに関する現在の取り組みは、解決策としてデータベースシャーディングに焦点を当てています。

##### マイクロサービスの問題 {#the-trouble-with-microservices}

[新機能はすべてモジュール化されたサービスとして構築します](/handbook/engineering/development/principles/#build-new-features-as-modular-services)。これらのサービスは [Theseus](/handbook/engineering/architecture/design-documents/theseus_platform_vision/) 上で動作します。以下の注意点は、スケーラビリティやパフォーマンスの問題を解決するために、既存の機能を GitLab アプリケーションから切り出す場合に当てはまります。その作業は [Rails モノリスの分割](/handbook/engineering/architecture/design-documents/modular_monolith/)の手順に従います。まず既存のコードをアプリケーション内でモジュール化し、データに裏付けられた理由がある場合に、独立したサービスとして切り出します。

多くの場合、個別のサービスやマイクロサービスへの移行は、GitLab アプリケーション内のスケーリングやパフォーマンスの問題の解決策として見なされます。しかし、マイクロサービスベースのソリューションへの移行は、より複雑なアーキテクチャを生み出しながら問題を先送りにするだけかもしれません。以下の記事と引用は、マイクロサービスの苦闘の実際の例を議論しています。

- [To Microservices and Back Again - Why Segment Went Back to a Monolith](https://www.infoq.com/news/2020/04/microservices-back-again/)

>"マイクロサービスが誤って実装されたり、システムの根本的な欠陥に対処せずに応急処置として使用された場合、複雑さに溺れて新しい製品開発ができなくなります。"

- [Bad Reasons For Microservices](https://www.youtube.com/watch?v=V9tQXugskR8)

>緩やかなマイクロサービスの束を維持することは、モノリスを維持するよりも簡単ではありません。分散モノリスを生んだ組織上の問題にすでに対処していれば、分散モノリスからマイクロサービスに移行する理由はあるかもしれません。マイクロサービスへのシフトは、改善する前にものごとを悪化させる可能性があります。状況が既に悪い場合、それは生活をより困難にします。

### 別のデータベースを提案するプロセス

別のデータベースを提案するプロセスは、ハンドブックの[必要な承認](/handbook/engineering/development/required-approvals/)セクションに移動しました。
