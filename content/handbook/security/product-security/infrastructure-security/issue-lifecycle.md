---
title: InfraSec Issue ライフサイクル
description: このページでは、InfraSec の Issue を作成からクローズまで管理するための構造化されたプロセスを概説します。Issue のトリアージ、優先順位付け、バックログのチェック、クローズなどの明確なステージを含み、体系的なラベル付けとワークフローを通じて効率的なトラッキング、タイムリーな解決、説明責任を確保します
upstream_path: /handbook/security/product-security/infrastructure-security/issue-lifecycle/
upstream_sha: "01f835f06db20910292a19bbc4a918173612b28d"
translated_at: "2026-12-14T21:07:15+00:00"
translator: claude
stale: false
lastmod: "2026-12-14T11:22:13+13:00"
---

Issue を作成からクローズまで管理することは、それらが体系的に対処されることを保証する基本的なプロセスです。Issue のライフサイクルは通常、チームメンバーまたは利害関係者が Issue を作成し、解決すべき問題、機能拡張、またはタスクを詳述するときに始まります。Issue は、解決またはクローズされる前に、トリアージや進行中などのさまざまなステージを経て進行します。このワークフローにより、作業の透明な追跡、チームメンバー間の説明責任、ソリューション提供への構造化されたアプローチが可能になります。各ステージは、Issue が効率的に処理され、コラボレーションが促進され、すべての懸念事項に時間どおりに対処されることを保証する上で重要です。

## 依頼のラベル {#request-labels}

他のチームからの依頼には、追加のラベルをいくつか付けます。私たちが自ら始めた作業にも、`~"InfraSecIntake::Internal"` を付けたら同じようにラベルを付けます。これらのラベルは、受け付けた作業の種類とその受付経路を示します。wiz-tracker の `Maintenance` Issue など、受付経路のラベルがない BAU の Issue には、従来のラベルを引き続き使います。これらのラベルを設けた理由は[依頼ラベルの設計](https://gitlab.com/gitlab-com/gl-security/product-security/infrastructure-security/team-charter/-/blob/main/designs/2026-11_infrasec-request-labels.md)に記載されています。

| ラベル | ラベルが示すもの | 適用するタイミング |
|-------|------------------|------------------|
| `~InfraSecWork::` 依頼の種類：`SecurityReview`、`ProductionReadinessReview`、`ToolSupport`、`AuditEvidence`、`InfraChange`、`OtherRequest`、`OutOfScope` | 依頼の種類 | トリアージ時に付け、後で別の種類の依頼だと分かったら変更します。他のチームまたは SIRT が担当する作業には `OutOfScope` を付け、担当先に案内します |
| `~InfraSecIntake::`：`Template`、`Slack`、`Ping`、`Internal` | 受付経路 | 私たちのチームの Issue にのみ、トリアージ時に付けます。依頼テンプレートから作成した Issue には `Template`、Slack のスレッドから作成した Issue には `Slack`、他のチームのアイテムで受けた依頼のために別途作成した Issue には `Ping`、私たちが自ら始めた作業には `Internal` を付けます |
| `~InfraSecAsk::`：`Pinged`、`Acknowledged`、`Done`、`Converted` | 他のチームの Issue または MR で私たちが担当する作業の進捗 | 他のチームのアイテムにのみ付けます。ステータスはそのチームが管理します。依頼を受けたら `Pinged`（通知が自動化されるまでは手動で設定）、返答したら `Acknowledged`、担当分が完了したら `Done`、作業を InfraSec の Issue に移したら `Converted` を付けます。`Done` と `Converted` はアイテムに残します。`Done` と `OutOfScope` が両方付いていれば、私たちの担当外です |
| `~InfraSecRec::`：`Control`、`Process` | 推奨する変更の種類 | レビューで見つかった指摘を担当チームに引き渡す際、指摘ごとに付けます |
| `~infrasec-agent:<agent>` と `~InfraSecAutonomous` | 対応したエージェントと、人の関与なしでアイテムを解決したかどうか | 各エージェントのリリース前にラベルを作成し、エージェント自身が付けます。手動では付けないでください |

`InfraSecWork::` は依頼の内容を示します。FedRAMP などのプログラムや、計画的に取り組む規模に発展した依頼は、親エピックで確認できます。依頼には、従来の BAU 用の `InfraSecWork` の値（`Project`、`Maintenance`、`FedRAMP` など）を使わないでください。

他のチームのアイテムで受けた依頼に回答したり、別の担当先に案内したりした場合は、そのアイテムに `InfraSecWork::` の種類と `InfraSecAsk::Done` を付けます。依頼を独立した Issue に切り出す場合は、新しい InfraSec の Issue に種類を付けます。

他のチームのアイテムに付けるのは、`InfraSecWork::`、`InfraSecAsk::`、`InfraSecRec::`、エージェントのラベル、および `InfraSecAutonomous` のみです。`~"Infrastructure Security Team"`、`InfraSecIntake::`、`InfraSecEffort::` は付けないでください。

## Issue ステージ

### ステージ 1: Issue の作成

最初のステップは、InfraSec チームによるレビューのために適切に分類されることを確認することです。

- 最初に、`Division::Security`、`Department::Product Security`、`Team::Infrastructure Security` などの標準ラベルがまだ存在しない場合は適用され、Issue がセキュリティ部門のインフラストラクチャセキュリティチームに関連していることを示します。
- 上記のステップの後、`InfraSec::triage` ラベルが Issue に適用されます。このラベルは、Issue が InfraSec チームの注意とトリアージを必要とすることを同チームに知らせます。
- トリアージプロセス中、InfraSec チームは Issue の優先度、スコープ、インフラストラクチャへの影響を評価します。
- この評価に基づいて、Issue は将来検討するために `InfraSec::backlog` に移動されるか、即座のアクションが必要な場合は「InfraSec::prioritised」としてマークされます。
- この構造化されたアプローチにより、Issue は緊急性とビジネスへの影響に応じて対処されることが保証されます。

### ステージ 2: Issue への対応

- Issue がトリアージ中に `InfraSec::prioritised` としてマークされると、第 2 ステージに移行し、InfraSec チームが積極的に作業を開始します。
- この時点で、Issue は `InfraSec::WIP` ラベルで更新され、チームが問題またはタスクへの対応を開始したことを示します。
- チームはまた、Issue を解決するために必要な労力を見積もります。これは、`InfraSecWork::Large` などの労力見積もりラベルを適用して、関係する作業のサイズと複雑さを示すことで行われます。詳細については、[インフラストラクチャセキュリティ - キャパシティインジケータとワークフロー](/handbook/security/product-security/infrastructure-security/metrics/capacity/#effort-classification)を参照してください。
- この見積もりは、現実的なタイムラインの設定と期待値の調整に役立ちます。

### ステージ 3: バックログチェック

- このステージでは、InfraSec チームは `InfraSec::backlog` の Issue を定期的にレビューし、それらが引き続き関連性があり必要であることを確認します。
- Issue が 6 か月以上バックログにあり、進展がないか、もはや関連性がない場合、潜在的なクローズのためにレビューされます。Issue は `InfraSec::stale` としてタグ付けされ、クローズされない場合はトリアージボットがクローズします。
- Issue がすでに `InfraSec::prioritised` としてマークされているか、ステージ 2 で `InfraSec::WIP` ステージに移動されている場合、このステージは自動的にスキップされます。Issue は積極的に作業されているためです。
- このステップは、クリーンなバックログを維持し、チームの目標に依然として関連する Issue に焦点を当てるのに役立ちます。

### ステージ 4: Issue のクローズ

- 最終ステージでは、InfraSec チームが Issue の作業を完了し、定義された成功基準を満たした後、Issue はクローズの準備が整います。
- チームはまず `InfraSec::WIP` ラベルを削除し、作業が完了したことを示します。
- すべての成功基準と目標が達成されたことを確認した後、Issue は正式にクローズされます。
- このステージは、作業が正常に完了して文書化されたことを保証し、Issue のライフサイクルの終了を示します。

## TriageBot を使用した Issue の処理

これは非常に複雑なワークフローのように見えるかもしれませんが、適切なラベルを設定するのに役立つフレンドリーなボットがあります。InfraSec チームは [GitLab Triage Bot](https://gitlab.com/gitlab-org/ruby/gems/gitlab-triage) を活用して、セキュリティ関連の Issue の初期処理を自動化します。このボットを活用することで、Issue は事前に定義された基準に従って自動的に分類、ラベル付け、割り当てされ、Issue ライフサイクル全体を通じて効率的な優先順位付けと管理が保証されます。

InfraSec のユースケースでのボットの設定は[こちら](https://gitlab.com/gitlab-com/gl-security/product-security/infrastructure-security/automation/infrasec-triage-bot/-/tree/main)で利用できます。

### Issue が作成されたとき

```mermaid
flowchart TD
    A[TriageBot] --> B{Does the issue has 'InfraSec::triage' label?}
    B -->|No| C(Apply the 'InfraSec::triage' label)
    A --> D{Does the issue has standard labels such as `Division::Security`,`Department::Product Security`, and `Team::Infrastructure Security`?}
    D --> |No| E(Apply the standard labels)
    D --> |Yes| F{Is the issue assigned to anyone?}
    F --> |No| G(Tag Infrasec team and ask them to review the issue)
```

### Issue クローズチェック

```mermaid
flowchart TD
    A[TriageBot] --> B{Does the issue has 'InfraSec::backlog' label?}
    B --> C{Is the issue older than 3 months?}
    C --> |Yes| D{Tag assignee and comment if the isue is still relevant}
    B --> E{Is the issue older than 6 months?}
    E --> |Yes| F(Add the label 'InfraSec::stale' to the issue)
    F --> |Yes| G(Tag assignee and inform of the 'InfraSec::stale' label)

    A --> H{Does the issue has 'InfraSec::stale' label?}
    H --> |Yes| I(Close the issue)

    A --> J{Does the issue has 'InfraSec::WIP' label?}
    J --> |Yes| K{Is the issue closed?}
    K --> |No| L(Continue to the next chart)
    K --> |Yes| M(Remove the 'InfraSec::WIP' label)
```

### WIP Issue チェック

```mermaid
flowchart TD
    I[TriageBot] --> A{Is the issue open and has 'InfraSec::WIP' label?}
    A --> |No| B{Does the issue has a due date?}
    B --> |No| C(Tag assignee and comment that issue is missing the due date)

    A --> |No| D{Does the issue has weightage assigned?}
    D --> |No| E(Tag assignee and comment that the issue is missing the Efforts scoping label)

    A --> |No| F{Does the issue has a description?}
    F --> |No| G(Tag assignee and comment that issue is missing the description)
```
