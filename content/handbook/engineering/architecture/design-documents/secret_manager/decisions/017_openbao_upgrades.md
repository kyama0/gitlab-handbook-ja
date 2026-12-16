---
title: 'GitLab Secrets Manager ADR 017：順序を指定したローリングアップデートで OpenBao をアップグレードする'
description: 'OpenBao が Pod の削除コストを設定すると、Kubernetes はスタンバイを先に、アクティブ Pod を最後に削除します。デフォルトは Recreate のままで、管理者がローリングアップデートを選択できます。'
owning-stage: "~devops::security platform"
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/secret_manager/decisions/017_openbao_upgrades/
upstream_sha: 60db84426cd8c717ff0748c78a8b0da9058ab5f0
lastmod: 2026-12-16T15:09:45+01:00
translated_at: "2026-12-16T21:16:22+00:00"
translator: codex
stale: false
---

## 背景 {#context}

GitLab Secrets Manager は OpenBao を Kubernetes の `Deployment` として実行し、PostgreSQL ストレージバックエンドを高可用性（HA）モードで使用します。1 つの Pod がアクティブになってリクエストを処理し、残りの Pod はスタンバイになります。

OpenBao の Helm チャートと Runway 上の GitLab.com のデプロイは、いずれも `Recreate` 戦略を使用します。ロールアウトのたびにすべての Pod を停止してから新しい Pod を起動するため、新しい Pod がアクティブになるまでシークレットを読み取れません。これは OpenBao のアップグレード時だけでなく、設定変更やチャートのアップグレードなど、Pod の仕様が変わるたびに起こります。Self-Managed を利用するお客様は、Kubernetes 上の他の GitLab コンポーネントと同様に、ダウンタイムなしでアップグレードできることを期待しています。

`Recreate` を使っているのは、新しいバージョンがストレージを変更した後に古いノードがアクティブになるのを、OpenBao が防げないためです。OpenBao には前方互換性がありません。[HA 構成のアップグレード手順](https://openbao.org/docs/guides/upgrade/ha/)では、スタンバイを先に、アクティブノードを最後にアップグレードしてこの問題を回避します。

通常の `RollingUpdate` ではこの手順を守れません。Kubernetes はどの Pod がアクティブかを把握していないため、アクティブ Pod を早い段階で削除する場合があります。その結果、次の 2 つの問題が生じます。

- **フェイルオーバーの連続発生：** アクティブ Pod からスタンバイに切り替わっても、そのスタンバイが直後に削除されると、再度フェイルオーバーが発生します。フェイルオーバーのたびにサービスが中断します。
- **古いバージョンへのフェイルオーバー：** 新しいバージョンの Pod がアクティブになってデータを移行した後、まだ古いバージョンで動作している Pod に切り替わる場合があります。その場合、古いバージョンではパニックが発生したり、リクエストを処理できなかったり、データを誤って読み取ったりする可能性があります。

スケールダウンでも同様です。HPA がスケールダウンを実行したときや、`replicaCount` を減らしたときに、Kubernetes がアクティブ Pod を削除する可能性があります。

制約は次のとおりです。

- チャートは `helm template | kubectl apply` や GitOps ツールで使える必要があるため、Helm フックは使用できません（[openbao#13](https://gitlab.com/gitlab-org/cloud-native/charts/openbao/-/work_items/13)）。アップグレード用のオーケストレーターの開発も避けたいと考えています。
- Runway の Pod には Kubernetes API トークン、Role、`preStop` フックがありません。
- フェイルオーバー後、新しいアクティブノードはシール解除後の処理が完了するまでリクエストを処理できません。データ量が増えるほどこの処理に時間がかかるため、どの戦略でもダウンタイムの短縮には限界があります。

[gitlab-org/gitlab#595721](https://gitlab.com/gitlab-org/gitlab/-/work_items/595721)で選択肢を評価しました。

関連する決定は次のとおりです。

- [ADR-020](020_openbao_deployment_strategy.md)では、ロールアウトごとに `RollingUpdate` と `Recreate` のどちらを使うかを自動で選び、管理者が選択する手間を省きます。
- [ADR-021](021_openbao_leader_election.md)（提案）では、削除コストで対応できないケースに備え、OpenBao のリーダー選出で新しいスタンバイを優先するようにします。

## 決定 {#decision}

### アクティブ Pod を最後に削除する {#delete-the-active-pod-last}

アクティブ Pod の [`controller.kubernetes.io/pod-deletion-cost`](https://kubernetes.io/docs/reference/labels-annotations-taints/#pod-deletion-cost)には、スタンバイよりも大きな値を設定します。Kubernetes は ReplicaSet をスケールダウンするとき、コストの低い Pod から順に削除します。

`RollingUpdate`、`maxSurge: 1`、`maxUnavailable: 0` を設定すると、ロールアウトは次の順序で進みます。

1. 新しい Pod が起動し、シールが解除され、準備完了のスタンバイになります。
1. Kubernetes が古いスタンバイを 1 つ削除します。
1. 古い Pod がアクティブ Pod だけになるまで、手順 1 と 2 を繰り返します。
1. Kubernetes が古いアクティブ Pod を削除します。この Pod がリーダーを退き、新しいバージョンのスタンバイが引き継ぎます。

これで、フックやオーケストレーターを使わずに HA 構成のアップグレード手順に従えます。新しいバージョンの Pod がアクティブになる時点で、フェイルオーバー先になり得る古い Pod は残っていません。

HPA によるスケールダウンでも、`replicaCount` の引き下げや `kubectl scale` でも、同じ順序で Pod を削除するため、アクティブ Pod が残ります。

### OpenBao が削除コストを設定する {#openbao-sets-the-deletion-cost}

OpenBao の [Kubernetes サービス登録](https://openbao.org/docs/configuration/service-registration/kubernetes/)は、各 Pod にアノテーションを設定します。アクティブ Pod の値は `1`、スタンバイの値は `0` です。既存の `openbao-active` ラベルを設定する JSON Patch にこのアノテーションを含めるため、ポーリングなしでアノテーションとラベルが同時に変わります。

この変更は GitLab の OpenBao ビルドにパッチとして組み込み、アップストリームにも提案します。アップストリームではおそらくオプトインになります。そのオプションが採用されたら、同じリリースでチャートから有効にします。有効になっていることはチャートの単体テストで確認します。

### `RollingUpdate` は管理者が選択する {#rollingupdate-is-opt-in}

チャートに `strategy.type: Recreate | RollingUpdate` を追加します。デフォルトは引き続き `Recreate` です。`RollingUpdate` では `maxSurge: 1` と `maxUnavailable: 0` を使用します。

管理者は、安全であることを確認できたロールアウトで `RollingUpdate` を選択します。次のすべての条件を満たせば安全です。

- **実行中の Pod に削除コストが設定されていること。** つまり、削除コストを設定する OpenBao ビルドが稼働している必要があります。Kubernetes が読み取るのは削除対象の古い Pod のアノテーションです。そのため、削除コストを設定するビルドへの初回のロールアウトでは、削除順序を制御できません。
- **途中で止まったロールアウトがないこと。** つまり、実行中のすべての Pod が同じ ReplicaSet に属している必要があります。削除コストが順序を決めるのは、1 つの ReplicaSet 内だけです。古い ReplicaSet が 2 つあると、Kubernetes はアクティブ Pod も含めて最も古い ReplicaSet から先にスケールダウンします。
- **OpenBao のダウングレードではないこと。**
- **途中のどの OpenBao バージョンでも、古いバージョンで読み取れなくなるようなストレージ移行を行わないこと。** リリースノートで確認します。アップグレードで飛ばすバージョンも対象です。

OpenBao のバージョンを変えない設定変更とチャートのアップグレードは、最後の 2 つの条件を満たします。

ローリングアップデートを選ぶ管理者はこれらの条件を自分で確認し、条件を満たさないロールアウトの前に `Recreate` に戻します。`helm rollback` はロールバック先のリリースの戦略を再適用します。

[ADR-020](020_openbao_deployment_strategy.md)では、Helm がチャートをレンダリングするときにこれらの条件を確認する戦略を追加します。

チャートは `Recreate` を出力するとき、`rollingUpdate: null` も出力します。こうしないと、Helm がマージした後も稼働中のオブジェクトの `rollingUpdate` のデフォルト値が残り、API に拒否される場合があります。

### Runway {#runway}

Runway 上の GitLab.com サービスでは `Recreate` を使い続けます。Runway の Pod は Kubernetes API を呼び出せないため、削除コストを設定できません。アクティブ Pod のシャットダウンを遅らせるラッパースクリプトなら現在の Runway でも使えますが、短縮できるのは Pod の起動時間だけです。サービスの中断時間に占める割合はシール解除後の処理の方が大きいため、[OpenBao の引き継ぎの高速化](https://gitlab.com/groups/gitlab-org/-/work_items/24210)に注力します。

Runway が削除コストまたは Pod の世代を OpenBao に渡せるようになった段階で、別の ADR で Runway を取り上げます。

### 検証 {#validation}

削除順序を指定したローリングアップデートを、ローカルの kind クラスターで検証しました。レプリカを 3 つと PostgreSQL を使用し、削除コストはサイドカーで設定しました。各ロールアウト中は、ある Pod からアクティブな Service に 200 ミリ秒ごとにアクセスし、応答を確認しました。以下は 2026 年 11 月にノートパソコンで測定したサンプル値です。本番環境での測定値ではありません。

`v2.5.2-gitlab1` から `v2.6.2-gitlab2` へのアップグレードを含め、6 回のローリングアップデートすべてで削除順序は正しく、新たにアクティブになった Pod は毎回新しいバージョンで動作していました。

| データ | ローリングアップデートでの中断時間 | `Recreate` での中断時間 |
|-|-|-|
| 名前空間なし | 約 1 秒 | 約 4 秒 |
| 名前空間 1,000 個 | 約 5 秒 | 約 8 秒 |
| 名前空間 4,000 個 | 約 14 秒 | 約 16 秒 |

各名前空間には KV マウントと JWT 認証メソッドが 1 つずつありました。

## 影響 {#consequences}

### 利点 {#benefits}

- 管理者は、すべての Pod を停止せずに、設定変更、チャートのアップグレード、互換性のある OpenBao のアップグレードをロールアウトできます。ロールアウトごとに、新しいバージョンの Pod へのフェイルオーバーが 1 回発生します。
- スケールダウン時にアクティブ Pod が残ります。
- チャートは Kubernetes の標準機能だけで OpenBao の HA 構成のアップグレード手順に従えます。フック、オーケストレーター、サイドカーは不要です。
- ローリングアップデートを選択しない管理者には変更はありません。

### トレードオフとリスク {#trade-offs-and-risks}

- **ダウンタイムはゼロにはなりません。** ロールアウトごとにフェイルオーバーが 1 回発生します。新しいアクティブノードがロックを取得し、シール解除後の処理を終えるまでサービスは中断します。データ量が増えるほど、この処理に時間がかかります。`Recreate` と比べ、ローリングアップデートで短縮できるのは Pod の起動時間だけです。引き継ぎの高速化は [OpenBao の起動と昇格にかかる時間を短縮するエピック](https://gitlab.com/groups/gitlab-org/-/work_items/24210)で追跡しています。
- [ADR-020](020_openbao_deployment_strategy.md)を実装するまでは、**管理者がロールアウトごとに判断します。** 判断を誤ると古いバージョンにフェイルオーバーする可能性があります。
- **対象は一度に 1 つの ReplicaSet に限られます。** ロールアウトが途中で止まった後は、削除コストでアクティブ Pod を保護できません。
- **ロールアウト中に予期しない障害が発生すると**、2 回目のフェイルオーバーが起こる可能性があります。途中でアクティブ Pod が故障すると、後で削除される古いスタンバイも含め、どのスタンバイもリーダーに選出され得ます。[ADR-021](021_openbao_leader_election.md)でこの問題に対処します。
- **Pod の退避は対象外です。** ノードをドレインすると、削除コストにかかわらずアクティブ Pod は退避します。ノードのアップグレードには [ADR-021](021_openbao_leader_election.md)で対処します。
- **削除順序の制御はベストエフォートです。** Kubernetes のドキュメントでも Pod の削除コストをそのように説明しています。Kubernetes 1.22 以降、ベータ機能としてデフォルトで有効です。クラスターで `PodDeletionCost` フィーチャーゲートを無効にしている場合、ロールアウトは通常のローリングアップデートとして成功します。
- **ダウンストリームで OpenBao のパッチを維持する必要があります。** アップストリームで採用されるまで維持します。アップストリームでオプトインになった場合、チャートで有効にしないとロールアウトの削除順序を制御できません。
- **ロールアウト中は新旧のバージョンが並行して動作します。** レプリカが 1 つでも、`maxSurge: 1` によって新しい Pod が先に起動するためです。
- **Runway では引き続き `Recreate` を使用するため**、ロールアウトのたびにダウンタイムが発生します。

### 必要な変更 {#required-changes}

- OpenBao：サービス登録時にすべての Pod に `pod-deletion-cost` を設定し、アクティブ Pod の値を高くします。GitLab のビルドにパッチを組み込み、アップストリームにも提案します。
- OpenBao チャート：`strategy.type` を追加し、デフォルトを `Recreate` にします。戦略とサービス登録オプションの単体テストも追加します。
- ドキュメント：`strategy.type` の設定と、`RollingUpdate` で安全にロールアウトできる条件を説明します。

## 検討した代替案 {#alternatives-considered}

### `Recreate` のみを使用する {#keep-recreate-only}

単純で安全ですが、設定変更やチャートのアップグレードを含め、ロールアウトのたびにすべての Pod が停止します。デフォルトとして、また Runway 向けにも維持します。

### Helm フックでアップグレードを制御する {#helm-hooks-that-orchestrate-the-upgrade}

`helm template | kubectl apply` ではフックが実行されないため、チャートでの実装には使えません（[openbao#13](https://gitlab.com/gitlab-org/cloud-native/charts/openbao/-/work_items/13)）。

### レプリカを増やして通常の `RollingUpdate` を使用する {#plain-rollingupdate-with-more-replicas}

レプリカを増やせば、Kubernetes が早い段階でアクティブ Pod を削除する確率は下がります。ただし、その削除も、古いバージョンへのフェイルオーバーも防げません。

### サイドカーで削除コストを設定する {#a-sidecar-that-sets-the-deletion-cost}

サイドカーが自分の Pod をポーリングし、`openbao-active` ラベルに基づいてアノテーションを設定します。変更はチャート内で完結し、検証にもこの方法を使用しました。ただし、各 Pod にコンテナが 1 つ増え、数秒ごとに API リクエストが発生します。アノテーションの反映はラベルより遅くなり、シェルコードの保守も必要です。OpenBao の変更が難しい場合の代替案として残します。

### Runway でラッパースクリプトを使用する {#a-wrapper-script-on-runway}

`maxSurge: 100%` と `maxUnavailable: 0%` を使用し、古いスタンバイがすべて削除されるまで、ラッパースクリプトでアクティブ Pod のシャットダウンを遅らせます。現在の Runway でも使えますが、短縮できるのは Pod の起動時間だけで、退避には効果がありません。現時点では採用しません。

## 参考資料 {#references}

- 調査：[gitlab-org/gitlab#595721](https://gitlab.com/gitlab-org/gitlab/-/work_items/595721)
- [提案：チャートで削除順序を指定するローリングアップデート](https://gitlab.com/gitlab-org/gitlab/-/work_items/595721#note_4191098504)
- [提案：Runway で削除順序を指定するローリングアップデート](https://gitlab.com/gitlab-org/gitlab/-/work_items/595721#note_4191260104)
- [エピック：OpenBao の起動と昇格にかかる時間を短縮する](https://gitlab.com/groups/gitlab-org/-/work_items/24210)
- [OpenBao の HA 構成のアップグレード手順](https://openbao.org/docs/guides/upgrade/ha/)
- [Kubernetes：ReplicaSet のスケーリング](https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/#scaling-a-replicaset)
