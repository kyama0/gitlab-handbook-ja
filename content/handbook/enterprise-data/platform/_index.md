---
title: "Data チームのプラットフォーム"
description: "GitLab の Data チームのプラットフォーム"
upstream_path: /handbook/enterprise-data/platform/
upstream_sha: "ddc319726d9e3f1cfd7f88faf4798bf31af6bf10"
translated_at: "2026-10-20T11:00:54+00:00"
translator: codex
stale: false
lastmod: "2026-10-16T19:52:00+02:00"
---

## データプラットフォームのビジョン {#our-data-platform-vision}

GitLab のデータプラットフォームの指針として、次の目標を掲げています。

### 貢献しやすい {#makes-it-easier-to-contribute}

GitLab のデータプラットフォームには簡単に貢献でき、操作も直感的です

* ドキュメントには、ユーザーと貢献者に必要な情報がすべて揃っています
* すべてのデータ変換は dbt で実装されます
* CI/CD は自動化されており、貢献者もレビュアーも直感的に、滞りなく作業を進められます
* データの状態は、ソースと変換内容から決まります
* データパイプラインはべき等です

### 信頼性が高い {#is-reliable}

データプラットフォームとそこで提供するデータは、常に安定して利用でき、精度も一定です

* 破壊的変更はすべて、Dev 環境と Staging 環境のいずれか、または両方でテストできます
* データを提供するまでの各段階に自動テストを組み込みます
* プラットフォームの全コンポーネントをコードで定義し、バージョン管理できます。また、そうすることが望ましいと考えています

### 安全に利用できる {#is-secure}

データプラットフォームは人々を危険にさらしません

* データにアクセスできるのは、アクセスを承認されたことが文書に記録されている人だけです
* GitLab の Data チームは、認可と認証にあたり[最小権限の原則](https://internal.gitlab.com/handbook/security/access-management-standard/#principle-of-least-privilege)を守ります

### メンテナンスしやすい {#is-maintainable}

* データプラットフォームの各コンポーネントは、[保守しやすくする](https://en.wikipedia.org/wiki/Maintainability)ための優れた開発手法を取り入れて作成します。保守性の推移を追う目的は、システムの「コードのエントロピー」が増大したり、整合性が損なわれたりする傾向を抑え、改善につなげることです

### 幅広いコミュニティの役に立つ {#benefits-a-larger-community}

GitLab のデータプラットフォームは、GitLab の枠を超えて広くコミュニティの役に立ち、幅広いエンジニアのコミュニティに支えられています。

* プラットフォームの関連コードをオープンソースとして公開します
* プラットフォームの改善内容をコミュニティのプロジェクトに還元します
* 独自の要件に合わせた個別開発よりも、汎用性の高い仕様や標準を優先します

## 目的 {#purpose}

データプラットフォームは、データ分析に使います。このドキュメントでは、データプラットフォームを構成する各要素の概要を説明します。

## スコープ {#scope}

ここではデータプラットフォームの考え方を紹介します。詳しくは、[データパイプライン](/handbook/enterprise-data/platform/pipelines/)や[インフラストラクチャ](/handbook/enterprise-data/platform/infrastructure/)などの資料を参照してください。

## 役割と責任 {#roles--responsibilities}

| 役割 | 責任 |
| ---- | -------------- |
| GitLab のチームメンバー | データプラットフォームの基盤となる標準を把握する |
| Data Platform チームのメンバー | この標準に従ってデータの活用方法を実装し、運用する |
| Data Management チーム | この標準の重要な変更と例外を承認する |

## 標準 {#standards}

## <i class="fas fa-map-marked-alt fa-fw -text-purple"></i>クイックリンク {#quick-links}

* [Data Enablement](/handbook/enterprise-data/platform/data-enablement/)
* [データインフラストラクチャ](/handbook/enterprise-data/platform/infrastructure/)
* [データパイプライン](/handbook/enterprise-data/platform/pipelines/)
* [データ CI ジョブ](/handbook/enterprise-data/platform/ci-jobs/)
* [dbt ガイド](/handbook/enterprise-data/platform/dbt-guide/)
* [Enterprise Data Warehouse](/handbook/enterprise-data/platform/edw/)
* [Data Pump](/handbook/enterprise-data/platform/#data-pump)
* [インシデント管理](/handbook/enterprise-data/data-governance/incident-management/)
* [Jupyter ガイド](/handbook/enterprise-data/platform/jupyter-guide/)
* [Permifrost](/handbook/enterprise-data/platform/permifrost/)
* [Python ガイド](/handbook/enterprise-data/platform/python-guide/)
* [Python／ツールのパッケージ管理と一覧](/handbook/enterprise-data/platform/python-tool-package-management/)
* [Snowflake](/handbook/enterprise-data/platform/snowflake/)
* [Snowplow](/handbook/enterprise-data/platform/snowplow/)
* [SQL スタイルガイド](/handbook/enterprise-data/platform/sql-style-guide/)
* [R/RStudio](/handbook/enterprise-data/platform/rstudio/)
* [Tableau](/handbook/enterprise-data/platform/tableau/)

## <i class="fas fa-cubes fa-fw -text-orange"></i>データスタック {#our-data-stack}

![エンタープライズデータプラットフォーム](/images/enterprise-data/platform/enterprise_data_platform.png)

私たちは GitLab を使って分析業務を進め、管理しています。
どの作業も、まず Issue を作成するところから始まります。
変更はマージリクエストで行います。これには、パイプラインやデータの抽出、ロード、変換に関する変更のほか、分析処理の一部に対する変更も含まれます。

| 工程           |              ツール             |
| :-------------- | :---------------------------: |
| 抽出      | Stitch、Fivetran、Tableau Prep、カスタムコード |
| ロード         | Stitch、Fivetran、Tableau Prep、カスタムコード |
| オーケストレーション   | Airflow、Tableau Prep |
| データウェアハウス  | Snowflake Enterprise Edition |
| 変換 | dbt と Python スクリプト |
| データの視覚化 | Tableau |
| 高度な分析 | jupyter |

## <i class="fas fa-exchange-alt fa-fw -text-purple"></i>抽出とロード {#extract-and-load}

現在、一部のデータソースには [Stitch](https://www.stitchdata.com)と [Fivetran](https://www.fivetran.com/)を使っています。これらの市販の ELT ツールを使えば、対象のデータソースから Snowflake データウェアハウスにデータを転送する仕組みを自分たちで構築し、保守したり、実行を制御したりする必要がありません。

Stitch と Fivetran はそれぞれ自らデータパイプラインを起動するため、実行スケジュールの管理に Airflow は使いません。

データの抽出には、次の方法も使っています。

1. [Python](/handbook/enterprise-data/platform/python-guide/)で構築し、[Airflow](/handbook/enterprise-data/platform/infrastructure/)で実行を制御するカスタムパイプライン
1. Tableau Prep で構築し、Tableau Cloud で実行を制御するフロー
1. Snowflake [データ共有](https://docs.snowflake.com/en/user-guide/data-sharing-intro)

ソースの所有者については、[Tech Stack Applications](/handbook/business-technology/tech-stack-applications/)を参照してください。

### データソース {#data-sources}

次の表に、外部からデータウェアハウスにロードする RAW データのソースをすべて示します。開発のバックログと優先順位は [New Data Source/Pipeline Project Management](https://docs.google.com/spreadsheets/d/14uqsAIqRnyyL9Ta39QYwheXnf0k86yTTIKhrkY_1el8/edit#gid=0) シートで管理しています。シートには、最新の状況を確認し、進捗を管理するための GitLab Issue へのリンクがあります。新しいデータソースの追加依頼に Data チームがどう対応するかは、ハンドブックの[新しいデータソース](/handbook/enterprise-data/how-we-work/new-data-source/)のページで説明しています。

**次の表の「パイプライン」列にリンクがある場合は、そのリンクから該当するデータパイプラインの詳細ページを開けます。**

**凡例**

* パイプライン: データを複製するために使用する技術。
* RF（複製頻度）: 新規および更新されたデータをロードする頻度。
* Raw スキーマ: データが保存されている `RAW` データベースのスキーマ。
* Prep スキーマ: [ソースモデル](/handbook/enterprise-data/platform/dbt-guide/#source-models)がマテリアライズされる `PREP` データベースのスキーマ。
* 利用者: データの主要なユーザー。
* SLO（サービスレベル目標）には、データの発生から利用可能になるまでの時間を使います。
  * 具体的には、上流システムにデータが登録されてから、Snowflake の `PROD` レイヤーで利用可能になるまでの時間です。dbt での変換にかかる時間も含みます。
`x` は未定義または実行されないことを示します

{{% all-data-warehouse-sources %}}
<!-- Add or edit data sources in https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/data/data_warehouse_sources.yml -->

#### ソースの連絡先 {#source-contacts}

外部でエラーが発生した場合の連絡先は、[データソース別の連絡先一覧](https://docs.google.com/spreadsheets/d/1VKvqyn7wy6HqpWS9T3MdPnE6qbfH2kGPQDFg2qPcp6U/edit)を参照してください。

#### Tier の定義 {#tier-definition}

| 項目 | Tier 1 | Tier 2  | Tier 3 |
|:-|:-|:-|:-|
| **説明**  | - 事業に不可欠な、最も重要な Trusted Data ソリューション。<br><br> - 日常業務を続けるには、各コンポーネントが利用でき、データが更新されている必要があります | - 知見を得るうえで重要かつ有用なデータソリューション。<br><br> - 日常業務を支えるため、各コンポーネントが利用でき、データが更新されていることが望まれます | - 随時、定期的、または 1 回限りの分析に重要なデータソリューション。<br><br> - コンポーネントが利用できない場合や、データが更新されない場合があります。 |
|**基準**|- 24 時間利用できないと事業への影響額が 10 万ドル *以上* になるデータ、プロセス、関連サービス <br><br>-  影響を受ける業務ユーザーが 15 人を超える | - 24 時間利用できない場合の事業への影響額が 10 万ドル *未満* のデータ、プロセス、関連サービス <br><br> - 影響を受ける業務ユーザーが 5 〜 15 人 | - 5 営業日を超えて利用できなくても、事業にすぐには影響が出ることが *ない* データ、プロセス、関連サービス <br><br> - 影響を受ける業務ユーザーが 5 人未満 |
|**停止による影響**|重大|軽微|無視できる |
| **モニタリングとオブザーバビリティ** | Monte Carlo でデータの鮮度と量に異常がないか監視します。すべてのアラートを調査し、必要に応じて上流のシステムやデータの責任者にエスカレーションします。 | Monte Carlo でデータの鮮度を監視し、パイプラインの稼働が途切れていないか確認します。アラートが出たら、技術的な障害を調査します。 | Monte Carlo でデータの鮮度を監視し、パイプラインの稼働が途切れていないか確認します。アラートが出たら、技術的な障害を調査します。  |

**監視と根本原因の調査にあたっての注意点:** トリアージ担当者は、データの種類や量、過去の傾向を踏まえ、調査や上流のシステム・データの責任者へのエスカレーションが必要かどうかを判断してください。チームメンバーもデータの背景を考慮してください。次の例はあくまで判断の目安で、ほかのケースも考えられます。たとえば、毎日 100 万件のレコードを受信していたデータソースで、パイプラインが稼働しているのに突然データが届かなくなった場合は、調査が必要です。上流で問題が起きた兆候であり、データパイプライン自体に原因があるとは限りません。一方、通常 1 日に 10 件届くレコードが、特定の日（たとえば 1 月 1 日）に 2 件に減ったとしても、過去の傾向から予想できる範囲であれば、調査は不要かもしれません。

### Data チームによるデータソースへのアクセス {#data-team-access-to-data-sources}

新しいデータソースをデータウェアハウスに統合するには、Data チームの一部のメンバーに、UI と API の両方からデータソースにアクセスできる管理者権限が必要です。
API の管理者権限は、分析に必要なデータをすべて取得するために使います。UI の管理者権限は、分析結果を画面の表示内容と照合するために使います。

機密データを含むデータソースへのアクセスは、必要なレポートを作成するデータエンジニアとデータアナリストに限定できます。ただし、少なくとも各 1 人にはアクセス権が必要です。
場合によっては、データエンジニア 2 人のみにアクセスを許可することもあります。
また、データの自動抽出用にアカウントを追加で申請する見込みです。

機密データへのアクセスは、以下に示すセキュリティの仕組みで制限します。

### データソース概要 {#data-source-overviews}

* [Customer Success Dashboards](https://drive.google.com/open?id=1FsgvELNmQ0ADEC1hFEKhWNA1OnH-INOJ)
* [Netsuite](https://www.youtube.com/watch?v=u2329sQrWDY)
  * [Netsuite and Campaign Data](https://drive.google.com/open?id=1KUMa8zICI9_jQDqdyN7mGSWSLdw97h5-)
* [Version (pings)](https://drive.google.com/file/d/1S8lNyMdC3oXfCdWhY69Lx-tUVdL9SPFe/view)
  * 2019 年 10 月まで、Data チームは **version** データソース全体を「pings」と呼んでいました。しかし、usage ping は version データソースの一部にすぎません。そこで現在は、version.gitlab.com の *データソース* を「version」または「version app」と呼び、そこに含まれる[利用状況データに関する機能](https://docs.gitlab.com/ee/administration/settings/usage_statistics.html)を「usage data」「usage pings」「pings」と呼んでいます。データ抽出時に `Service ping` のデータを取り込む方法については、[Service ping](https://internal.gitlab.com/handbook/enterprise-data/platform/pipelines/#service-ping)のページまたは Service ping の [Readme.md](https://gitlab.com/gitlab-data/analytics/-/blob/master/extract/saas_usage_ping/README.md)を参照してください
* [Salesforce](https://youtu.be/KwG3ylzWWWo)
* [Zendesk](https://drive.google.com/open?id=1oExE1ZM5IkXcq1hJIPouxlXSiafhRRua)

### Snowplow インフラストラクチャ {#snowplow-infrastructure}

セットアップに関する詳細については、[Snowplow インフラストラクチャのページ](/handbook/enterprise-data/platform/snowplow)を参照してください。

## <i class="fas fa-robot fa-fw -text-blue"></i>AI {#ai}

私たちはデータプロダクトの開発に AI を活用し、プロダクト自体にも AI を組み込んでいます。

### データプロダクト開発での AI の活用 {#using-ai-to-develop-data-products}

データ開発のプロセスを改善するため、Model Context Protocol（MCP）を使って GitLab Duo Agentic Platform（詳細は[社内ハンドブック](https://internal.gitlab.com/handbook/enterprise-data/platform/ai_to_data/gitlab_duo_snowflake_mcp/)を参照）、Tableau のデータソース、Claude を Snowflake データウェアハウスに接続しています。この連携によって AI を活用し、開発を迅速に進め、データプロダクトの品質を高められます。

### AI プロダクトの構築 {#building-ai-products}

AI プロダクトの開発は、大きく 2 つの分野に分かれます。

#### 1. Snowflake Cortex AI {#1-snowflake-cortex-ai}

データプラットフォームでは、[Snowflake Cortex AI](https://www.snowflake.com/en/product/features/cortex/)を使って、データウェアハウスに組み込まれた AI 機能を直接利用しています。詳しい実装方法やベストプラクティスは、[社内ハンドブックの AI to Data のページ](https://internal.gitlab.com/handbook/enterprise-data/platform/ai_to_data/)を参照してください。

#### 2. フェデレーション AI ツール {#2-federated-ai-tools}

次のようなフェデレーション AI ツールを実装しています。

1. **[Weaviate](https://weaviate.io/)**: データを高次元のベクトルとして保存、照会できるベクトルデータベースです。セマンティック検索や AI を使ったデータ取得ができます
2. **外部 AI との連携**: 外部の大規模言語モデル（LLM）をベクトルデータベース基盤に接続し、各データプロダクトで高度な AI 機能を使えるようにします

## <i class="fas fa-clock fa-fw -text-orange"></i>オーケストレーション {#orchestration}

私たちは、オーケストレーションのために Kubernetes 上の Airflow を使用しています。具体的なセットアップ／実装は [こちら](https://gitlab.com/gitlab-data/data-image)で確認できます。詳細については、[データインフラストラクチャ](/handbook/enterprise-data/platform/infrastructure/)ページも参照してください。

## <i class="fas fa-database fa-fw -text-purple"></i>データウェアハウス {#data-warehouse}

現在、データウェアハウスには [Snowflake](https://docs.snowflake.net/manuals/index.html)を使っています。Enterprise Data Warehouse（EDW）は、GitLab の企業データや業績分析、主要業績評価指標などの全社データについて、信頼できる唯一の情報源です。全チームが共通のプラットフォームと枠組みでレポートやダッシュボードを作成し、分析を行えるようにすることで、EDW は GitLab のデータに基づく取り組みを支えています。アプリケーション同士を直接連携させる場合を除き、現在も今後も、すべてのデータプロジェクトを EDW を基盤として進めます。EDW には GitLab のさまざまなシステムからデータが集まります。このデータをもとに、データ品質に関するベストプラクティスの策定と普及、品質の測定、問題の是正も進めます。こうした取り組みは、あらゆる意思決定にできる限り質の高いデータを使うために役立ちます。

### Snowplow の列の更新 {#snowplow-updating-columns}

#### Snowplow の位置情報列の NULL 化 {#snowplow-nullify-geo-columns}

**Issue**: [**Snowflake ドキュメント**](https://docs.snowflake.com/en/user-guide/data-load-snowpipe-ts#unable-to-reload-modified-data-modified-data-loaded-unintentionally)

Snowplow に位置情報を取り込まないように、次の列の値を NULL に設定しました。

* `geo_zipcode`
* `geo_latitude`
* `geo_longitude`
* `user_ipaddress`

Snowplow では `2023-02-01` から、ファイル構造はそのままで、これらの列の値だけを `NULL` に設定しています。Data チームは過去のファイルも更新し、該当する列の値を `NULL` に設定しました。Snowflake でもこれらの列の値を `NULL` に設定しました。対象は `RAW`、`PREP`、`PROD` の各レイヤーです。

[**Snowflake ドキュメント**](https://docs.snowflake.com/en/user-guide/data-load-snowpipe-ts#unable-to-reload-modified-data-modified-data-loaded-unintentionally)に従い、`S3` バケット内の更新済みファイルが重複してロードされないようにフォルダ構造を変更しました。変更前の構造は次のとおりです。

```bash
- gitlab-com-snowplow-events/
    output/ <---- all files are located here
        2019/01/01
        ...
        (present day)
```

変更後の構造は次のとおりです。

```bash
- gitlab-com-snowplow-events/
    output_nullified_columns/ <---- all files are nullified and updated
        2019/01/01
        ...
        2023/01/31
    output/ <---- new files will land here and will be loaded by Snowpipe
        2023/02/01
        ...
        (present day)
```

#### Snowplow の `page_url_path` 列の NULL 化 {#snowplow-nullify-page_url_path-columns}

**Issue**: [s3: Snowflake と s3 バケットで page_url_path を仮名化する](https://gitlab.com/gitlab-data/analytics/-/issues/22351)

Snowplow に取り込むデータのコンプライアンス要件を満たすため、次の列を仮名化しました。

* `page_url_path`

`Snowplow` データのうち、`2022-10-26` から `2024-12-01` までのデータが対象です。ファイルの構造は変えず、列の値だけを仮名化しました。
Data チームは過去のファイルを更新して `page_url_path` 列を仮名化し、Snowflake でも`page_url_path` 列を仮名化しました。
これは Snowflake の `RAW`、`PREP`、`PROD` レイヤーに適用されます。

[s3: Snowflake と s3 バケットで page_url_path を仮名化する](https://gitlab.com/gitlab-data/analytics/-/issues/22351)に従い、`S3` バケット内の更新済みファイルが重複してロードされないようにフォルダ構造を変更しました。変更前の構造は次のとおりです。

```bash
- gitlab-com-snowplow-events/
    output_nullified_columns/ <---- all files are nullified and updated (in the previous iteration)
        2022/10/26
        ...
        2023/
            02/
    output/
        2023/
            02/
            03/
```

変更後の構造は次のとおりです。

```bash
- gitlab-com-snowplow-events/
    output_nullified_columns/
        2019/01/01
        ...
        2022/10/25
    output_mask_page_url_path/ <---- all files are pseudonimized
        2022/10/26
        ...
        2023/12/01
    output/ <---- new files will land here and will be loaded by Snowpipe
        2023/12/02
        ...
        (present day)
```

> **注:** `S3` バケットに新たにロードするファイルは、すべて従来と同じ `gitlab-com-snowplow-events/output` フォルダに入ります。

### Snowflake サポートポータルへのアクセス {#snowflake-support-portal-access}

**前提条件:**

* チームメンバーは Snowflake でメールアドレスの確認を済ませておく必要があります
* メールアドレスは Snowsight の Settings → My Profile で確認できます

**アクセスオプション:**

サポートポータルのアクセス権限には次の 3 段階があります。

* `MANAGE ORGANIZATION SUPPORT CASES` - 組織全体のすべてのサポートケースを表示および管理
* `MANAGE ACCOUNT SUPPORT CASES` - アカウントのすべてのサポートケースを表示および管理
* `MANAGE USER SUPPORT CASES` - ユーザー自身がオープンしたケースを表示および管理

**アクセスポリシー:**

個人からの申請には、必ず最初に MANAGE USER SUPPORT CASES を使ってください。さらに高い権限（MANAGE ACCOUNT または MANAGE ORGANIZATION SUPPORT CASES）を申請するには、個人レベルの権限では不十分な理由を業務上の必要性に基づいて説明する必要があります。

**アクセスの付与:**

`ACCOUNTADMIN` のみが、MANAGE ACCOUNT SUPPORT CASES または MANAGE USER SUPPORT CASES 権限を付与できます。
`ORGADMIN` のみが、MANAGE ORGANIZATION SUPPORT CASES 権限を付与できます。

付与する権限に応じて次の GRANT 文を実行します。

-- MANAGE USER SUPPORT CASES

```SQL
USE ROLE ACCOUNTADMIN;
GRANT MANAGE USER SUPPORT CASES ON ACCOUNT TO ROLE <role_name>;
```

-- MANAGE ACCOUNT SUPPORT CASES

```SQL
USE ROLE ACCOUNTADMIN;
GRANT MANAGE ACCOUNT SUPPORT CASES ON ACCOUNT TO ROLE <role_name>;
```

-- MANAGE ORGANIZATION SUPPORT CASES

```SQL
USE ORGADMIN;
GRANT MANAGE ORGANIZATION SUPPORT CASES ON ACCOUNT TO ROLE <role_name>;
```

<role_name> :- 個人のロール名を指定します。なお、Okta 経由で Snowflake を利用するユーザーにはユーザーロールがありません。

**初回アクセス:**
初めてサポートにアクセスするときは、Snowsight で「Enable Support」を選択する必要があります。

Snowflake サポートポータルには次の手順でアクセスしてください。

* [Snowsight](https://docs.snowflake.com/en/user-guide/ui-snowsight)の画面左下でアカウントを開き、Support を選択します

![アカウント](/images/data/support_sf_1.png)

* パネルに未解決のケースが表示されます

![未解決のケース](/images/data/support_sf_2.png)

* 新しいケースを作成するには、画面右上の `+ Support Case` ボタンを押します
* 問題の詳細を入力すると、Snowflake チームが対応します

![サポートケース](/images/data/support_sf_3.png)

* ケースが更新されるたびにメールで通知が届きます

### ウェアハウスへのアクセス {#warehouse-access}

Snowflake へのアクセスは [Lumos Access Request](/handbook/security/corporate/systems/lumos/ar/)で申請してください。次の 3 つから選べます。

1. Analyst
1. Analyst SAFE
1. Customer User（リクエストに要件を含めてください）

マネージャーが承認すると、申請は Data チームに送られます。Analyst と Analyst SAFE の場合は、Okta SCIM が Snowflake アカウントを作成し、適切なラッパーロールを割り当てます。Customer User の場合は、Data チームが Snowflake-permissions [リポジトリ](https://gitlab.com/gitlab-data/snowflake-permissions)を使って手動でアクセス権を付与します。

SAFE へのアクセスに必要な承認は、[SAFE ガイド](/handbook/enterprise-data/platform/safe-data/#snowflake)を参照してください。

> **注:** Lumos と Okta SCIM の連携を導入する前に Snowflake アカウントを作成した場合や、Analyst と Analyst SAFE の範囲を超える権限が必要な場合は、後述の[追加のアクセス権](#additional-access)の手順に従ってください。アクセスの仕組みについては、[Snowflake ガイド](/handbook/enterprise-data/platform/snowflake/#current-access-model)で詳しく説明しています。

すべてのユーザーが標準で `dev_xs` ウェアハウスを利用できます。ウェアハウスはユーザーロール単位で用意するため、割り当てを細かく調整できます。GitLab の各チームメンバーに適切なサイズのウェアハウスを割り当てることで、リソースの配分とコスト管理を最適化できます。より大きなウェアハウスが必要な場合は、通常のアクセスリクエストの手順で申請できます。

Snowflake では、SQL を書いて利用可能なデータを分析できます。そこで作成したものや分析結果はすべて[アドホック分析](/handbook/enterprise-data/how-we-work/data-development/#data-development-at-gitlab)として扱います。ワークシートやダッシュボードなどの作成物はバージョン管理の対象外で、Central Data Team によるサポートや管理の対象にもなりません。たとえば、チームメンバーが GitLab を退職すると、そのメンバーが作成したワークシートやダッシュボードにはアクセスできなくなります。分析内容を残すには、Tableau でワークブックを作成する、GitLab プロジェクトにコードスニペットを保存する、Data チームの [dbt プロジェクト](https://gitlab.com/gitlab-data/analytics/-/tree/master/transform/snowflake-dbt)にコードをコミットするといった方法があります。

## 追加のアクセス権 {#additional-access}

Lumos と Okta を使った SCIM の導入前に Snowflake にユーザーを作成した場合や、標準の `snowflake_analyst` と `snowflake_analyst_safe` の範囲を超える権限が必要な場合は、[Access Request](https://gitlab.com/gitlab-com/team-member-epics/access-requests)に必要なアクセスレベルを明記して申請してください。dbt プロジェクトへの貢献に必要な開発用データベースを作成する場合も対象です。

### 追加のアクセス権の付与 {#provisioning-additional-access}

標準の `snowflake_analyst` または `snowflake_analyst_safe` に加えて `analyst_core` などのロールが必要な場合は、permifrost を使って付与するため、[`roles.yml`](https://gitlab.com/gitlab-data/snowflake-permissions/-/blob/main/roles.yml)を更新する必要があります。permifrost の使い方については、[Snowflake の権限管理の仕組み](/handbook/enterprise-data/platform/#snowflake-permissions-paradigm)を参照してください。

<details><summary>手順</summary>

**ステップ 1: 現在のアクセス権を確認する**

[`roles.yml`](https://gitlab.com/gitlab-data/snowflake-permissions/-/blob/main/roles.yml)でユーザー名を検索し、permifrost でユーザーの設定が済んでいるか確認します。
`roles.yml` にユーザー名がなければ、Snowflake でロールを作成する必要があるでしょう。ユーザーの作成も必要な場合があります。

Snowflake で次のクエリを実行して確認できます。ユーザーやユーザーロールが存在すると、それぞれに対応する行が返されます。

```sql
SET username = 'username';
SELECT
 'user' AS record,
 name, created_on,deleted_on,
 disabled, owner
FROM SNOWFLAKE.ACCOUNT_USAGE.users
 WHERE LOWER(name) IN ($username)
UNION
SELECT
  'role' AS record,
  name, created_on, deleted_on,
  null AS disabled, owner
FROM SNOWFLAKE.ACCOUNT_USAGE.ROLES
WHERE LOWER(name) IN ($username);
```

**ステップ 2: ユーザーの現在の状態に応じて対応する**

* ***状態:* ユーザーが `roles.yml` にすでに存在する:**
  * [`roles.yml`](https://gitlab.com/gitlab-data/snowflake-permissions/-/blob/main/roles.yml)に、[Snowflake の権限管理の仕組み](/handbook/enterprise-data/platform/#snowflake-permissions-paradigm)に従って必要なロールや権限を追加します
* ***状態:* ユーザーが Snowflake に存在するが、`roles.yml` のために [ユーザーロール](/handbook/enterprise-data/platform/#user-roles)を作成する必要がある:**
  * [snowflake-infrastructure/infra/roles.tf](https://gitlab.com/gitlab-data/snowflake-infrastructure/-/blob/main/infra/roles.tf)にユーザーロールを追加します
  * [`roles.yml`](https://gitlab.com/gitlab-data/snowflake-permissions/-/blob/main/roles.yml)に、[Snowflake の権限管理の仕組み](/handbook/enterprise-data/platform/#snowflake-permissions-paradigm)に従って必要なロールや権限を追加します
* ***状態:* ユーザーが Snowflake に存在しない:**
  * Snowflake にユーザーを作成します
    * CI ジョブ `👥 users_snowflake_provisioning_snowflake` を使います
  * [`roles.yml`](https://gitlab.com/gitlab-data/snowflake-permissions/-/blob/main/roles.yml)に、[Snowflake の権限管理の仕組み](/handbook/enterprise-data/platform/#snowflake-permissions-paradigm)に従って必要なロールや権限を追加します

</details>

### アクセス権を追加する際の注意点 {#additional-access-reminders}

* ユーザーへの権限付与では、[このブログ記事](https://www.getdbt.com/blog/how-we-configure-snowflake)で紹介されている考え方を参考にしています。
* 既存アカウントと同じ権限を申請しても、制限付き SAFE データへのアクセス権は**付与されません**。現在、この権限は `restricted_safe` ロールを通じて付与しています。
* Snowflake は[アクセスレビュー手順](/handbook/security/security-assurance/security-compliance/access-reviews/)の対象です。マネージャーには、チームメンバーの Snowflake のアクセス権を四半期ごとに確認するよう依頼が届きます。AR の承認やチームメンバーのアクセス権の確認にあたっては、Snowflake で利用できるロールとその構造を理解しておくことが求められます。
  * アクセスレビューで報告されるのは、ユーザーに直接割り当てた第 1 階層の Snowflake ロールだけです。たとえば、チームメンバーに `analyst_marketing` ロールを割り当てた場合、報告されるのは `analyst_marketing` だけで、`analyst_marketing` が継承するロールは含まれません。
    * ロールは職務別ロールとオブジェクトロールに分けられます（後述の権限管理の仕組みを参照）。
      * Snowflake の職務別ロールとオブジェクトロールの一覧を参照してください。
      * オブジェクトロールはシステムに直接対応します。このロールを持つチームメンバーは、該当する上流システムから抽出した **すべての** データにアクセスできます。
      * 各ロールの権限について詳しくは、[`roles.yml` ファイル](https://gitlab.com/gitlab-data/snowflake-permissions/-/blob/main/roles.yml)を確認してください。
      * AR の処理中やアクセスレビュー中に、特定のロールで何ができるかわからない場合は、Data Platform チームのメンバーに問い合わせてください。

### 従来のプロビジョニング手順 {#historical-provisioning-steps}

何らかの理由で Okta と Lumos を使わずにユーザーを設定する必要がある場合は、従来、次の手順を使ってきました。

<details>
<summary>Snowflake のユーザーとロールの手動管理</summary>

* GitLab Data Team プロジェクトに、元のアクセスリクエストへのリンクと `Provisioning` ラベルが付いた Issue があることを確認します
* Snowflake にログインし、`securityadmin` ロールに切り替えます
  * すべてのロールの所有者を `securityadmin` にしておくことをお勧めします
* [`user_provision.sql`](https://gitlab.com/gitlab-data/snowflake-permissions/-/blob/main/snowflake_provisioning_automation/provision_users/sql_templates/provision_user.sql?ref_type=heads)スクリプトをコピーし、初期ブロックで email、firstname、lastname 値を置き換えます
* Snowflake 用の permifrost 設定ファイル [roles.yml](https://gitlab.com/gitlab-data/analytics/-/blob/master/permissions/snowflake/roles.yml)に記録します（毎日 UTC 00:00 に自動で読み込まれます）
  * 作成したユーザーとユーザーロールを追加します
  * ユーザーロールを新しいユーザーに割り当てます
  * 必要に応じて追加のロールをユーザーに割り当てます
* Okta でユーザーにアプリケーションが割り当てられていることを確認します
* ユーザーが `okta-snowflake-users` [Google グループ](https://groups.google.com/my-groups)に割り当てられていることを確認します

</details>

最後に、Okta で管理していないユーザー、または標準の範囲を超える権限を持つ既存ユーザーのアクセス権を解除する手順を示します。

* Snowflake のアクセス権を解除する際は、オフボーディングの Issue またはアクセスリクエストの Issue を使うことをお勧めします。
* GitLab Data Team プロジェクトに、元の申請へのリンクと `Deprovisioning` ラベルが付いた Issue があることを確認します。
* Snowflake にログインし、`securityadmin` ロールに切り替えます
  * すべてのロールの所有者を `securityadmin` にしておくことをお勧めします。
* [`user_deprovision.sql`](https://gitlab.com/gitlab-data/snowflake-permissions/-/blob/main/snowflake_provisioning_automation/provision_users/sql_templates/deprovision_user.sql?ref_type=heads) スクリプトをコピーし、USER_NAME を置き換えます。ユーザーがいつアクセス権を失ったか記録に残すため、Snowflake からユーザーを削除せず、disabled = TRUE に設定します。
* ユーザーを `okta-snowflake-users` [Google グループ](https://groups.google.com/my-groups)から削除します
* Snowflake 用の permifrost 設定ファイル [roles.yml](https://gitlab.com/gitlab-data/analytics/-/blob/master/permissions/snowflake/roles.yml)からユーザーのレコードを削除します（毎日 UTC 00:00 に自動で読み込まれます）

詳細は[ペアリングセッションの録画](https://youtu.be/-vpH0aSeO9c)をご覧ください（視聴には GitLab Unfiltered アカウントを使う必要があります）。

### システムアカウント {#system-accounts}

システムアカウントの作成と管理はすべて [Snowflake Terraform プロジェクト](https://gitlab.com/gitlab-data/snowflake-infrastructure/)のコードで行います。ただし、トークンキーは別途保存し、設定します。

サービスユーザー（人の操作を介さずに Snowflake とやり取りするサービスやアプリケーション）の作成と管理はすべて [Snowflake Terraform プロジェクト](https://gitlab.com/gitlab-data/snowflake-infrastructure/)のコードで行います。ただし、トークンキーは別途保存し、設定します。

1. Terraform のコードでサービスユーザーを作成します
2. Terraform のコードでサービスユーザーのロールを作成します（標準ではユーザーと同名です）
3. Terraform のコードでネットワークセキュリティポリシーを作成し、対応する IP アドレスを設定します
4. トークンキーは別途作成、保存、設定します。次のハンドブックを参照してください。

* キーペア認証 -> *手順書ができたらリンクを追加します*
* 個人アクセストークン（PAT） -> *手順書ができたらリンクを追加します*

### Snowflake の権限管理の仕組み {#snowflake-permissions-paradigm}

Snowflake の権限管理には [Permifrost](https://gitlab.com/gitlab-data/permifrost/)を使っています。
Snowflake インスタンスの設定は [roles.yml](https://gitlab.com/gitlab-data/analytics/blob/master/permissions/snowflake/roles.yml)に保存しています。
[Permifrost に関するハンドブックページ](/handbook/enterprise-data/platform/permifrost/)も利用可能です。

ロール管理の基本方針は次のとおりです。

* 各ユーザーには関連付けられたユーザーロールがあります
* 職務別ロールは共通の権限をまとめたものです（`analyst_finance`、`data_manager`、`product_manager`）
* データの論理グループには独自のオブジェクトロールがあります
* オブジェクトロールは、主に職務別ロールに割り当てられます
* より高い権限のロール（`accountadmin`、`securityadmin`、`useradmin`、`sysadmin`）はユーザーに直接割り当てられます
* サービスアカウントには同名のロールがあります
* 用途や必要性に応じて、サービスアカウントのロールまたはサービスアカウント自体にロールを追加できます
* 個別の権限はテーブルやビュー単位で付与できます
* ウェアハウスの使用権限は、必要に応じてどのロールにも付与できますが、職務別ロールに付与することをお勧めします

#### ユーザーロール {#user-roles}

ユーザーごとに専用のユーザーロールを用意します。ロール名はユーザー名と同じにすることをお勧めします。
Snowflake でのオブジェクトレベルの権限（データベース、スキーマ、テーブル）は、ロールにのみ付与できます。
ロールはユーザーまたは他のロールに付与できます。
ユーザーが 1 つのロールだけでデータベースを操作できるように、できる限りすべての権限をユーザーロール経由で付与します。
例外は `accountadmin`、`securityadmin`、`useradmin`、`sysadmin` などの特権ロールです。
これらのロールには強い権限があるため、使う際は明示的に選択することをお勧めします。

#### 職務別ロール {#functional-roles}

職務別ロールには、通常、職種ごとに必要な権限とロールをまとめて付与します。
主な例外はアナリストロールです。
アナリストロールには、組織内の担当分野に応じていくつかの種類があります。
これらには、`analyst_core`、`analyst_finance`、`analyst_people` などが含まれます。
アナリストには担当分野に応じたロールを割り当て、必要なスキーマへのアクセス権を明示的に付与します。

職務別ロールはいつでも作成できます。
職種も必要な権限もよく似た人が複数いる場合に、特に有用です。

##### 職務別ロールの割り当て {#functional-role-assignment}

次の表に、各職務別ロールの権限の概要を示します。一覧にないロールを調べる場合や、権限の詳細を確認する場合は、こちらの [YAML ファイル](https://gitlab.com/gitlab-data/snowflake-permissions/-/blob/main/roles.yml)を参照してください。

| 職務別ロール | 説明 | SAFE データへのアクセス |
| --- | --- | --- |
| `data_team_analyst` | すべての `PROD` データ、機密マーケティングデータ、データプラットフォームのメタデータ、一部のソースへのアクセス。 | はい |
| `analyst_core` | データプラットフォームのすべての `PROD` データとメタデータへのアクセス | いいえ |
| `analyst_engineering` | すべての `PROD` データ、データプラットフォームのメタデータ、エンジニアリング関連のデータソースへのアクセス。 | はい |
| `analyst_growth` | すべての `PROD` データ、データプラットフォームのメタデータ、さまざまなデータソースへのアクセス。 | はい |
| `analyst_finance` |  すべての `PROD` データ、データプラットフォームのメタデータ、財務関連のデータソースへのアクセス。 | はい |
| `analyst_marketing` |  すべての `PROD` データ、データプラットフォームのメタデータ、マーケティング関連のデータソースへのアクセス。 | はい |
| `analyst_people` |  すべての `PROD` データ、データプラットフォームのメタデータ、機密性の高い人事データを含むさまざまな関連データソースへのアクセス。 | はい |
| `analyst_sales` |  すべての `PROD` データ、データプラットフォームのメタデータ、さまざまな関連データソースへのアクセス | はい |
| `analyst_support` |  `PROD` データ、データプラットフォームのメタデータ、機密 Zendesk データを含む `raw` / `prep` Zendesk データへのアクセス | いいえ |
| `analytics_engineer_core` |  `analyst_core` と `data_team_analyst` の両ロールを組み合わせ、さらに一部の権限を追加したもの | はい |
| `data_manager` | Snowflake データへの拡張アクセス  | はい |
| `engineer` | Snowflake でデータ操作タスクを実行するための Snowflake データへの拡張アクセス | はい |
| `snowflake_analyst` | Snowflake の `PROD` データ、EDM スキーマ、ワークスペースへのアクセス | いいえ |
| `snowflake_analyst_safe` | Snowflake の `PROD` データ、EDM スキーマ、ワークスペースへのアクセス（SAFE データを含む） | はい |
| `sensitive_pii_data_viewer` |  人物および連絡先データマスタリーモデル内のすべての機密フィールドへのアクセス。 | いいえ |

#### オブジェクトロール {#object-roles}

オブジェクトロールは、ひとまとまりのデータへのアクセスを管理するために使います。
通常、特定のソースから取得したすべてのデータが対象です。
一例として `zuora` オブジェクトロールがあります。
このロールがあれば、Stitch から取り込んだ Zuora の生データと、`prep.zuora` スキーマのソースモデルにアクセスできます。
ユーザーが Zuora のデータを必要とする場合は、その人のユーザーロールに `zuora` ロールを付与するのが最も簡単です。
オブジェクトロールの付与が適切でない場合は、テーブル単位で個別に権限を付与できます。

#### マスキングロール {#masking-roles}

マスキングロールは、マスクされたデータをユーザーがどのように利用できるかを制御します。マスキングは列単位で適用し、どの列をマスクするかはソースシステムの責任者が決めます。dbt でデータオブジェクトを作成する際は、dbt のコードベースにある `schema.yml` ファイルで対象の列にマスキングを設定します。マスク前のデータが必要なユーザーには、マスキングロールを使って職務別ロールまたはオブジェクトロール単位で閲覧権限を付与できます。たとえば、`locality` 列に `people_data_masking` マスキングロールを適用している場合、職務別ロール `analyst_people` を `people_data_masking` のメンバーにすると、アナリストがマスク前の人事データを閲覧できます。

マスキングポリシーはマスキングロールに基づいて作成します。各列に適用できるポリシーは 1 つだけです。

#### 例 {#examples}

これは、Data Analyst, Core のロール階層の例です:

```mermaid
graph LR
    A([User: datwood]) -->|Member of| B[User Role: datwood]
    B -->|Member of| C[Functional Role: analyst_core]
    C -->|Member of| D[Object Role: workday]
    C -->|Member of| H[Object Role: dbt_analytics]
    C -->|Member of| E[Object Role: netsuite]
    C -->|Member of| F[Object Role: zuora]
    G{{Privileges: analytics_sensitive}} -->|Granted to| C
```

これは、Data Engineer と Account Administrator のロール階層の例です:

```mermaid
graph LR
    A([User: tmurphy]) -->|Member of| B[User Role: tmurphy]
    B -->|Member of| C[Functional Role: engineer]
    C -->|Member of| F[Functional Role: loader]
    C -->|Member of| H[Functional Role: transformer]
    G{{ Privileges: Read/Write Raw}} -->|Granted to| C
    A -->|Member of| D[Privileged Role: sysadmin]
    A -->|Member of| E[Privileged Role: securityadmin]
```

これは、Security Operations Engineer のロール階層の例です:

```mermaid
graph LR
    A([User: ssichak]) -->|Member of| B[User Role: ssichak]
    A -->|Member of| C[Privileged Role: securityadmin]
```

## Snowflake CI ジョブ {#snowflake-ci-jobs}

FY25-Q1 には、上記の `Managing Roles for Snowflake` の手順の半自動化を進めています。[OKR エピック](https://gitlab.com/groups/gitlab-data/-/epics/1128)を参照してください。

主な理由は、Engineering の各チームからのアクセス申請が増えると見込まれ、複数のメンバーを一度に登録する仕組みが必要になったことです。さらに、この変更によって **GitLab のすべてのチームメンバー** が、Data Platform チームの最小限の支援で自分の Snowflake ユーザーを作成できるようになります。登録作業が効率化され、チームメンバーが Snowflake を使えるようになるまでの時間も短縮されます。

Snowflake へのアクセスが必要な GitLab のチームメンバーには、この[手順書](https://gitlab.com/gitlab-data/runbooks/-/blob/main/snowflake_provisioning_automation/snowflake_provisioning_automation.md)に従って MR を作成することをお勧めします。

手順の概要は次のとおりです。

1. Access Request を作成し、必要な承認を得ます
1. MR を作成します
1. CI パイプラインを実行します
1. Data Platform チームのコードオーナーによるレビューを受けます。

ここからは、自動化した処理を詳しく説明します。

自動化した主な処理は次の 2 つです。

1. Snowflake プラットフォームでのユーザーの作成／削除
1. Permifrost が Snowflake のロールやユーザーの権限を更新する際に使う `roles.yml` の更新

どちらの処理も CI ジョブから実行できるようにします。データエンジニアには MR のレビューと承認だけを依頼し、あとはユーザー自身で対応できるようにするためです。

どちらの CI ジョブでも、[`snowflake_users.yml`](https://gitlab.com/gitlab-data/snowflake-permissions/-/blob/main/snowflake_users.yml)でユーザーを追加または削除します。このファイルは [snowflake-permissions](https://gitlab.com/gitlab-data/snowflake-permissions) プロジェクトにあります。

### 1) Snowflake プラットフォームでユーザー／ロールを自動作成 {#1-automate-creating-usersroles-in-snowflake-platform}

Permifrost を実行する前に、まず Snowflake でユーザーとロールを作成する必要があります。

`👥 users_snowflake_provisioning_snowflake` CI ジョブは、`snowflake_users.yml` の変更に基づいて Snowflake にユーザーとロールを作成します。

ジョブ入力と使用方法については、[CI ジョブのページ](/handbook/enterprise-data/platform/ci-jobs/#-users_snowflake_provisioning_snowflake)を参照してください。

### 2) roles.yml の自動化 {#2-automating-rolesyml}

ユーザー／ロールが Snowflake で作成されたら、希望する権限を反映するように `roles.yml` を更新する必要があります。

`📚 roles_yaml_snowflake_provisioning` CI ジョブは、`snowflake_users.yml` の変更に基づいて `roles.yml` を自動的に更新し、変更内容を元の MR にコミットします。

ジョブ入力と使用方法については、[CI ジョブのページ](/handbook/enterprise-data/platform/ci-jobs/#-roles_yaml_snowflake_provisioning)を参照してください。

#### roles.yml の自動化: プロジェクトアクセストークン {#automating-rolesyml-project-access-token}

`📚 roles_yaml_snowflake_provisioning` CI ジョブは、プロジェクトアクセストークンを使って `roles.yml` の変更内容を元の MR にコミットします。このトークンは 1Password に保存し、CI 環境変数に設定しています。

PAT は `snowflake_provisioning_automation` という名前で、 analyticsapi@gitlab.com アカウントを使用して、['GitLab Data Team' プロジェクト](https://gitlab.com/gitlab-data/analytics)で作成されました。

#### snowflake_users.yml - ファイル末尾の問題 {#snowflake_usersyml---end-of-file-issue}

`snowflake_users.yml` にユーザーを追加する際は、GitLab Single File Editor での[予期しない動作](https://gitlab.com/gitlab-data/analytics/-/issues/20730#note_1919902289)を避けるため、`#### do not insert users below this line ####` とマークされた行より下にユーザーを挿入しないでください。

### ローカルテスト {#local-testing}

Data Platform チームのメンバーは、どちらのスクリプトもローカルで実行してテスト時間を短縮できます。ローカルでの開発手順は、[snowflake-permissions リポジトリ](https://gitlab.com/gitlab-data/snowflake-permissions)を参照してください。

### Snowflake ユーザーのデプロビジョニング {#snowflake-deprovisioning-users}

[この Issue](https://gitlab.com/gitlab-data/analytics/-/issues/20347)で実装した `snowflake_cleanup` DAG が、週に 1 回、非アクティブな Snowflake ユーザーの登録を解除します。

有効な Snowflake ユーザーとロールはすべて `roles.yml` に定義しています。このため、roles.yml に記載のない Snowflake ユーザーは非アクティブと見なし、削除します。

この処理では、[deprovision_user.sql](https://gitlab.com/gitlab-data/analytics/-/blob/master/orchestration/snowflake_provisioning_automation/provision_users/sql_templates/deprovision_user.sql?ref_type=heads) スクリプトを実行して、対象のユーザーを削除します。

この処理は慎重に扱う必要があり、即時に実行する必要性も低いため、CI ジョブからは実行できないようにしています。代わりに、Airflow の「cleanup」タスクを週に 1 回実行します。

#### Snowflake ユーザー／サービスアカウント {#snowflake-userservice-account}

Snowflake のユーザー登録と登録解除には、どちらにも `permifrost_bot_user` を使います。理由は 2 つあります。

1. ユーザーの登録と登録解除に必要な権限は既存の Permifrost ジョブの実行に必要な権限と同じで、`permifrost_bot_user` はすでにその権限を持っています。
1. `permifrost_bot_user` はすでに Airflow と GitLab CI の両方で Permifrost ジョブを実行しています。そのため、ユーザー登録（CI で実行）と登録解除（Airflow で実行）の両方にこのアカウントを使えば、NSP に IP アドレスを重複して登録せずに済みます。

#### ユーザーロールに外部テーブルの使用権限を付与する {#provisioning-permissions-to-external-tables-to-user-roles}

現在、permifrost では Snowflake のユーザーロールに外部テーブルの USAGE 権限を付与できません。外部テーブルへのアクセス権が必要な場合は、`securityadmin` ロールで Snowflake の[ドキュメント](https://docs.snowflake.com/en/sql-reference/sql/grant-privilege)にある GRANT コマンドを実行し、手動で付与する必要があります。対象のユーザーロールには、外部テーブルがあるスキーマとデータベースへのアクセス権が必要です。権限がない場合は、先に [roles.yml](https://gitlab.com/gitlab-data/analytics/-/blob/master/permissions/snowflake/roles.yml)に追加してください。

#### ログインと正しいロールの使用 {#logging-in-and-using-the-correct-role}

AR で Snowflake の権限を申請してアクセス権が付与されても、変更が反映されるのは UTC 03:00 です。Snowflake で権限を設定するスクリプトを毎日実行しているためです。ログインには Okta を利用できます。Okta 経由でログインしたら、アカウントに割り当てられた適切なロールを選択する必要があります。標準のロール名はアカウント名と同じで、メールアドレスから `@gitlab.com` を除いた文字列です。

Snowflake で適切なロールを選択しないと、次のオブジェクトしか表示されません。

![オブジェクト一覧](/images/enterprise-data/platform/object_list_snowsight.png)

ロールは GUI から選択できます。
Snowsight のホーム画面では、画面左上で操作します。

![ロールの選択](/images/enterprise-data/platform/select_role1.png)

1. 名前の近くの矢印をクリック
2. Switch Role を選択
3. ロールを選択

Snowsight のワークシートでは、画面右上で操作します。

![ロールの選択](/images/enterprise-data/platform/select_role2.png)

1. `public` をクリック
2. ロールを選択

次のコマンドを実行すると、選択したロールをデフォルトに設定できます。

`ALTER USER <YOUR_USER_NAME> SET DEFAULT_ROLE = '<YOUR_ROLE>'`

### コンピュートリソース {#compute-resources}

Snowflake では、コンピュートリソースを「ウェアハウス」と呼びます。
クレジットを効率よく使うため、ウェアハウスの数はできるだけ少なくしています。開発作業（ローカルでの dbt ジョブの実行、MR パイプラインの実行、Snowflake でのクエリ実行）には `dev_x` ウェアハウスを使います。ウェアハウス名の末尾はサイズを表します（たとえば `dev_xs` は最小サイズです）。

| ウェアハウス            | 目的                                                                                         | クエリの制限時間（分） |
| -------------------- | ----------------------------------------------------------------------------------------------- | ------------------- |
| `admin`              | 権限管理ボットやその他の管理作業                                                | 10                  |
| `data_classification` | Snowflake でのデータの分類とラベル付け                 | 60                  |
| `dev_xs/m/l/xl`      | 開発作業。Snowflake の UI や CI パイプラインで使用 | 180               |
| `gainsight_xs`       | Gainsight の Data Pump                                                            | 30                  |
| `gitlab_postgres`    | GitLab 社内の Postgres データベースからデータを抽出するジョブ                   | 10                  |
| `grafana`            | Grafana 専用                                                          | 60                  |
| `loading`            | 抽出とロードのジョブ                                                            | 120                 |
| `reporting`          | BI ツールでのクエリ                                                          | 30*                 |
| `transforming_xs`    | 本番の dbt ジョブ                                                               | 180                 |
| `transforming_s`     | 本番の dbt ジョブ                                                               | 180                 |
| `transforming_l`     | 本番の dbt ジョブ                                                               | 240                 |
| `transforming_xl`    | 本番の dbt ジョブ                                                               | 180                 |
| `transforming_2xl`   | Snowplow モデルのリフレッシュ用                                                                  | 120                 |
| `transforming_4xl`   | Airflow の DAG `dbt_full_refresh`                                                | 180                 |
| `usage_ping`         | service_ping と service_ping_backfill のロード                               | 120                 |

クエリが制限時間に達する場合は、クエリを最適化できないか確認してください。開発環境で実行に時間がかかるクエリは本番環境でも遅く、日々の業務に影響します。**必ず** 用途に合ったサイズのウェアハウスを使ってください。ウェアハウスを選んで使う際の基本ルールは次のとおりです。

* ウェアハウスのサイズは T シャツと同じ区分で表します。サイズが大きいほど GitLab が負担する費用も高くなります
* すでに稼働中のウェアハウスの利用を検討してください
  * 一時停止中のウェアハウスを再開すると、起動費用がかかります
  * どのウェアハウスも一定時間が経つと一時停止しますが、クエリ結果が返ってから一時停止するまでの待機中も Snowflake のクレジットを消費します
  * 通常、複数のクエリを同時に実行しても追加の費用はかかりません。

* Snowflake のクエリタイムアウトは、`REPORTING` ウェアハウスに対して 30 分に設定されています。

Permifrost の制約上、MONITOR 権限だけを付与することはできないため、チームメンバーには USE 権限も付与されます。`transforming_*` ウェアハウスの権限は、Query Profile の閲覧と監視に限って付与するものです。これらのウェアハウスでクエリを実行してはいけません。

### データストレージ {#data-storage}

私たちは、`raw`、`prep`、`prod` の 3 つの主要なデータベースを使用しています。
Snowflake にデータをロードする際は、まず `raw` データベースに格納します。ほかのデータベースには、分析用に整えたデータや、その準備中のデータを格納します。

{{% alert  color="warning" %}}
`prep` と `prod` のすべてのテーブルとビューは dbt で作成、更新します。Data Platform チームは[四半期ごとに](/handbook/enterprise-data/data-governance/data-management/#quarterly-data-health-and-security-audit)、dbt モデルに関連付けられていないテーブルとビューを確認し、削除します。
{{% /alert %}}

ただし、次のスキーマは確認の対象外です。

* `SNOWPLOW_%`
* `DOTCOM_USAGE_EVENTS_%`
* `INFORMATION_SCHEMA`
* `BONEYARD`
* `TDF`
* `CONTAINER_REGISTRY`
* `FULL_TABLE_CLONES`
* `QUALTRICS_MAILING_LIST`
* `NETSUITE2_FIVETRAN`

`snowflake` データベースには GitLab インスタンス全体の情報が入っています。
これにはすべてのテーブル、ビュー、クエリ、ユーザーなどが含まれます。

`covid19` は Snowflake Data Exchange で管理する共有データベースです。

`testing_db` は Permifrost のテスト用データベースです。

`bi_tool_eval` は BI ツールのテスト用データベースです。ユーザーは独自のテストデータを手動で作成できます。

Permifrost の設定ファイル [`roles.yml`](https://gitlab.com/gitlab-data/analytics/-/blob/master/permissions/snowflake/roles.yml)に定義されていないデータベースは、週に 1 回すべて削除されます。

| データベース | Tableau で使用するのに適しているか |
|:-:|:-:|
| raw | いいえ |
| prep | いいえ |
| prod | はい |

Tableau では、業務用にデータを変換し、モデル化した `prod` データベースだけを使うことをお勧めします。`raw` や `prep` を使うと、誤ったデータが表示されたり、クエリやダッシュボードが動作しなくなったりするおそれがあります。今は問題がなくても、将来こうした問題が起こる可能性があります。データ変換の結果を確認し、テストするのは `prod` データベースだけです。このため、raw や `prep` に直接接続したダッシュボードでは、動作に支障が出たり、誤ったデータが表示されたりする可能性があります。

#### Raw {#raw}

このデータには dbt モデルがないため、正確で役に立つデータにするには内容の確認や変換が必要な場合があります。確認、文書化、変換はすべて下流の `PREP` と `PROD` で dbt を使って行います。Tableau でこのデータベースを使うことは避けてください。

* Raw には機密データが含まれている可能性があるため、権限を慎重に管理する必要があります
* RAW にはまだ業務に使える状態にないデータが含まれます。
* データはソースに基づいて異なるスキーマに保存されます
* ユーザーアクセスはスキーマとテーブルによって制御できます

##### Snowflake Data Share {#snowflake-data-share}

Snowflake のデータ共有機能を使うと、データベース、テーブル、セキュアビューなど、さまざまなオブジェクトを別の Snowflake アカウントと共有できます。共有にはインバウンドとアウトバウンドの 2 種類があります。GitLab では、Zuora Revenue などの外部データソースにアクセスするためにインバウンド共有を使っています。データ提供者が特定のデータベースオブジェクトを GitLab の Snowflake アカウントと直接共有する方式です。
GitLab のデータを外部に提供する場合は、アウトバウンド共有を使います。相手のアカウントで Snowflake オブジェクトのアウトバウンド共有を作成し、Web インターフェイスまたは SQL を使って、共有するオブジェクト（テーブル、ビュー、データベースなど）へのアクセス権を外部アカウントに付与します。

Snowflake のデータ共有は、複数のアカウントに分散した `raw` レイヤーの延長と考えられます。共有元からデータをコピーせず、`raw` レイヤーと同じように dbt で直接接続します。余分な処理が不要になり、パイプラインの効率が上がります。

#### Prep {#prep}

ウェアハウスで最初にデータを検証、変換するレイヤーです。データはまだ一般業務に使える状態ではありません。Tableau でこのデータベースを使うことは避けてください。

* [ソースモデル](/handbook/enterprise-data/platform/dbt-guide/#source-models)は、データソースに対応する論理スキーマで構築されます（つまり、`sfdc`、`zuora`）
* PREPARATION - これは dbt モデルが構築されるデフォルトのスキーマです
* SENSITIVE

#### Prod {#prod}

Tableau から、このデータベースとその中のすべてのスキーマ、テーブルにクエリを実行できます。データは業務用に変換、モデル化されています。

`public` と `boneyard` を除き、すべてのスキーマは dbt によって制御されます。
詳細については、[dbt ガイド](/handbook/enterprise-data/platform/dbt-guide)を参照してください。

#### Analytics プロジェクトのフォルダ構造 {#folder-structure-in-analytics-project}

次の表は、analytics プロジェクトの [`models/`](https://gitlab.com/gitlab-data/analytics/-/tree/master/transform/snowflake-dbt/models) ディレクトリ内の各フォルダと、そこに保存したモデルをデータウェアハウス内で実体化する場所との対応を示します。

正式な設定は [`dbt_project.yml` 設定ファイル](https://gitlab.com/gitlab-data/analytics/-/blob/master/transform/snowflake-dbt/dbt_project.yml)で確認してください。

| snowflake-dbt/models/内のフォルダ | db.schema | 詳細 | Tableau でクエリ可能 |
|-|-|-|:-:|
| common/ | prod.common | ファクトとディメンションのトップレベルフォルダ。ここにはモデルを置かないでください。 | はい |
| common/bridge | prod.common | 異なるソースから来るデータ間の多対多のマッピングを作成するためのサブフォルダ。 | はい |
| common/dimensions_local | prod.common | 各分析エリアのディメンションを含むディレクトリを持つサブフォルダ。 | はい |
| common/dimensions_shared | prod.common | すべての分析エリアに関連するディメンションを持つサブフォルダ。 | はい |
| common/facts_financial | prod.common | 財務分析エリアのファクトを持つサブフォルダ。 | はい |
| common/facts_product_and_engineering | prod.common | 製品とエンジニアリングの分析エリアのファクトを持つサブフォルダ。 | はい |
| common/facts_sales_and_marketing | prod.common | 営業とマーケティングの分析エリアのファクトを持つサブフォルダ。 | はい |
| common/sensitive/ | prep.sensitive | 機密データを含むファクト／ディメンション。 | いいえ |
| common_mapping/ | prod.common_mapping | 異なるソースから来るデータ間の一対一のマッピングを作成するために使用されます。 | はい |
| common_mart/ | prod.common_mart | すべての分析エリアに関連する結合済みのディメンションとファクト。 | はい |
| common_mart_finance/ | prod.common_mart | 財務に関連する結合済みのディメンションとファクト。  | はい |
| common_mart_marketing/ | prod.common_mart | マーケティングに関連する結合済みのディメンションとファクト。 | はい |
| common_mart_product/ | prod.common_mart | 製品に関連する結合済みのディメンションとファクト。 | はい |
| common_mart_sales/ | prod.common_mart | 営業に関連する結合済みのディメンションとファクト。 | はい |
| common_prep/ | prod.common_prep | マッピング、ブリッジ、ディメンション、ファクトの準備テーブル。 | はい |
| marts/ | さまざま | マートレベルのデータとサードパーティソースにデータを送信する Data Pump を含みます。 | はい |
| legacy/ | prod.legacy | 非ディメンショナルな方法で構築されたモデルを含みます | はい |
| sources/ | prep.`source` | ソースモデルを含みます。スキーマはデータソースに基づきます | いいえ |
| workspaces/ | prod.workspace_`workspace` | SQL または dbt 標準の対象とならないワークスペースモデルを含みます。  | はい |
| common/restricted | prod.restricted_`domain`_common | 制限付きファクトとディメンションのトップレベルフォルダ。通常の common スキーマと同等ですが、制限付きデータ用。 | はい |
| common_mapping/resticted | prod.restricted_`domain`_common_mapping | 制限付きマッピング、ブリッジ、ルックアップテーブルを含みます。通常の common mapping スキーマと同等ですが、制限付きデータ用。 | はい |
| marts/restricted | prod.restricted_`domain`*common*`marts` | はい |  |
| legacy/restricted | prod.restricted_`domain`_legacy | 非ディメンショナルな方法で構築された制限付きモデルを含みます。通常の legacy スキーマと同等ですが、制限付きデータ用。 | はい |

#### Static {#static}

データウェアハウスで、dbt による自動更新を行わずにユーザー向けのデータを保存するには、`STATIC` データベースを使います。アナリストをはじめとするユーザーが独自にテーブル、ビュー、一時テーブルを作成することもできます。機密データ用には sensitive スキーマがあります。STATIC で機密データを使用または保存する必要がある場合は、データエンジニア宛てに Issue を作成してください。

`STATIC` データベースの利用例を紹介します。

あるデータソースにデータセットをアップロードしてほしいという依頼がありました。
アップロードは一度限りで、その後は更新しないデータセットです。

そこで、STATIC データベースに新しいテーブルを作成し、`BULK UPLOAD` / `COPY` コマンドでデータをロードしました。次に、このモデルを `PREP` レイヤーから利用できるようにしました。最終モデルは `UNION` 文でこのテーブルからデータを読み取ります。

このように `STATIC` データベースにデータを保存しておくと、データソースを全面的に更新しても、手動でアップロードしたレコードを引き続き取り込めます。

この実装の例は以下にあります:

* Qualtrics、[MR へのリンク](https://gitlab.com/gitlab-data/analytics/-/merge_requests/7676)
* Clari、[MR へのリンク](https://gitlab.com/gitlab-data/analytics/-/merge_requests/7655)

### データマスキング {#data-masking}

データウェアハウス内の個人情報や機密情報を隠すため、データマスキングを使っています。データの要件に応じて、動的または静的な方法を選べます。マスキングは、データの取得元システムの責任者からの依頼や Data チームの判断で適用できます。現在の方法では dbt の処理の中でマスキングを行うため、適用できるのは `PREP` と `PROD` データベースだけです。`RAW` データベースでマスキングが必要な場合は、別の方法を検討してください。

#### 静的マスキング {#static-masking}

静的マスキングでは、データの変換時にマスクをかけ、その結果をテーブルやビューに反映します。ロールやアクセス権にかかわらず、すべてのユーザーにマスク済みのデータが表示されます。dbt の `hash_sensitive_columns` [マクロ](https://gitlab.com/gitlab-data/analytics/-/blob/48e7ef194be084b13d8091d3c97ca2c4ca89cf6d/transform/snowflake-dbt/macros/sensitive/hash_sensitive_columns.sql)などを使ってコードで実装します。

#### 動的マスキング {#dynamic-masking}

現在は Snowflake の [Dynamic Data Masking](https://docs.snowflake.com/en/user-guide/security-column-ddm-use) 機能を使い、`prep` と `prod` レイヤーのテーブルやビューに動的マスキングを適用しています。クエリの実行時に、設定したポリシーとユーザーロールに基づいて、特定のユーザーだけにマスク前のデータを表示し、それ以外の全員にマスク済みのデータを表示できます。あらかじめマスキングポリシーを作成し、テーブルやビューの作成時に対象の列に適用します。ポリシーはデータウェアハウスのソースコードリポジトリで管理しています。設定方法は [dbt ガイド](/handbook/enterprise-data/platform/dbt-guide/#dynamic-masking)を参照してください。

注: 動的マスキングは `raw` データベースにはまだ適用されていません。

### タイムゾーン {#timezones}

ウェアハウス内のタイムスタンプはすべて UTC で保存するのが原則です。Snowflake セッションの[デフォルトのタイムゾーン](https://docs.snowflake.net/manuals/sql-reference/parameters.html#timezone)は PT ですが、GitLab では UTC に変更しています。そのため、`current_timestamp()` の実行結果は UTC で返されます。

[Stitch はタイムスタンプを明示的に UTC に変換します](https://www.stitchdata.com/docs/data-structure/snowflake-data-loading-behavior#%0A%0A%09%0A%09%09%09%09%09a-column-contains-timestamp-data%0A%0A%09%09%09%09%0A%0A%0A)。Fivetran も同様です（サポートチャットで確認済み）。

唯一の例外は、ファクトテーブルの date_id を作成するときに太平洋時間を使うことです。date_id の作成には常に dbt の `get_date_pt_id` マクロを使い、末尾に `_pt_id` を付けてください。

### スナップショット {#snapshots}

Data チームのハンドブックには「スナップショット」という言葉が何度も登場し、文脈によっては意味がわかりにくいことがあります。私たちは「ある時点での保存場所やデータファイルの内容を記録したもの」という辞書の定義に沿って、この言葉を使うようにしています。

#### dbt {#dbt}

最もよく使うのは、[dbt snapshots](https://docs.getdbt.com/docs/build/snapshots)を指す場合です。dbt snapshots を実行すると、*ソース* データの現在の状態を取得し、対応する *スナップショット* テーブルを更新します。このテーブルにはソーステーブルの全履歴が格納され、`valid_to` と `valid_from` の各フィールドで個々のスナップショットの有効期間を示します。技術的な詳細は、dbt ガイドの [dbt snapshots](/handbook/enterprise-data/platform/dbt-guide/#snapshots)を参照してください。

dbt snapshots が生成、管理するテーブルには、スナップショットの履歴がそのまま保存されます。この履歴をもとに、さらにクエリを実行できるよう下流のモデルを構築します。dbt モデルの保存先は[スナップショットフォルダ](https://gitlab.com/gitlab-data/analytics/tree/master/transform/snowflake-dbt/snapshots)です。よく使うのは、指定した日のレコードを 1 件だけ（スナップショットを 1 つだけ）生成するモデルです。24 時間に複数のスナップショットを取得する場合に便利です。また、履歴テーブルから最新のスナップショットを返すモデルも構築します。

#### その他の用途 {#other-uses}

Greenhouse のデータもスナップショットと考えられます。Greenhouse から毎日提供されるデータベースのダンプを Snowflake にロードしています。これらのテーブルで dbt snapshots を使い始めれば、Greenhouse データの履歴スナップショットを作成することになります。

一部の [YAML ファイル](https://gitlab.com/gitlab-data/analytics/tree/master/extract/gitlab_data_yaml)から抽出したデータもスナップショットと考えられます。抽出のたびにファイルやテーブル全体を取得し、ウェアハウス内の独立した 1 行にタイムスタンプを付けて保存します。こうして履歴スナップショットが残りますが、dbt のものとは仕組みが異なります。`valid_to` と `valid_from` を同じように使うには追加の変換が必要です。

#### 用語の使い分け {#language}

* スナップショット - ある時点でのデータの状態
* スナップショットを取得する - 現時点のデータの状態を取得して保存するジョブを実行することです。dbt ではこの表現を使えます。YAML の抽出ジョブにはこの表現を避け、「抽出を実行する」と言うことをお勧めします。
* 履歴スナップショット - 特定のソーステーブルのデータを複数の時点にわたって記録したテーブルです。主に dbt が生成したスナップショットテーブルを指しますが、YAML の抽出テーブルにも使えます。
* 最新のスナップショット - 保存しているデータのうち最も新しい状態です。dbt snapshots では `valid_to` が null のレコード、YAML の抽出では抽出ジョブを最後に実行した時点のデータを指します。Greenhouse の生データの場合は、ウェアハウスにあるデータそのものを指します。今後 Greenhouse データのスナップショットを取得するようになれば、生データのテーブルを指すのか、履歴スナップショットテーブルの最新レコードを指すのかを明示する必要があります。

### バックアップ {#backups}

データプラットフォームでバックアップを取る目的は、レポート作成や分析に使うデータを継続して利用できるようにすることです。Snowflake 内のデータや Snowflake 自体に不測の事態が起きても、GitLab の Data チームはデータを必要な状態に復元できます。バックアップポリシーを定める際には、不測の事態が起きるリスクと対策を講じることによる影響のバランスを考慮しました。

注: データプラットフォーム（Snowflake）は、コンプライアンス対応などを目的に上流システムのデータを長期保管する仕組みではありません。データプラットフォームは、上流システムがこれまで提供してきたデータと現在提供しているデータに依存しています。

#### 予期せぬ状況 {#unforeseen-circumstances}

現在、次の 2 種類の不測の事態を想定しています。

* データプラットフォーム内での誤操作や誤処理。
* Snowflake 環境が利用できない場合。

##### データプラットフォーム内での誤操作や誤処理 {#incorrect-events-happening-inside-the-data-platform}

GitLab のチームメンバーや、Snowflake のデータにアクセスできるサービスが誤ったデータ操作を行う場合があります。たとえば、誤ってテーブルを削除したり、全行を消去したり、変換時に誤ったロジックを実行したりするケースです。

Snowflake 内のデータの大半は、[データソース](/handbook/enterprise-data/platform/#data-sources)のコピーか、そのコピーから生成したデータです。いずれも **dbt** で[冪等性](https://next.docs.getdbt.com/terms/idempotent)を保って管理しているので、通常は [dbt Full Refresh](https://internal.gitlab.com/handbook/enterprise-data/platform/infrastructure/#dbt-full-refresh)でオブジェクトを再作成または更新してデータを復元します。抽出[パイプライン](/handbook/enterprise-data/platform/pipelines/)から取り込んだ `RAW` データベースのデータには、該当するデータ更新手順を使います。

ただし、Snowflake 内のデータのうち、冪等性のない処理で生成したものや、現実的な時間内に更新できないものは、バックアップを取っておくことをお勧めします。こうしたデータには Snowflake Time Travel を使い、次のように設定します。

1. データは永続テーブルに保存します（TRANSIENT テーブルは使いません）。
1. [データ保持期間](https://docs.snowflake.com/en/user-guide/data-time-travel#specifying-the-data-retention-period-for-an-object)は 30 日に設定します。

データ保持期間は dbt で設定します。[実装例](https://gitlab.com/gitlab-data/analytics/-/blob/b898087672bfeb3e6329d76696de220fc4b9b2a9/transform/snowflake-dbt/dbt_project.yml#L658)のように、dbt の post-hook を使ってコードで設定することをお勧めします。

データのバックアップと Time Travel の利用には、次のルールとガイドラインが適用されます。

* **[CODEOWNER](https://gitlab.com/gitlab-data/analytics/-/blob/master/CODEOWNERS)には、担当するコードで作成または管理するデータに、バックアップ処理が正しく実装されていることを確認する責任があります。**
* dbt モデルでは、[デフォルト](https://docs.getdbt.com/reference/resource-configs/snowflake-configs#transient-tables)で Time Travel によるバックアップを有効にする必要はありません。dbt モデルには冪等性があり、**さらに** バックアップを取ると Snowflake のストレージ費用が大幅に増えるためです。
* 保持期間は 30 日に設定されています。

現在、Time Travel による復元の対象となる Snowflake オブジェクトは次のとおりです。

* `RAW.SNAPSHOTS.*`

永続テーブルに保持期間を設定しておくと、復元が必要になったときに [Time Travel（社内手順書）](https://gitlab.com/gitlab-data/runbooks/-/blob/main/data_restoration/time_travel.md)を使えます。

##### Snowflake 環境が利用できない場合 {#unavailability-of-the-snowflake-environment}

万一 Snowflake が利用できなくなり、復旧の見通しが立たない場合に備えて、Snowflake が主要なデータソースとなっている事業上不可欠なデータは、Google Cloud Storage（GCS）にもバックアップしています。このバックアップジョブは dbt の [`run-operation`](https://docs.getdbt.com/docs/build/hooks-operations) 機能で実行します。現在はすべての **スナップショット** を毎日バックアップし、GCS の保持ポリシーに従って 60 日間保持しています。GCS へのバックアップ対象にテーブルを加える場合は、[バックアップマニフェスト](https://gitlab.com/gitlab-data/analytics/-/blob/master/dags/general/backup_manifest.yaml)に追加してください。

## Snowflake の管理タスク {#snowflake-admin-tasks}

Snowflake を稼働させ続けるため、私たちは管理作業を実行します。

## **GCS** ストレージバケット用の新しい Snowflake 外部ステージの作成 {#create-new-snowflake-external-stage-for-gcs-storage-bucket}

Snowflake が GCS バケット内のファイルにアクセスするために、ファイルを Snowflake `external stage` にコピーする必要があります。

外部ステージを作成するには、`STORAGE_ALLOWED_LOCATIONS` 属性にある既存の保存先リストの末尾に、新しいバケットへのパスを **追加** する必要があります。属性を **上書き** すると、既存の保存先がすべて **消去** され、多くのパイプラインが停止します。

新しい外部ステージは次の手順で追加します。
*（注: `GCS_INTEGRATION` は GCP で `gitlab-analysis` プロジェクト用の Snowflake ストレージ統合です。バケットが別のプロジェクトにある場合、新しい統合を作成する必要があります。）*

1. 次のコマンドを実行し、*現在の* 保存先をすべて取得します。

    ```sql
    DESC INTEGRATION GCS_INTEGRATION;
    ```

2. 出力のうち `property=STORAGE_ALLOWED_LOCATIONS` に該当する行から `property_value` の値をコピーします。値の例は `gcs://postgres_pipeline/,gcs://snowflake_backups/,..` です。

3. 以下のプロンプトの各項目を実際の値に置き換え、Claude に貼り付けます。
   * `<paste full output here>` をステップ 1 の DESC INTEGRATION 出力で置き換える
   * `<your new gcs://bucket-path/>` を新しいバケットパスで置き換える
   * `<database.schema.stage_name>` を希望のステージ名で置き換える

   **Claude に貼り付けるプロンプト:**

    ```shell
    Paste output of DESC INTEGRATION GCS_INTEGRATION: <paste full output here>

    New bucket path to add: <your new gcs://bucket-path/>
    Stage name: <database.schema.stage_name>

    Above are existing storage locations, can you please output the correct ALTER STORAGE INTEGRATION and CREATE STAGE commands?

    It should be done like:
    1. Update the Storage Integration instructions:
        * Take the 'current_paths' that you just copied and combine it with the 'new_path' that you want to add.
            * Each path needs to be separated by a `,`
            * Each path needs to have its own pair of `''`, these need to be added manually
        * ALTER statement template:

            ```sql
            ALTER STORAGE INTEGRATION GCS_INTEGRATION
            SET STORAGE_ALLOWED_LOCATIONS = ('current_path1','current_path2','new_path');
            ```

        * ALTER statement example:

            ```sql
            ALTER STORAGE INTEGRATION GCS_INTEGRATION
            SET STORAGE_ALLOWED_LOCATIONS = ('gcs://postgres_pipeline/','gcs://snowflake_backups/','gcs://snowflake_exports/');
            ```

    2. After you run the ALTER statement, the new stage can now be created, like so:

        ```sql
        CREATE STAGE "RAW"."PTO".pto_load
        STORAGE_INTEGRATION = GCS_INTEGRATION URL = 'bucket location';
        ```

    ```

4. Claude が出力した `ALTER STORAGE INTEGRATION` を `ACCOUNTADMIN` ロールで実行します

5. Claude が出力した `CREATE STAGE` コマンドを `LOADER` ロールで実行します

6. その後 `COPY INTO` が失敗した場合は、GCP Console で対象の GCS バケットの Permissions タブを開き、サービスアカウント `dxglbtbppc@sfc-prod1-1-lu5.iam.gserviceaccount.com` に `Storage Object Viewer` ロールを付与します

## **AWS S3** ストレージバケット用の新しい Snowflake 外部ステージの作成 {#create-new-snowflake-external-stage-for-aws-s3-storage-bucket}

このガイドでは、既存の Snowflake ストレージ統合を使用して Snowflake に新しい S3 バケットへのアクセスを許可する方法について説明します。

### 概要 {#overview}

手順の概要は次のとおりです。

1. terraform を使用して新しい S3 バケットを作成する
1. Snowflake がこのバケットにアクセスできるように IAM ポリシーを更新する
1. Snowflake ストレージ統合の設定を更新する

### 前提条件 {#prerequisites}

* `config-mgmt` リポジトリ、特に `aws-gitlab-analysis` 環境へのアクセス権
* `ACCOUNTADMIN` ロールで Snowflake アカウントにアクセスできること

### 詳細手順 {#detailed-steps}

<details><summary>クリックして展開</summary>

#### 1. S3 バケットの作成 {#1-create-the-s3-bucket}

1. [gitlab-com/gl-infra/config-mgmt](https://ops.gitlab.net/gitlab-com/gl-infra/config-mgmt) リポジトリを開きます。
1. `aws-gitlab-analysis` 環境で Terraform を使って新しい S3 バケットを作成します。

    ```terraform
    resource "aws_s3_bucket" "some_new_bucket" {
      bucket = "your-new-bucket-name"
      # Add other configuration as needed
    }
    ```

#### 2. IAM ポリシーの更新 {#2-update-the-iam-policy}

1. GitLab で、前のステップと同じリポジトリ内の次のポリシーファイルを開きます。
   * ファイルパス: `environments/aws-gitlab-analysis/templates/iam_policy_snowflake_s3_integration.json`

1. 既存のバケットと同じパターンで、`Resource` 配列の下に新しいバケットパスを追加します。

    ```json
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:GetObjectVersion",
        "s3:PutObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::your-new-bucket-name/*",
        "arn:aws:s3:::your-new-bucket-name"
      ]
    }
    ```

1. config-mgmt リポジトリのほかの変更と同様に、承認を得てから `atlantis apply` を実行して変更をデプロイします

#### 3. Snowflake ストレージ統合の更新 {#3-update-the-snowflake-storage-integration}

Snowflake でアクセスを許可する保存先の一覧に、新しいバケットを追加します。

1. `ACCOUNTADMIN` ロールを使います
1. Snowflake ストレージ統合を更新します。既存のバケットのリストに新しいバケットを **必ず追加** してください:

    ```sql
    ALTER STORAGE INTEGRATION S3_DATA_PUMP
    SET STORAGE_ALLOWED_LOCATIONS = ('s3://existing-bucket-1/', 's3://existing-bucket-2/', 's3://your-new-bucket-name/');
    ```

1. 統合設定を検証します:

    ```sql
    DESC INTEGRATION S3_DATA_PUMP;
    ```

注: Snowflake ストレージ統合 `S3_DATA_PUMP` は、Snowplow インスタンスが稼働するメインの AWS プロジェクトで S3 に接続するために共通で使っています。顧客が用意したプロジェクトなど、別のプロジェクトに新しいバケットがある場合は、その AWS プロジェクト用に新しい Snowflake 統合を作成する必要があります。[Snowflake ドキュメント](https://docs.snowflake.com/en/user-guide/data-load-s3-config-storage-integration)を参照してください。

#### 4. 検証 {#4-verification}

次の手順で正常に動作することを確認します。

1. Snowflake で新しいバケットを使って外部ステージを作成してみます
1. Snowflake クエリを使用してバケットからの読み取りとバケットへの書き込みをテストします

</details>

## <i class="fas fa-cogs fa-fw -text-orange"></i>変換 {#transformation}

すべての変換に [dbt](https://www.getdbt.com/)を使用します。
このツールを使用する理由と方法の詳細については、[dbt ガイド](/handbook/enterprise-data/platform/dbt-guide)を参照してください。

## <i class="fas fa-check-double fa-fw -text-purple"></i>Trusted Data Framework {#trusted-data-framework}

データの利用者は、重要な意思決定の根拠として信頼できるデータを求めています。データを提供するチームも、その品質に確信を持てる必要があります。これを実現するのは容易ではありません。複雑な Enterprise Data Platform では、データの処理と変換が複数の段階に分かれ、数十人から数百人の開発者やエンドユーザーが昼夜を問わずデータの変更や照会を行っています。Trusted Data Framework（TDF）は、データの品質と信頼性を確保するため、全処理段階に共通するテストと監視の標準的な枠組みを定めています。技術チーム *も業務チームも* 利用できます。TDF は既存のデータ処理技術から独立したモジュールとして実装しているため、データ処理とは別にデータを監視できます。

* アナリストやエンジニアだけでなく、誰もが信頼できるデータに貢献できるようにする
* データ処理の最初から最後まで、各段階でデータを検証できるようにする
* ソースシステムからパイプラインで取り込んだデータを検証する
* 次元モデルへのデータ変換を検証する
* 重要な企業データを検証する
* 中核となるデータ処理技術とは独立してデプロイできるようにする

### 主要用語 {#key-terms}

* アサーションまたはテストケース - 実行できるテストの最小単位である [個別テスト](https://en.wikipedia.org/wiki/Test_case#:~:text=In%20software%20engineering%2C%20a%20test,verify%20compliance%20with%20a%20specific)。TDF では、テストケースは SQL コンパイルツールである dbt 内の SQL ステートメントまたは YAML 設定として表現されます。
* データスキーマ - 特定の分野のデータを構成するテーブル、列、ビューなどの構造要素。[SQL のデータ定義言語](https://en.wikipedia.org/wiki/Data_definition_language#:~:text=In%20the%20context%20of%20SQL,tables%2C%20indexes%2C%20and%20users.)（DDL）で作成します。
* モニタリング - データが利用できる状態にあるか確認するため、テストケースの[結果を追跡する](https://www.edq.com/glossary/data-monitoring/#:~:text=Data%20monitoring%20is%20the%20process,using%20dashboards%2C%20alerts%20and%20reports.)こと。

### Trusted Data の構成要素 {#trusted-data-components}

TDF の主な構成要素は次のとおりです。

1. 新しいデータソリューションの開発から障害対応まで、日常のデータ開発に品質管理を組み込む[テストの好循環](/handbook/enterprise-data/platform/#virtuous-test-cycle)。
1. 誰でも開発できる [SQL と YAML で表現するテストケース](/handbook/enterprise-data/platform/#test-cases-expressed-as-sql-and-yaml)。
1. [Trusted Data スキーマ](/handbook/enterprise-data/platform/#trusted-data-schema)には、監視やアラート通知に使うテスト結果を保存します。長期的に分析すれば、業務プロセスやデータプラットフォームの性能についても知見を深められます。
1. データウェアハウス内のスキーマから重要な「ゴールデン」データまで幅広くテストするための[スキーマからゴールデンレコードまでのカバレッジ](/handbook/enterprise-data/platform/dbt-guide/#schema-to-golden-data-coverage)。
1. テスト全体のカバレッジや成否を可視化する、*業務部門にも使いやすい* [Trusted Data ダッシュボード](/handbook/enterprise-data/platform/#trusted-data-dashboard)。
1. [テスト実行](/handbook/enterprise-data/platform/#test-run)とは、テストケースを実行することです。
1. ソースシステムと Snowflake 間の行数を照合するための [行数テスト](/handbook/enterprise-data/platform/#row-count-test)

#### テストの好循環 {#virtuous-test-cycle}

TDF では、データの信頼性を確保するうえで業務ユーザーを *最も重要な参加者* と位置づけ、シンプルで使いやすいテストモデルを採用しています。SQL と YAML でテストを記述できるため、幅広い人がテストケースを追加できます。テストケースは 4 種類だけで、結果も PASS/FAIL の二択とわかりやすい形式です。TDF の効果が実感できるようになると、利用が急速に広がります。

* データ利用者や業務ユーザーがテストの仕組みを学び、自分でテストを作成する
* 各チームがテストの価値を認識し、最後の段階まで先送りせず、*常に* 作業に組み込む
* Data チームが本番環境の停止を振り返る際に新しいテストを追加する習慣を身につけ、問題が深刻になる前に早期発見できるようにする
* 各チームが、新しいテストを継続して作成し、テストカバレッジを広げる作業を日常業務に組み込む

こうした取り組みを続けるうちに、毎日数百件のテストケースを実行し、データ品質を継続的に検証するようになることも珍しくありません。

#### SQL と YAML で表現するテストケース {#test-cases-expressed-as-sql-and-yaml}

SQL はデータベースの共通言語で、データを扱う人のほとんどは SQL をある程度使えます。ただ、全員が SQL に慣れているとは限らず、それを理由に貢献できる人を限定したくはありません。そこで TDF では [dbt](/handbook/enterprise-data/platform/dbt-guide/)を使い、SQL *と* YAML のどちらでもテストを定義できるようにしています。

#### Trusted Data スキーマ {#trusted-data-schema}

すべてのテストを dbt で実行しているため、結果の保存も簡単です。テストを実行するたびに結果をデータウェアハウスに保存すると、次のようなことができます。

* テスト結果の可視化と傾向の分析（日別のテスト実行総数、分野別の PASS/FAIL 率など）
* データの分野別またはスキーマ別のテストカバレッジの測定（分野ごとのテスト数）
* システム品質の改善度の経時的な測定（PASS 率の上昇）
* テスト結果に基づくアラートシステムの開発

これらのテスト結果は解析済みで、Tableau から照会できます。

すべてのテスト結果を保存するスキーマは `WORKSPACE_DATA` です。<br>
注: このスキーマにはビューのみが含まれます。

#### スキーマからゴールデンレコードまでのカバレッジ {#schema-to-golden-record-coverage}

データウェアハウスの環境は短期間で変わることがあります。TDF では、特に変化しやすい次の領域をテストし、予測可能性、安定性、品質を確保します。

1. スキーマの完全性を検証する [スキーマテスト](/handbook/enterprise-data/platform/dbt-guide/#schema-tests)
1. 列内のデータ値が事前定義された閾値またはリテラルに一致するかどうかを判断する [列の値のテスト](/handbook/enterprise-data/platform/dbt-guide/#column-value-tests)
1. 事前定義された期間にわたるテーブル内の行数が事前定義された閾値またはリテラルに一致するかどうかを判断する [行数テスト](/handbook/enterprise-data/platform/dbt-guide/#rowcount-tests)

これらのテストの実装の詳細は、[dbt ガイド](/handbook/enterprise-data/platform/dbt-guide/#schema-to-golden-data-coverage)で文書化されています。

#### Trusted Data ダッシュボード {#trusted-data-dashboard}

Data チームは、Trusted Data のダッシュボードと、信頼できるデータとして認定された公開済みの Tableau データソースを整理するために、ダッシュボードまたはコレクションの活用を進めています。

#### テスト実行 {#test-run}

詳細は今後追加されます。

#### 行数テスト {#row-count-test}

行数テストでは、データの取得元と格納先のデータベースで行数を照合します。取得元のテーブルからデータを抽出して Snowflake のテーブルにロードし、Snowflake からも同様の統計を取得して両者を比較します。次の理由から、行数を完全に一致させるのは困難です。

* 集計するタイミングが異なる。
* データウェアハウスに履歴が残っている場合がある。
* 取得元のデータベースでデータが削除される。

状況によっては、テーブル全体よりも細かい単位で行数を確認することをお勧めします。データを意味のあるグループに分けられるフィールドを 1 つ以上選び、グループごとに集計します。たとえば、テーブルへの挿入日や更新日で集計する方法があります。

取得元と格納先（Snowflake データウェアハウス）の行数を照合することで、すべての行をデータウェアハウスにロードできたか確認できます。

##### PGP の行数テスト {#row-count-tests-pgp}

このフレームワークでは、どのようなクエリでもテストに使えます。現在の構成ではクエリごとに Kubernetes ポッドを 1 つ作成するため、複数の処理を 1 つのクエリにまとめると作成するポッドの数を減らせます。Postgres データベースと Snowflake の間でレコード数や実際のデータを検証する際は、データ量の少ないソーステーブルをまとめ、データ量の多いテーブルは個別のタスクで処理します。

あらゆる種類の照合に対応するため、既存の抽出用 YAML マニフェストとは別に、新しい YAML ファイルを作成しました。このマニフェストでは、データ量の少ないテーブルをまとめて 1 タスクとし、データ量の多いテーブルにはそれぞれ個別のタスクを割り当てます。Postgres と Snowflake の行数を比較した結果は、Snowflake の "PROD"."WORKSPACE_DATA"."PGP_SNOWFLAKE_COUNTS" テーブルに保存します。

## Data Pump {#data-pump}

Snowflake から GitLab の Tech Stack 内のほかのアプリケーションにデータを送るため、Enterprise Applications Integration Engineering チームと共同で **Data Pump** というデータ連携の仕組みを構築しました。Data Pump は、下流で Workato が処理できるようにデータを抽出して S3 に保存します。また、Fivetran（Integrations）経由で Snowflake から下流のシステムに直接データを送る経路も[設定済み](https://internal.gitlab.com/handbook/enterprise-data/platform/census/index)です。

### パイプライン {#pipeline}

```mermaid
graph LR
yml>pumps.yml]
dataModel[(data model)] --> o{{Airflow DAG}}
yml --> o
o --> S3
S3 --> workato{{Workato recipe}} --> target[(Target)]
```

まず Snowflake に dbt モデル（例: [`pump_smb_daily_case_automation`](https://dbt.gitlabdata.com/#!/model/model.gitlab_snowflake.pump_smb_daily_case_automation)）を実体化します。次に、[Data Pump Airflow DAG](https://airflow.gaprd.gke.gitlab.net/dags/data_pumps/grid)が結果を Data チームの [gitlab-com-snowflake-data-pump](https://us-east-1.console.aws.amazon.com/s3/buckets/gitlab-com-snowflake-data-pump?region=us-east-1&tab=objects) S3 バケットに直接エクスポートします。Workato のレシピがそのデータを取得して、送信先のアプリケーションに届けます。

**現在のスケジュール**：

> ⚠️ 一連の処理はあらかじめ決めた時刻に実行するため、データの反映が遅れることがあります。遅延を減らすため、Airflow によるエクスポートの実行時刻を dbt DAG の完了時刻に近づける[フォローアップの Issue](https://gitlab.com/gitlab-data/analytics/-/issues/26579)を作成しています。

| 時間 (UTC) | ステップ |
|---|---|
| 05:00 | Airflow が `PROD.pumps_sensitive.pump_smb_daily_case_automation` を S3 にエクスポート |
| ~11:00 | `dbt-combined-product-models-run` が `PROD.pumps_sensitive.pump_smb_daily_case_automation` をリフレッシュ |

### Data Pump の追加 {#adding-a-data-pump}

**ステップ 1:** [dbt を使って](/handbook/enterprise-data/platform/dbt-guide/#using-dbt)、`/marts/pumps` にデータモデルを作成します。モデルに [RED または ORANGE のデータ](/handbook/security/policies_and_standards/data-classification-standard/#data-classification-levels)が含まれる場合は、`/marts/pumps_sensitive` に作成してください。[SQL](/handbook/enterprise-data/platform/sql-style-guide/)と [dbt](/handbook/enterprise-data/platform/dbt-guide/#style-and-usage-guide)のスタイルと文書化の基準に従い、dbt モデル変更用のテンプレートで MR を作成します。MR がマージされて、Snowflake の `PROD.PUMPS` または `PROD.PUMPS_SENSITIVE` にモデルが表示されたら、ステップ 2 と 3 に進めます。

**ステップ 2:** 'Pump Changes' MR テンプレートを使用して、以下の属性で [`pumps.yml`](https://gitlab.com/gitlab-data/analytics/-/blob/master/pump/pumps.yml)にモデルを追加します:

* model - dbt と Snowflake でのモデルの名前
* timestamp_column - データをバッチに分ける基準となる列名（列がなく、テーブルが小さい場合は `null`）
* sensitive - このモデルに機密データが含まれ、pumps_sensitive ディレクトリとスキーマにある場合は `True`
* single - 出力先に単一のファイルを作成したい場合は `True`。複数のファイルを書き込める場合は `False`
* stage - 出力先に使う Snowflake ステージの名前
* owner - 自分または業務側の DRI の GitLab ユーザー名

**ステップ 3:** 'change' Issue テンプレートを使用して、Integration チームがデータをターゲットアプリケーションにマップして統合できるように、[platypus プロジェクトの Issue](https://gitlab.com/gitlab-com/business-technology/enterprise-apps/integrations/platypus/-/issues/new)を作成します。

### 稼働中の Data Pump {#operational-data-pumps}

| モデル | ターゲットシステム | RF | MNPI |
| ----- | ------------- | -- | ---- |
| pump_hash_marketing_contact | Marketo | 24h | いいえ |
| pump_marketing_contact | Marketo | 24h | いいえ |
| pump_marketing_premium_to_ultimate | Marketo | 24h | いいえ |
| pump_subscription_product_usage | Salesforce | 24h | いいえ |
| pump_product_usage_free_user_metrics_monthly | Salesforce | 24h | いいえ |
| pump_daily_data_science_scores | Salesforce | 24h | はい |
| pump_churn_forecasting_scores | Salesforce | 24h | はい |

#### Data Science の Data Pump {#data-science-data-pumps}

[Daily Data Science Scores Pump](https://gitlab.com/gitlab-data/analytics/-/blob/master/pump/pumps.yml?ref_type=heads#L20)と [Pump Churn Forecasting Scores Pump](https://gitlab.com/gitlab-data/analytics/-/blob/master/pump/pumps.yml?ref_type=heads#L26)は、Data Pump の具体的な利用例です。どちらもデータサイエンス関連のデータを Snowflake から S3 に転送し、Openprise がそのデータを取得して Salesforce にロードできるようにします。

Daily Data Science Scores pump のソースモデル [mart_crm_account_id](https://gitlab.com/gitlab-data/analytics/-/blob/master/transform/snowflake-dbt/models/marts/pumps/mart_crm_account_id.sql?ref_type=heads)には [PtE](https://gitlab.com/gitlab-data/data-science-projects/propensity-to-expand)と [PtC](https://gitlab.com/gitlab-data/data-science-projects/propensity-to-contract-and-churn)の両方のスコアが含まれます。一方、Churn Forecasting Scores pump のソースモデル [mart_crm_subscription_id](https://gitlab.com/gitlab-data/analytics/-/blob/master/transform/snowflake-dbt/models/marts/pumps/mart_crm_subscription_id.sql?ref_type=heads)に含まれるのは [Churn Forecasting](https://gitlab.com/gitlab-data/data-science-projects/churn-forecasting) モデルに関連するスコアだけです。

#### Marketing Data Mart から Marketo へ {#marketing-data-mart-to-marketo}

[Email Data Mart](https://internal.gitlab.com/handbook/enterprise-data/data-governance/data-catalog/email-data-mart/)は Marketo のデータを自動で更新し、対象を絞って体系的にメッセージを作成できるようにします。

#### Trusted Data Model から Gainsight へ {#trusted-data-model-to-gainsight}

[Data Model to Gainsight Pump](/handbook/customer-experience/product-usage-data/using-product-usage-data-in-gainsight/)は Gainsight のデータを自動で更新します。Customer Success はそのデータを可視化し、顧客が GitLab を活用して成果を出せるように行動計画や戦略を立てられます。

#### Qualtrics メーリングリストの Data Pump / Qualtrics SheetLoad {#qualtrics-mailing-list-data-pump--qualtrics-sheetload}

Qualtrics メーリングリスト用の Data Pump（コード上の名称は `Qualtrics SheetLoad`）を使うと、チームメンバーの端末にメールアドレスをダウンロードせずに、データウェアハウスから Qualtrics にアップロードできます。SheetLoad と同じ名前が付いているのは、Google Sheets で名前が `qualtrics_mailing_list` から始まるファイルを探すためです。見つかったファイルのうち、最初の列が `id` のものをそれぞれ Snowflake にアップロードします。作成されたテーブルを GitLab のユーザーテーブルと結合してメールアドレスを取得し、その結果を新しいメーリングリストとして Qualtrics にアップロードします。

処理が進むと Google スプレッドシートにも状況が反映されます。先頭の列名は処理開始時に `processing` に変わり、メーリングリストと連絡先の Qualtrics へのアップロードが完了すると `processed` に変わります。列名の変更は、依頼者への進捗の通知やデバッグに役立ちます。また、スプレッドシートごとにメーリングリストが 1 回だけ作成されるようにする役割もあります。

ファイルの処理が完了すると、Google Drive 上でもファイル名に `archived_` というプレフィックスが付き、`qualtrics_mailing_list.MyList` は `archived_qualtrics_mailing_list.MyList` になります。DAG は名前が `qualtrics_mailing_list` で始まるファイルだけを読み込むため、名前を変更すると処理済みファイルが処理対象から外れ、以降の実行で再び開かれることはありません。これは機能上の対策ではなく、パフォーマンス上の対策です。`processed` という列名ですでに再処理は防止されていますが、名前を変更しないと、これまでに提出されたすべてのファイルを実行のたびにダウンロードして確認することになります。なお、Drive のサブフォルダーにファイルを移動しても、この効果は**ありません**。パイプラインはフォルダーに関係なくアクセス可能なすべてのスプレッドシートを列挙し、ファイル名だけで絞り込むためです。

処理が正常に完了したファイルだけがアーカイブされます。最初の列の名前は、正確に `processed` でなければなりません。`processed except [...]` と表示されるファイルはアーカイブ**されません**。この状態は Qualtrics が一部の連絡先を拒否したことを意味し、誰かが確認できるようにファイルを処理対象に残しておく必要があるためです。Qualtrics のエラー状態のまま残ったファイルも、再試行の対象として認識できるよう元の名前を維持します。最初の列がそもそも `id` ではなかったファイルも同様です。

DAG は 2 時間ごとに実行されるため、新たに提出されたファイルはその時間内に処理対象になります。リクエストが緊急の場合は、Airflow で手動実行することもできます。

エンドユーザー体験は [UX Qualtrics ページ](/handbook/upstream-studios/experience-research/surveys/qualtrics/#distributing-your-survey-to-gitlabcom-users)で説明されています。

##### Qualtrics プロセスのデバッグ {#debugging-to-qualtrics-processes}

スプレッドシートでエラーが発生し、依頼ファイル自体には明らかな問題が見当たらない場合、通常はまず再処理を試すことをお勧めします。過去には、dbt モデル `gitlab_api_formatted_contacts` に新しい GitLab プラン名を追加したときや、ファイル処理中に Airflow タスクが応答しなくなったときに再処理が必要になりました。再処理はスプレッドシートの所有者と調整した場合、または所有者から依頼があった場合に限って行ってください。処理途中に作成された不完全なメーリングリストを所有者が使っておらず、スプレッドシートにも追加の変更を加えていないことを確認するためです。

Qualtrics メーリングリストの依頼ファイルを再処理する手順は次のとおりです。
    1. Airflow で Qualtrics Sheetload DAG を無効にします。
    2. エラーが発生したスプレッドシートから作成されたメーリングリストを Qualtrics ですべて削除します。`Qualtrics - API user` の認証情報で Qualtrics にログインして削除できるはずです。メーリングリスト名はスプレッドシートのファイル名から先頭の `qualtrics_mailing_list.` を除いた部分で、スプレッドシートのタブ名とも一致するはずです。
    3. エラーが発生しているファイルのセル A1 を `id` に編集します。
    4. ファイル名に `archived_` というプレフィックスが付いている場合は、そのプレフィックスを削除して、ファイル名が再び `qualtrics_mailing_list.` で始まるようにします。この手順と前の手順の両方が必要です。プレフィックスはファイルを読み込むかどうかを制御し、セル A1 は読み込んだ後に処理するかどうかを制御します。
    5. Airflow で Qualtrics Sheetload DAG を再度有効にし、Airflow タスクログを注意深く監視しながら実行させます。

## <i class="fas fa-toggle-on -text-purple"></i>Data Spigot {#data-spigot}

Data Spigot は、外部システムから Snowflake のデータへのアクセスを制御する仕組みです。外部システムにアクセスを許可する際は、次の対策を講じます。

* キーペア／OAuth 認証を持つ専用のサービスアカウント。
* 最小限の必要なデータのみを公開する専用のビュー（単数または複数）。個人を特定できる情報（PII）は開示できません。
* 指定されたテーブル／ビューにのみアクセスできる専用のロール（または同等のもの）。
* コストを制限および監視するための専用の XS ウェアハウス。
* 接続元を特定の IP アドレスまたは IP アドレス範囲に限定するネットワークセキュリティポリシー。

新しい Data Spigot は次の手順で設定します。

1. 上記の対策をすべて講じます。
2. 次の表に新しい Data Spigot を追加します。

### 現在の Data Spigot {#current-data-spigots}

| 接続システム | データスコープ | データベーステーブル／ビュー | MNPI |
| ---------------- | ---------- | ------------------- | ---- |
| Grafana          | Snowplow ロード時間 | `prod.legacy.snowplow_page_views_all_grafana_spigot` | いいえ |
| Gainsight        |  | `prod.common_prep.prep_usage_ping_no_license_key` | いいえ |
| Gainsight        |  | `prod.common_mart_product.mart_product_usage_wave_1_3_metrics_latest` | いいえ |
| Gainsight        |  | `prod.common_mart_product.mart_product_usage_wave_1_3_metrics_monthly` | いいえ |
| Gainsight        |  | `prod.common_mart_product.mart_product_usage_wave_1_3_metrics_monthly_diff` | いいえ |
| Gainsight        |  | `prod.common_mart_product.mart_saas_product_usage_metrics_monthly` | いいえ |
| Gainsight        |  | `prod.common_mart_product.mart_product_usage_paid_user_metrics_monthly` | いいえ |
| Gainsight        |  | `prod.common_mart_product.mart_product_usage_free_user_metrics_monthly` | いいえ |
| Gainsight        |  | `prod.restricted_safe_common_mart_sales.mart_arr` | はい |
| Salesforce       |  | `mart_product_usage_paid_user_metrics_monthly`, `mart_product_usage_paid_user_metrics_monthly_report_view` | いいえ |
| Zapier           | 未定 | `prod.workspace_customer_success.mart_product_usage_health_score` | いいえ |

Sales Systems のユースケース: Snowflake API の使用

## <i class="fas fa-clone fa-fw -text-blue"></i> データの重複排除 {#data-deduplication}

データの重複排除は、Snowflake のデータ品質を保ち、ストレージとコンピューティングの費用を抑えるために不可欠です。現在の GitLab.com パイプラインでは、差分抽出が難しい一部のテーブルと、Slowly Changing Dimensions（SCD）モデリング用のテーブルからは毎回全件を抽出します。差分抽出を行うテーブルでは、ソースシステムのトランザクションに取得漏れがないか確認するため、毎回、前回の抽出期間と 30 分間重なるように抽出します。

別のアプリケーションである CustomersDot からは、1 日 2 回、全件を抽出します。どちらの抽出結果も下流での SCD の構築に使うためです。

サービスレベル目標（SLO）とサービスレベル契約（SLA）で定める時間を短縮するため、CustomersDot と GitLab.com の両方で抽出頻度を上げました。その結果、Snowflake では全件抽出と差分抽出のどちらのテーブルでも重複レコードが増え、必要なストレージ容量も増加しました。重複が増えるにつれ、これらのデータソースを使う dbt モデルや dbt テストの結果にも悪影響が出るようになりました。

dbt の実行時間を短縮し、Snowflake の計算資源とストレージを効率よく使うため、これらのデータソース向けに重複排除の仕組みを開発しました。Snowflake 内で重複レコードが蓄積しうるほかのデータソースにも簡単に適用できます。

### 重複排除フレームワーク {#deduplication-framework}

重複排除フレームワークは、2 つの主要コンポーネントで構成されています:

1. **Airflow**: Airflow は 3 つの重複排除 DAG で構成されています:

   * gitlab.com 差分抽出の重複排除 DAG `t_deduplication_gitlab_com_incremental`
   * gitlab.com scd（全件）抽出の重複排除ステージング DAG `t_deduplication_gitlab_db_scd`
   * CustomerDot SCD 抽出の重複排除 SCD DAG。`t_gitlab_customers_db_dbt`

   gitlab_data_extract パイプラインでは、データの抽出元となるテーブルの一覧をマニフェストファイルで管理しています。Airflow は同じファイルを参照し、重複排除の対象となるテーブルの一覧を取得します。DAG は毎週実行するように設定しています。

1. **Snowflake**: Snowflake では次の処理を行います。

   * Snowflake の `clone` コマンドを使い、RAW データベース内の `TAP_POSTGRES_BKP` スキーマに、名前の末尾にタイムスタンプを付けたバックアップテーブルを作成します。
   * `temporary` テーブルに重複排除後のデータを格納します。`GROUP BY` 句を使って最新のレコードを残し、`_uploaded_at` や `_task_instance` などの特殊な列を処理しながら重複を除きます。これにより、テーブルから重複のない行をすべて取得します。
   * 現在の権限の付与状況を維持したまま、一時テーブルと元のテーブルを入れ替えます。
   * 入れ替えが成功したら、一時テーブルを削除します。
   * 7 日より古いバックアップテーブルを削除します。

## <i class="fas fa-chart-bar fa-fw -text-orange"></i>視覚化 {#visualization}

私たちは、データの視覚化およびビジネスインテリジェンスツールとして [Tableau](https://www.tableau.com/)を使用しています。アクセスをリクエストするには、[アクセスリクエスト](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?issuable_template=New_Access_Request)を提出してください。Tableau アクセスリクエストには、[Tableau_Rquest](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/blob/master/.gitlab/issue_templates/Tableau_Request.md)テンプレートを使用してください。

### データチームのメタ分析 {#meta-analyses-for-the-data-team}

* Tableau の利用状況! 📈 - 近日公開
* Tableau アカウントの最適化 💪 - 近日公開
* Tableau アカウントのメンテナンス 🗑️ - 近日公開
* dbt イベントログ - 近日公開
* [Snowflake の支出 ️❄](https://10az.online.tableau.com/t/gitlab/views/SnowflakeSpend/SnowflakeSpend)

## <i class="fas fa-user-lock fa-fw -text-purple"></i>セキュリティ {#security}

### パスワード {#passwords}

GitLab のパスワードポリシーに従い、パスワードのみで認証するサービスアカウントのパスワードを 90 日ごとに変更します。対象のシステムとパスワードを更新した場所は[この Google スプレッドシート](https://docs.google.com/spreadsheets/d/17T89cBIDLkMUa3rIw1GxS-QWFL7kjeLj2rCQGZLEpyA/edit?usp=sharing)に記録しています。

また、3 か月ごと（1 月、4 月、7 月、10 月）の第 1 日曜日に、[Snowflake Password Reset DAG](https://gitlab.com/gitlab-data/analytics/blob/master/dags/general/snowflake_password_reset.py)で Snowflake ユーザーのパスワードを変更します。

### ソフトウェアユーザーのプロビジョニング {#software-user-provisioning}

Data チームは、Tableau、MonteCarlo、Fivetran、Stitch、Snowflake など、自分たちが管理するツールへのユーザー登録を担当しています。

Snowflake の登録手順は、このページの [Snowflake の権限管理の仕組み](/handbook/enterprise-data/platform/#snowflake-permissions-paradigm)で詳しく説明しています。

ほかのツールでは UI からユーザーを追加し、該当する [Google グループ](https://groups.google.com/my-groups)があれば、そこにも追加します。

#### Stitch のプロビジョニング {#stitch-provisioning}

Stitch の新規ユーザーには、原則として `General` ロールを割り当ててください。このロールで抽出処理の新規作成や既存の処理の変更、実行中の処理のトラブルシューティングができます。Stitch への登録は 2 段階で行います。まず、IT operations チームが Access Request に対応し、チームメンバーを Okta の app.stitch グループに追加します。次に、Stitch アプリケーションにユーザーのメールアドレスを追加します。

## Google Data Studio {#google-data-studio}

Google Drive と同様、GitLab のすべてのチームメンバーが Google の [Data Studio](https://datastudio.google.com/)を利用できます。Google Sheets などの Google のデータソースを使ってダッシュボードを作成できます。Google Data Studio の利用にアクセス申請は不要です。
Google Data Studio は、Google Analytics を利用する Marketing で特によく使われています。Google Data Studio は上記のプラットフォームの外にありますが、そこで管理するデータにも、プラットフォームと同じ[データ分類および管理ポリシー](/handbook/security/policies_and_standards/data-classification-standard/)を適用する必要があります。

Google Data Studio には 3 種類のオブジェクトがあります。

* データソース
  -* データソースに接続するためのものです。**現在、GitLab の Snowflake データウェアハウスへの接続は利用できず、サポートの対象外です。**
* レポート
  * 接続したデータセットを使ってレポートを作成できます。
* エクスプローラー
  * データセットをすばやく調べ、詳しい知見を得るためのツールです。

Data Studio での共有やアクセスの手順は Google Drive や Google Docs と似ています。Google Studio のオブジェクトは、GitLab の組織アカウント内の個人、または組織全体と共有できます。グループやロール単位での権限設定はできません。Data Studio ではダッシュボードやデータソースを各自で管理するため、業務に不可欠なデータやレポートは最終的に Snowflake と Tableau に移行することをお勧めします。[sheetload](https://internal.gitlab.com/handbook/enterprise-data/platform/pipelines/#sheetload)や BigQuery コネクタを備えた FiveTran を使えば、移行が容易になります。

Google Studio では、オブジェクトを作成した GitLab のチームメンバーがその所有者権限を持ち、社内外でデータを [SAFE](/handbook/legal/safe-framework/)に保つ責任を負います。現在の Google Data Studio には、管理者が所有権を引き取るための画面がありません。業務を継続できるように、オフボーディング時には所有者本人が各オブジェクトの所有権を引き継ぎ先に移してください。Google Data Studio で [Red Data](/handbook/security/policies_and_standards/data-classification-standard/#red)を保存または送信することは絶対に避けてください。

## Sales Analytics ノートブック {#sales-analytics-notebooks}

[Sales Analytics](/handbook/sales/field-operations/sales-strategy/)では、人手を介さずに自動実行できると便利な定期更新作業がいくつかあり、その数は増えています。

たとえば、次のような作業があります。

1. **X-Ray の近似曲線の計算:** 四半期ごとに、過去のカバレッジ比率に近似曲線を当てはめたテーブルを作成します。このデータは X-Ray ダッシュボードで使います。
2. **X-Ray と SAE Heatmap の四半期累計データの事前集計:** 毎日、さまざまな単位でデータを事前に集計します。この処理は SQL よりも Python の方がはるかに簡単で、データを `Snowflake` に直接アップロードできます。

こうした処理を自動化するために、実行スケジュールごとに Airflow の DAG を用意しました。

### プロセスの説明 {#the-process-explained}

現時点での手順は次のとおりです。今後、改善や変更を加える可能性があります。

1. Sales Analyst が Python ノートブック（サンプルノートブック）を作成し、本番環境で使えるようにします（セルの実行結果を消去し、ローカル変数やシークレットが残っていないことなどを確認します）
2. Sales Analyst は、実行スケジュールに対応するフォルダにノートブックとそのクエリをアップロードします。 https://gitlab.com/gitlab-data/analytics/-/tree/master/sales_analytics_notebooks 配下のフォルダと実行スケジュールは次のとおりです。

    * daily - 毎日午前 6 時
    * weekly - 毎週月曜日の午前 6 時
    * monthly - 毎月 7 日の午前 6 時
    * quarterly - 各四半期の 7 日目の午前 6 時

スケジュールごとに 1 つずつ、計 4 つの主要な DAG を作成しました。各 DAG には、そのスケジュールで実行するノートブックと同じ数のタスクがあります。ノートブックをリポジトリにコミットすると、対応する DAG にタスクが動的に追加されます。

DAG のコードは [gitlab-data/analytics プロジェクトの Sales Analytics DAG](https://gitlab.com/gitlab-data/analytics/-/tree/master/dags/sales_analytics)で確認できます。

#### 例 {#example}

現在、`/daily/` ノートブックの下に、[1 つのサンプルノートブックとそれに対応するクエリ](https://gitlab.com/gitlab-data/analytics/-/tree/master/sales_analytics_notebooks/daily)があります。

このノートブックは日次で実行され、実行中に生成されたスコアは、`Snowflake` の `RAW.SALES_ANALYTICS` スキーマにロードされます。

Tableau でこのデータを使うには、`dbt` モデルを作成して、本番データベースの `PROD.WORKSPACE_SALES` スキーマにビューとして公開する必要があります。

Sales Analyst は [gitlab-data/analytics](https://gitlab.com/gitlab-data/analytics) プロジェクトに直接 MR を作成できます。また、同じプロジェクトに Issue を作成すれば、データプラットフォームエンジニアが必要な dbt モデルを実装します。

これらのスケジュールの希望する曜日／時間を変更するには、Sales Analyst は [gitlab-data/analytics](https://gitlab.com/gitlab-data/analytics)プロジェクトで Issue をオープンできます。

#### 失敗の通知 {#failure-notifications}

* DAG が失敗すると Airflow から `#sales-analytics-pipelines` にアラートが届くため、Sales Analyst はノートブックのエラーを監視できます

* 原因がプラットフォームにありそうな場合、Sales Analyst は Slack の `#data-engineering` チャンネルでデータプラットフォームエンジニアに連絡できます。[gitlab-data/analytics](https://gitlab.com/gitlab-data/analytics) プロジェクトに Issue を作成して連絡することもできます

### GSheets & Jupyter ノートブック {#gsheets--jupyter-notebooks}

GitLabdata ライブラリ（[PyPi](https://pypi.org/project/gitlabdata/)、[ソースコード](https://gitlab.com/gitlab-data/gitlab-data-utils/-/tree/master)）に、GSheets ファイルを読み書きするための新しい関数がいくつか追加されました。

#### Jupyter ノートブック内からの GSheets の読み取り {#reading-from-gsheets-within-jupyter-notebooks}

`read_from_gsheets`（[関数のソースコード](https://gitlab.com/gitlab-data/gitlab-data-utils/-/blob/master/gitlabdata/orchestration_utils.py#L418)）は `spreadsheet_id` と `sheet_name` を引数として受け取り、`dataframe` を返します。

> :warning: 対象のシートを、該当する `gCloud SERVICE ACCOUNT` ユーザーのメールアドレスと共有してください（システムセットアップを参照）。

#### Jupyter ノートブックから GSheets への書き込み {#writing-to-gsheets-from-jupyter-notebooks}

`write_to_gsheets`（[関数のソースコード](https://gitlab.com/gitlab-data/gitlab-data-utils/-/blob/master/gitlabdata/orchestration_utils.py#L378)）は `spreadsheet_id`、`sheet_name`、`dataframe` を引数として受け取ります。

> :warning: 対象のシートを、該当する `gCloud SERVICE ACCOUNT` ユーザーのメールアドレスと共有してください（システムセットアップを参照）。

#### システムセットアップ - リモート実行 {#system-set-up---remote-execution}

本番用にはサービスユーザーを用意しています。認証情報は `Data Team Secure Vault` の `GCP Service Account for Exporting to GSheets` に保存されています。

> :warning: 関数を呼び出す前に、対象のシートをサービスアカウントのメールアドレス（`data-team-sheets-sa@gitlab-analysis.iam.gserviceaccount.com`）と共有してください。共有しないと、このアカウントでシートを読み書きできません。

#### システムセットアップ - ローカル／チーム開発 {#system-set-up---local--team-development}

ローカルで開発するには、環境変数 `GSHEETS_SERVICE_ACCOUNT_CREDENTIALS` にチームの `gCloud SERVICE ACCOUNT` の認証情報を設定する必要があります（**環境変数にはファイルのパスではなく、JSON の内容そのものを設定してください。**）

任意のターミナルで次のコマンドを実行して設定できます。`export GSHEETS_SERVICE_ACCOUNT_CREDENTIALS = 'JSON_CREDENTIAL_CONTENTS'`

高いセキュリティ基準を維持し、セキュリティ侵害を防ぐため、各チームは自分たち専用の `gCloud SERVICE ACCOUNT` を申請し、管理する必要があります。

GCP チームは、ユーザー／GCP プロジェクトの作成をサポートできます。[Revenue Strategy and Analytics チームのサービスアカウントを作成するための Issue の例はこちらです](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/20769)。

`gCloud SERVICE ACCOUNT` には `Google Workspace Delegated Admin` 権限が必要です。

> :warning: 関数を呼び出す前に、対象のシートを `gCloud SERVICE ACCOUNT` ユーザーのメールアドレスと共有してください。共有しないと、このアカウントでシートを読み書きできません。

#### 残りの作業 {#remaining-work}

* sales analytics ノートブックのリポジトリ URL を更新する（[Issue へのリンク](https://gitlab.com/gitlab-data/analytics/-/issues/14945)）

## Sales Systems のユースケース: Snowflake API の使用 {#sales-systems-use-case-using-the-snowflake-api}

[Sales Systems](/handbook/sales/field-operations/sales-systems/)チームは、Snowflake に対して 1 日に複数回同じクエリを実行し、そのデータを Salesforce にロードする必要があります。

Data チームは、Sales Analytics チームが手作業でデータをダウンロードして Salesforce にアップロードする手順を自動化できるように、API ユーザーを用意しました。
このユースケースの詳細は、元の Issue [#15456](https://gitlab.com/gitlab-data/analytics/-/issues/15456)で確認できます。

データベースから取得したデータのうち、依頼されたものだけをビューで公開します。Sales Systems チームは Snowflake API を使ってこのビューを直接照会します。
この用途専用に Snowflake で `SALES_SYSTEMS_SNOWFLAKE_API_ROLE` というロールを作成し、対象ビューの読み取り権限だけを付与しました。

Snowflake API ユーザーは、Snowflake 公式ドキュメントの[キーペア認証の使用](https://docs.snowflake.com/en/developer-guide/sql-api/authenticating#using-key-pair-authentication)に従って作成しました。認証情報は Data Team Secure Vault に保存しており、Sales Systems チームと共有する予定です。

この用途でユーザーとロールを作成する手順を [Snowflake API ユーザーの手順書](https://gitlab.com/gitlab-data/runbooks/-/tree/main/snowflake_api_user)にまとめました。

## 例外 {#exceptions}

この標準への例外は、情報セキュリティポリシー例外管理プロセスに従って追跡されます。

## 参考文献 {#references}

プラットフォーム [インフラストラクチャ](/handbook/enterprise-data/platform/infrastructure/)
