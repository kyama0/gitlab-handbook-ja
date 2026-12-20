---
title: "エピックのワークアイテム移行"
description: "エピックからワークアイテムへの移行計画と進捗を管理するステージワーキンググループ"
upstream_path: /handbook/engineering/devops/plan/working-groups/epic-work-items-migration/
upstream_sha: 1e195b58b9f249ff10bd0e705106c320fee86141
translated_at: "2026-05-14T00:00:00Z"
translator: claude
stale: false
lastmod: "2026-04-30T16:57:54+00:00"
---

エピックからワークアイテムへの移行計画と進捗状況

## 属性

| プロパティ | 値 |
|---|---|
| 作成日 | 2023-10-02 |
| 目標終了日 | 2024-07-12 |
| Slack | #s_plan, #f_work-item, #g_product_planning（社内からのみアクセス可能） |
| Google Doc | [アジェンダ](https://docs.google.com/document/d/1Mh0U-cH0n9FqyAPn4_OMMvpTTJm74-WAmz5ewLVOuJM/edit)（社内からのみアクセス可能） |
| エピック | [&9290](https://gitlab.com/groups/gitlab-org/-/epics/9290) |
| 概要とステータス | [終了基準の進捗](#exit-criteria)を参照 |

### 背景

Plan ステージでは、プロダクトのニーズに合わせて拡張しやすい形で Issue、エピック、タスクなどの GitLab 機能を構築するためのプラットフォームとして、[ワークアイテム](https://docs.gitlab.com/ee/architecture/blueprints/work_items/)を開発しています。このワーキンググループは[エピックからワークアイテムへの移行](https://gitlab.com/groups/gitlab-org/-/epics/9290)に注力しており、関与しているメンバー、移行の技術計画、現在の進捗状況、および終了基準について詳しくまとめています。

#### 週次同期ミーティング

ワーキンググループのメンバーは毎週木曜日の 14:30 UTC に同期コールを行い、前回のコール以降に実施したアクションと翌週のステップについて議論しています。ミーティングは録画され、[GitLab Unfiltered YouTube チャンネル](https://www.youtube.com/playlist?list=PL05JrBw4t0KrEtDK8xRruSY5VtQb9DmdX)で一般公開されています。

<iframe width="560" height="315" src="https://www.youtube.com/embed/videoseries?list=PL05JrBw4t0KrEtDK8xRruSY5VtQb9DmdX" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>

### 終了基準 {#exit-criteria}

最新の進捗は [&11777](https://gitlab.com/groups/gitlab-org/-/epics/11777) で追跡されています（毎週月曜日に更新）。

このワーキンググループの終了基準は以下のとおりです。

1. 最新バージョンの GitLab を利用するすべての顧客が、実用可能なエピックのワークアイテムタイプを利用できること。
2. 実装後少なくとも 6 ヶ月間にわたり重大なスケーリングやリソース飽和のリスクを引き起こさず、かつ機能開発の妨げにならないこと。
3. 6 ヶ月以内に技術的負債を解消するための計画が策定されていること。

#### ステージ 1 - エピックとワークアイテム間の機能同等性の達成

| タスク | 進捗 | DRI（グループまたは個人） |
|---|---|---|
| [グループレベルでのワークアイテムのネイティブサポートを追加](https://gitlab.com/groups/gitlab-org/-/epics/8308) | 100% | Project Management |
| [異なるリレーション種別に基づくワークアイテム間の関連付けサポートを追加](https://gitlab.com/groups/gitlab-org/-/epics/7459) | 100% | Product Planning |
| [レガシー Issue をワークアイテムの子として関連付けるサポートを追加](https://gitlab.com/groups/gitlab-org/-/epics/10851) | 100% | Product Planning |
| [Hierarchy ウィジェットでのグループ横断階層のサポートを追加](https://gitlab.com/gitlab-org/gitlab/-/issues/424896) | 100% | Product Planning |
| [ワークアイテムでの開始日・期日の継承サポート](https://gitlab.com/groups/gitlab-org/-/epics/11409) | 100% | [Kassio Borges](https://gitlab.com/kassio) (BE) & [Himanshu Kapoor](https://gitlab.com/himkp) (FE) - Knowledge |
| [Hierarchy ウィジェットでの子アイテム数・ウェイト合計・ヘルスステータスのロールアップ集計](https://gitlab.com/groups/gitlab-org/-/epics/11402) | 100% | Project Management |
| [Ancestor ウィジェットのサポートを追加](https://gitlab.com/groups/gitlab-org/-/epics/9291) | 100% | Product Planning |

#### ステージ 2 - エピックのデータ移行計画

| タスク | 進捗 | DRI（グループまたは個人） |
|---|---|---|
| 移行後のエピックで利用不可となるウィジェットをブロック | 100% | Product Planning |
| データベース内の Epics テーブルと Work Items テーブル間の同期を構築 | 100% | Product Planning |
| エピックとワークアイテム間のウィジェットデータ同期およびエピックのワークアイテム ID 変更への対応を構築 | 100% | Product Planning |
| グループレベルでのワークアイテムエピックの作成機能を導入 | 100% | Product Planning |

#### ステージ 3 - 移行後のロールアウト準備

| タスク | 進捗 |
|---|---|
| [移行後のエピックに対する REST API の相互運用性を確保](https://gitlab.com/groups/gitlab-org/-/epics/10845) | 100% |
| 古い参照が確実にリダイレクトされるよう、移行対象エピックの一意な ID および IID の移行方針を決定 | 100% |
| レガシーエピックの不要になったカラムと実装ロジックのデータベースクリーンアップ | 80% |

### 役割と責任

| ワーキンググループの役割 | ワークストリーム / 担当領域 | 担当者 | 役職 |
|---|---|---|---|
| ファシリテーター & ファンクショナルリード | バックフィル (3) | [Alexandru Croitor](https://gitlab.com/acroitor) | Senior Backend Engineer, Plan:Project Management |
| ファンクショナルリード | Q4 ファシリテーター | [Kushal Pandya](https://gitlab.com/kushalpandya) | Fullstack Engineering Manager, Plan:Product Planning |
| ファンクショナルリード | 機能の同等性 (1) | [Eugenia Grieff](https://gitlab.com/egrieff) | Senior Backend Engineer, Plan:Product Planning |
| ファンクショナルリード | 同期 (2) | [Felipe Artur](https://gitlab.com/felipe_artur) | Senior Backend Engineer, Plan:Optimize |
| ファンクショナルリード | 委譲 (4) | [Nicolas Dular](https://gitlab.com/nicolasdular) | Staff Backend Engineer, Plan:Product Planning |
| ファンクショナルリード | WI エピック向けのレガシーエピック作成 (5) | [Mario Celi](https://gitlab.com/mcelicalderong) | Backend Engineer, Plan:Project Management |
| ファンクショナルリード | 顧客パイロット (6) | [Heinrich Lee Yu](https://gitlab.com/engwan) | Staff Backend Engineer, Plan:Project Management |
| メンバー | | [Kassio Borges](https://gitlab.com/kassioborges) | Staff Backend Engineer, Plan:Knowledge |
| メンバー | | [Himanshu Kapoor](https://gitlab.com/himkp) | Senior Frontend Engineer, Plan:Knowledge |
| メンバー | | [Adam Hegyi](https://gitlab.com/ahegyi) | Staff Backend Engineer, Plan:Optimize |
| メンバー | | [Coung Ngo](https://gitlab.com/cngo) | Senior Frontend Engineer, Plan:Project Management |
| メンバー | | [Florie Guibert](https://gitlab.com/fguibert) | Senior Frontend Engineer, Plan:Product Planning |
| メンバー | | [Rajan Mistry](https://gitlab.com/ramistry) | Frontend Engineer, Plan:Product Planning |
| メンバー | | [Abhilash Kotte](https://gitlab.com/akotte) | Sr Full Stack Engineer, Plan:Product Planning |
| メンバー | | [Donald Cook](https://gitlab.com/donaldcook) | Fullstack Engineering Manager, Plan:Project Management |
| メンバー | | [Gabe Weaver](https://gitlab.com/gweaver) | Senior Product Manager, Plan:Project Management |
| メンバー | | [Amanda Rueda](https://gitlab.com/gweaver) | Senior Product Manager, Plan:Product Planning |
| メンバー | | [Jacki Bauer](https://gitlab.com/jackib) | Product Design Manager, Plan |
