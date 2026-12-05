---
title: 内部アナリティクスインフラストラクチャ
description: "内部アナリティクスシステムのアーキテクチャ"
upstream_path: /handbook/engineering/gitlab-brain/event-platform/analytics-instrumentation/infrastructure/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
lastmod: "2026-12-04T18:49:25+01:00"
translated_at: "2026-12-05T08:13:59+00:00"
translator: claude
stale: false
---

## Service Ping {#service-ping}

[ドキュメント](https://docs.gitlab.com/ee/development/internal_analytics/service_ping/)では、Service Ping の目的についての概要を確認できます。

Service Ping を収集するプロセスには、5 つの独立したシステムが関与しています。
Analytics Instrumentation チームが管理する 3 つのシステムは次のとおりです。

- Service Ping ペイロードを生成・送信する GitLab インスタンス
- Service Ping ペイロードを受信・保存する [version.gitlab.com](https://gitlab.com/gitlab-org/gitlab-services/version.gitlab.com)
- version.gitlab.com が抽出した Service Ping ペイロードの格納先となる AWS S3 バケット

Data チームが管理する 2 つのシステムは次のとおりです。

- Service Ping ペイロードへのアクセスを提供するデータウェアハウス Snowflake
- GitLab.com から Service Ping を収集するために使用する Airflow。GitLab.com はデータ量が多いため、唯一 Service Ping を自動送信しないインスタンスです

```mermaid
flowchart LR
    subgraph ainst[Analytics Instrumentation Responsibility]
        subgraph instances[GitLab Instances]
            sm[Self-Managed]
            ded[Dedicated]
            com[Gitlab.com]
        end
        version[version.gitlab.com]
        s3[\Amazon S3 Bucket/]
    end
    subgraph data[Data Team Responsibility]
        airflow[/Apache Airflow/]
        snow[\Snowflake Data Warehouse/]
    end

    sm-- once per week -->version
    ded-- once per week -->version
    version-- once per day -->s3
    s3-- once per week -->snow
    airflow-->snow

    airflow<-- once per week -->com


%% Individual node styling. Try the visual editor toolbar for easier styling!
    classDef inst color:#FFFFFF, fill:#554488, stroke:#554488
    class sm,ded,com inst
    classDef version color:#FFFFFF, fill:#fc6d26, stroke:#fc6d26
    class version version
    classDef responsibility stroke-width:2px,stroke-dasharray: 5 5
    class data,ainst Responsibility
```

## Snowplow {#snowplow}

Snowplow イベントは、GitLab SaaS や [customers.gitlab.com](https://gitlab.com/gitlab-org/customers-gitlab-com)、[AI gateway](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist)などの他プロジェクトから送信され、GitLab が管理する AWS パイプラインを通過します。

Self-Managed インスタンスは、必要に応じて GitLab が管理しないカスタム Snowplow コレクターにレポートするよう[設定できます](https://docs.gitlab.com/ee/development/internal_analytics/internal_event_instrumentation/local_setup_and_debugging.html#remote-event-collector)。

### AWS パイプライン内のイベントフロー {#event-flow-in-the-aws-pipeline}

すべてのイベントは、コレクター、エンリッチャー、仮名化用の Lambda 関数を通過します。その後、イベントは S3 ストレージに書き出され、Snowflake データウェアハウスから取得できるようになります。

インフラストラクチャのデプロイと管理は、現在の [Terraform リポジトリ](https://gitlab.com/gitlab-com/gl-infra/config-mgmt/-/tree/master/environments/aws-snowplow)で Terraform を使用して自動化されています。

```mermaid
graph LR
    GL[GitLab.com]
    subgraph aws-cloud[AWS]
        subgraph ec2
            COL[Collector]
            ENR[Enricher]
        end
        subgraph kinesis
            KRGE[snowplow-raw-good]
            KRBE[snowplow-raw-bad]
            KEGE[snowplow-enriched-good]
            KEBE[snowplow-enriched-bad]
        end
        subgraph Lambda
            PSRB[pseudonymization]
            PSEG[pseudonymization]
            PSEB[pseudonymization]
        end
        subgraph S3
           S3RBE[S3 raw-bad]
           S3EGE[S3 output]
           S3EBE[S3 enriched-bad]
        end
    end
    SNWF[(Data warehouse)]

    GL-->COL
    COL-->KRGE
    COL-->KRBE
    KRGE-->ENR
    ENR-->KEGE
    ENR-->KEBE
    KRBE-->PSRB
    KEGE-->PSEG
    KEBE-->PSEB
    PSRB-->S3RBE
    PSEG-->S3EGE
    PSEB-->S3EBE
    S3RBE-->SNWF
    S3EGE-->SNWF
    S3EBE-->SNWF
```

Snowplow の公式ドキュメントと、コレクターとエンリッチャーの仕組みの概要については、 [Snowplow technology 101](https://github.com/snowplow/snowplow/#snowplow-technology-101)をご参照ください。

### 仮名化 {#pseudonymization}

典型的な Snowplow パイプラインとは異なり、エンリッチメント後、GitLab の Snowplow イベントは S3 ストレージに保存される前に、AWS Lambda として実装した[仮名化サービス](https://gitlab.com/gitlab-org/analytics-section/analytics-instrumentation/snowplow-pseudonymization)を通過します。

#### イベントを仮名化する理由 {#why-events-need-to-be-pseudonymized}

GitLab は、ユーザーのプライバシーを保護するため、[コミュニティへの義務](/handbook/product/product-processes/analytics-instrumentation-guide/service-usage-data-commitment/)と[法的規制](/handbook/legal/privacy/customer-product-usage-information/)に従う必要があります。

GitLab はビジネス上の意思決定に役立つ洞察を提供する必要があり、また異なるユーザーの行動パターンをより深く理解する必要があります。
仮名化プロセスは、これら 2 つの要件の間の妥協点を見つける助けとなります。

仮名化は Snowplow イベント内の個人を特定できる情報を不可逆的な方法で処理し、
同じ入力には常に同じ出力を返しつつ、元の入力との関係を隠します。

#### イベントの仮名化方法 {#how-events-are-pseudonymized}

仮名化は、デフォルトでプライバシーを保護する許可リストを使用します。そのため、
Snowplow イベントの一部として受信された各属性は、その属性が許可された例外でない限り仮名化されます。

仮名化は HMAC-SHA256 鍵付きハッシュアルゴリズムを使用して行われます。
各属性は秘密のソルトと組み合わせられ、識別可能な情報をすべて仮名に置き換えます。

### S3 バケットデータレイクから Snowflake へ {#s3-bucket-data-lake-to-snowflake}

データが Snowflake データウェアハウスにどのように取り込まれるかについては、[Data チームの Snowplow 概要](/handbook/enterprise-data/platform/snowplow/)を参照してください。
