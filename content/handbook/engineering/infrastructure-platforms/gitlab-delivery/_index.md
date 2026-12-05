---
title: "GitLab Delivery"
description: "GitLab Delivery ステージは、すべてのプラットフォームとオファリングにわたる GitLab のエンドツーエンドのソフトウェアデリバリーの信頼性、効率性、スピードの向上に注力しています。"
upstream_path: /handbook/engineering/infrastructure-platforms/gitlab-delivery/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T09:42:01+00:00"
translator: codex
stale: false
lastmod: "2026-12-03T20:39:24Z"
---

## ミッション

GitLab Delivery のミッションは、SaaS、Self-Managed、Dedicated のすべてのプラットフォームにわたる GitLab のデリバリー、リリース、デプロイを効率化・最適化することです。私たちはプロセスの信頼性、スケーラビリティ、効率性を高め、カスタマーが GitLab ソリューションをシームレスに採用・デプロイ・スケールできるようにすることを目指しています。ツール、自動化、アーキテクチャのプラクティスを進化させることで、内部チームとカスタマーの両方がより速く多くのことを達成できる、一貫した安全で高品質な体験を提供することにコミットしています。新機能は原則としてモジュール化されたサービスとして開発します。私たちは共有インフラと標準手順を整備し、機能チームが自動ロールバック、段階的なロールアウト、フィーチャーフラグを使って、各自のサービスを独立して 1 日に何度もデプロイできるよう支援します。Self-Managed と Dedicated では、GitLab.com の安定したコードから毎月スナップショットリリースを作成する方式への移行を進めています。

GitLab Delivery ステージのビジョンは [Infrastructure Platforms ディレクションページ](https://about.gitlab.com/direction/saas-platforms/)で定義されています

## ビジョンと方向性

私たちのビジョンと方向性は、他のプロダクトディレクションページと合わせて[こちら](https://about.gitlab.com/direction/saas-platforms/)に記載されています。

## ロードマップ

ステージのロードマップは [GitLab Delivery ステージのエピック](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/1451)で追跡しています。現在のテーマは次のとおりです。

- 機能チームが標準手順に沿って独立してリリースできるようにする、モジュール化されたサービスのセルフサービスデプロイ
- 自動ロールバックと段階的なデリバリー
- Self-Managed と Dedicated の月次スナップショットリリース用ツール

## トップレベルの責任

GitLab Delivery ステージは、高品質なソフトウェアのシームレスで信頼性の高い効率的なデリバリーを確保する責任を担います。私たちはワークフローの最適化、コラボレーションの実現、カスタマーのニーズを満たすための継続的な改善の推進に注力しています。

## チーム {#teams}

GitLab Delivery ステージは以下のチームで構成されています:

- [Build](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/)
- [Release & Deploy](/handbook/engineering/infrastructure-platforms/gitlab-delivery/delivery/)

<!-- to add links to single teams pages -->

## パフォーマンス指標

私たちは[Delivery チームのメトリクスページ](/handbook/engineering/infrastructure-platforms/gitlab-delivery/delivery/metrics/)で指標を公開しています。次の指標が含まれます。

- 本番環境への反映にかかる平均時間（MTTP）
- デプロイの SLO
- デプロイ頻度
- 変更の失敗率とロールバック率
- サイクルタイム
- 採用された変更 1 件あたりのコスト

## 私たちが価値観をどのように体現しているか

Delivery ステージは、日々の業務を通じて私たちの CREDIT 価値観を体現するよう努めています。以下にいくつかの例を示します:

- 心理的安全性: Delivery ステージのすべてのメンバーが自分らしく仕事に臨めるよう努めています。フィードバックループをできるだけ短く保つよう最善を尽くしています。
- 成果の祝賀: チームの努力に対して公に感謝を表す機会を作っています。デモであれ #thanks チャンネルの数行の投稿であれ、チームの貢献に対する感謝が伝わるようにしたいと考えています。

## オンコール業務

- GitLab.com のモノリスの Release Manager を担当（自動デプロイ、月次リリース、パッチリリース）
- 共有のデプロイパイプラインとツールを対象に、ビルドおよびデプロイパイプラインの DRI を担当

機能チームは、自分たちがデプロイするモジュール化されたサービスのオンコールを担当します。Delivery は、それらのチームがデプロイに使う共有パイプラインとツールを担当します。

## プロジェクト管理

GitLab Delivery ステージには、すべてのグループのロードマップと進行中のプロジェクトを単一のビューで収集する[エントリレベルエピック](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/1451)があります。このエピックは週次の Grand Review にも使用されます。

### Issue ボード

各作業エピックには Issue ボードが付随する必要があります。Issue ボードはプロジェクトの具体的なニーズに合わせて調整する必要がありますが、最低限ワークフロー図に示されたワークフローラベルを含める必要があります。

<!-- ### ラベル -->

<!-- ラベルの説明 -->

<!-- #### ワークフロー -->

<!-- #### 優先度ラベル -->

<!-- 優先度ラベルの説明 -->

<!-- #### その他のラベル -->

## GitLab Delivery AMA とデモ

AMA とデモの日程が決まり次第、このページでお知らせします。

## 歴史

GitLab Delivery ステージには [Build](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/)、[Release & Deploy](/handbook/engineering/infrastructure-platforms/gitlab-delivery/delivery/)、[Runway](/handbook/engineering/infrastructure-platforms/gitlab-delivery/runway/) が集まっています。

<!-- Add here how the Stage came into existence -->
