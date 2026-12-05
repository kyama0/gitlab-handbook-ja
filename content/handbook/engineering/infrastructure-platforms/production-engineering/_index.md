---
title: "Production Engineering"
description: "マルチテナント SaaS である GitLab.com を支える共有インフラストラクチャとプラットフォームを担当します"
upstream_path: "/handbook/engineering/infrastructure-platforms/production-engineering/"
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T09:36:40+00:00"
translator: codex
stale: false
lastmod: "2026-12-03T20:11:04-08:00"
---

## チーム {#teams}

Production Engineering は、次のチームで構成されています。

1. [Cloud Cost Utilization](./cloud-cost-utilization/)
1. [Fleet Management](./fleet-management/)
1. [Networking](./networking-and-incident-management/)
1. [Incident Management](./networking-and-incident-management/)
1. [Observability](./observability/)
1. [Tenant Controls](./tenant-controls/)

## 作業方法 {#how-we-work}

私たちは GitLab の[運営原則](/handbook/company/operating-principles/)と [Infrastructure Platforms 全体のプロセス](/handbook/engineering/infrastructure-platforms/project-management/)に沿って仕事を進めます。以下に、Production Engineering 特有のプロセスや、私たちの働き方において特に重要なプロセスを示します。

### オペレーティングモデル {#operating-model}

毎四半期、Infrastructure Platforms のエンジニアリングおよびプロダクトリーダーが[オペレーティングモデルエピック](https://gitlab.com/groups/gitlab-operating-model/-/epics?label_name%5B%5D=Owner%3A%3AInfrastructure%20Platforms)を設定します。これらは、その四半期に達成が必要な目標を表します。

Production Engineering のリーダーが、それらの目標をサポートするためにその四半期にコミットするエピックを提供します。チームのエピックはこれらのオペレーティングモデルエピックに[リンク](https://docs.gitlab.com/user/group/epics/linked_epics/)されます。

プロジェクト上でリンクされたエピックを参照することで、それが部門や会社の目標にどのように結びついているかを確認できます。

### ロードマップ {#roadmaps}

四半期目標に何を貢献できるかを把握するため、チームごとに事前にロードマップを準備します。各四半期の終わりに向けて、EM はロードマップレビューセッションを設定し、重要なプロジェクトについて合意します。グループ内のすべての EM が一緒にロードマップをレビューし、チーム間の依存関係とキャパシティのニーズを検討します。

Production Engineering のリーダーがこれらのプロジェクトを Infrastructure Platforms のエンジニアリングおよびプロダクトリーダーに提案し、四半期開始前に追加または削除すべき作業を明確にします。

### エピック構造 {#epic-structure}

Production Engineering には[トップレベルエピック](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/1443)があります。このエピックはすべてのチームのトップレベルエピックを参照しています。

各エンジニアリングマネージャーはトップレベルエピックを維持し、毎週のグループレビューに使用できるようにします。チームのトップレベルエピックには、チームが行っているすべての作業が表示されます。

#### プロジェクトエピック {#project-epics}

1. 進行中の各プロジェクトはチームのトップレベルエピックにリンクされたエピックです。
2. プロジェクトエピックには DRI が割り当てられます。
3. DRI は毎週のグループレビューに間に合うようにプロジェクトのステータスを更新する責任があります。

#### 非プロジェクトエピック - KTLO と受信リクエスト {#non-project-epics---ktlo-and-incoming-requests}

毎四半期、各チームには KTLO 用のエピックと受信リクエスト用のエピックがあります。これらのエピックは、対応する四半期の Production Engineering エピックに集約され、さらにオペレーティングモデルエピックにリンクされます。

各四半期の終わりに、EM はクロージングサマリーで非プロジェクト作業をまとめます。

**KTLO とは何ですか？**

KTLO は「keeping the lights on（ライトをつけ続ける）」を意味します。これはシステムを可用性が高く、パフォーマンスが良く、信頼性が高く、セキュアに保つために行う必要がある作業です。
大きな KTLO が見込まれる場合は、計画を立ててプロジェクトに変えます。これらのプロジェクトには `KTLO` ラベルを使用します。
作業する小規模な KTLO アイテムは、そのチームの四半期 KTLO エピックにリンクする必要があります。

**受信リクエストとは何ですか？**

受信リクエストとは、他のチームから私たちに依頼される作業のことです。私たちが特定のサービスを所有しているか、特定の知識を持っているため依頼されます。
作業する受信リクエストは、そのチームの四半期受信リクエストエピックにリンクする必要があります。

**別の作業をしている場合は...**

おそらく KTLO エピックに追加できますが、確信が持てない場合はマネージャーに作業のアロケーション方法について確認してください。

### インシデントへの関与 {#engagement-with-incidents}

Production Engineering チームのメンバーは、インシデントの解決に役立つ専門知識を持っていることがよくあります。また、一部のメンバーはオンコールローテーションの一員である SRE でもあります。インシデントへの貢献については、以下のガイドラインに従います。

機能開発チームは、最初のコミットから本番環境での安定稼働まで、オンコールを含めて自分たちのサービスに責任を持ちます。そのため、インシデントで影響を受けたサービスの担当チームが、そのサービスの技術対応を主導します。Production Engineering は、自分たちが所有する共有インフラストラクチャやプラットフォームサービスに対応し、サービスチームが対応できない場合は代わりに対応し、支援が必要な場合はエスカレーションを受けます。また、インシデントから学んだことを自動化、ツール、信頼性を高めるための実践に反映し、各チームが担当サービスをより効果的に運用できるようにします。

オンコール SRE の場合:

* [EOC の通常のインシデント管理手順](/handbook/engineering/infrastructure-platforms/incident-management/#engineer-on-call-eoc-responsibilities)に従ってください
* シフト終了時に、進行中のインシデントや是正措置がある場合は、残りの作業の優先順位付けを支援する EM に知らせてください

Incident Manager の場合:

* [IM の通常のインシデント管理手順](/handbook/engineering/infrastructure-platforms/incident-management/#incident-manager-on-call-imoc-responsibilities)に従ってください
* ハンドオーバーは通常通りに行いますが、まだ作業中のアクティブなインシデントがある場合は EM に知らせてください

インシデント発生時に EOC でも Incident Manager でもない場合:

* S1 インシデントの場合
  * 優先事項は GitLab.com を稼働させ、安定した状態に戻すことであり、プロジェクト作業より優先されます
  * システムが安定したら、根本原因の特定と是正措置の作成に貢献してください
  * IM または Infrastructure EM が是正措置を委任します
  * S1 から生じた作業の優先順位付けについては Production Engineering EM と協力してください
* その他すべてのインシデントの場合
  * インシデントに呼び出された場合は、影響を受けたサービスの担当チームが問題を解決できるよう支援することを優先してください
  * 他チームが所有するサービスでは、そのチームに対応を任せたまま助言し、アクセス権やインフラストラクチャの変更などに関する障害を取り除いて、できるだけ早くプロジェクト作業に戻ってください
  * Production Engineering が所有するインフラストラクチャやプラットフォームサービスでは、私たちが担当チームとして対応を主導します

対応を引き取らずに助言するのは、私たちのプロジェクト作業が将来の大規模な S1 インシデントの発生を防ぐためです。
他チームのサービスで起きた多くのインシデントに参加して自ら解決しようとすると、プロジェクト作業が遅れ、将来の S1 インシデントのリスクが高まります。
この方針は、SRE がどこに時間を使えば最も効果が上がるかも踏まえています。インフラストラクチャ、自動化、信頼性エンジニアリング、そしてプロダクトチームが担当サービスを効果的に運用できるようにするための実践です。
