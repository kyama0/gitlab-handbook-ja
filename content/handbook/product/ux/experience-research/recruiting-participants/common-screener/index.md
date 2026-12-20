---
title: "コモンスクリーナー: 複数の調査で効率的にスクリーニングする方法"
description: "GitLab でリサーチ調査の参加者を募集するためのコモンスクリーナー活用アプローチの概要"
upstream_path: /handbook/product/ux/experience-research/recruiting-participants/common-screener/
upstream_sha: 1e195b58b9f249ff10bd0e705106c320fee86141
translated_at: "2026-05-13T12:00:00Z"
translator: claude
stale: false
lastmod: "2026-02-12T13:14:13+00:00"
---

コモンスクリーナー（共通スクリーナー）とは、複数のリサーチ調査にまたがる参加者募集で共通の質問票を使用する手法です。本来なら個別に募集を行う複数のチームが、対象者の見極めに同じ種類の背景質問（普段の業務タスク、業種、企業規模など）を使う場合に活用できます。

特定の調査でコモンスクリーナーを利用する各チームメンバーは、質問ごとに自チームの調査に合った選定条件を設定します。たとえば、ある調査では従業員 100 名未満の企業のユーザーを対象とし、別の調査では 1,000 名以上の企業のユーザーを対象にするといった使い分けが可能です（図 1 を参照）。企業規模に関する同じ共通質問に対して、調査ごとに異なる選定条件を設定する仕組みです。

![コモンスクリーナーの概要図](/images/product/ux/ux-research/recruiting-participants/common-screener/CSfigure1.png)

上の図は、コモンスクリーナーのアプローチによって、同じ質問票から複数の調査へ参加者を振り分け・マッチングできる仕組みを示しています。この例では、単一の調査専用スクリーナーを使っていた場合、従業員 100 名以上の企業に属する回答者は条件外として除外されてしまいますが、コモンスクリーナーであれば別の調査の対象候補としてマッチングできます。各調査が企業規模という共通の質問に対してそれぞれ異なる選定条件を設定しているためです。またこの例では、主な業務タスクを選択してもらう JTBD ベースの質問によって、異なるペルソナに該当する回答者をそれぞれの調査へマッチングすることも可能です。

コモンスクリーナーでは Qualtrics の機能を活用し、共通質問への回答から得られる回答者プロファイルと、各調査の選定条件とを照合します。たとえば、ハンドブックに記載されている JTBD のタスクリストを選択肢にした質問を設けて回答者ごとのペルソナを特定し、そのペルソナを探している調査へとマッチングします。さらに企業規模の質問と組み合わせることで、「異なる企業規模で同じペルソナを探している複数の調査」や「同じ企業規模で異なるペルソナを探している複数の調査」へと回答者を効率よくマッチングできます。

この方式は、早い段階から計画されており、企業規模をはじめ参加者に対して共通の質問項目が多い複数の調査に特に適しています。

### コモンスクリーナーを使うメリット

コモンスクリーナーを活用することで、次の効果が得られます。

- 参加者募集に関わるリソースをチーム間で共同利用できる
- 四半期ごとに DRI が作成・対応しなければならない募集 Issue、謝礼手続き Issue、リサーチスクリーナー、募集告知の件数を削減できる
- ある調査の条件をすべて満たさなかった回答者を、条件が合う別の調査へ案内できる
- 調査ごとの募集作業で発生するコンテキストスイッチ（参加者データベースを何度も検索し直す手間など）を最小限に抑えられる
- 参加者集めに要する労力を減らし（たとえば 1 回の SNS 告知で複数の調査の募集を兼ねられる）、候補者へ送る案内連絡の回数も抑えられる

### コモンスクリーナーの活用事例

Verify チームと Package チームは、2022 年初頭に GitLab におけるコモンスクリーナーの最初のイテレーションに取り組み、1 つのスクリーナーを使って 5 件の問題検証（Problem Validation）調査の参加者を募集できました（詳細は[こちら](https://gitlab.com/gitlab-org/ux-research/-/issues/1808)）。続いて 2022 年後半には、同じスクリーナーを使って問題検証とソリューション検証（Solution Validation）の両方の参加者募集をカバーできるか検証を進めています（詳細は[こちら](https://gitlab.com/gitlab-org/ux-research/-/issues/1894)）。

このパイロット運用では、Verify チームおよび Package チームに関わる以下のユーザーペルソナを対象としています。

- [Presley, Product Designer](/handbook/product/personas/#presley-product-designer)
- [Sasha, Software Developer](/handbook/product/personas/#sasha-software-developer)
- [Devon, DevOps Engineer](/handbook/product/personas/#priyanka-platform-engineer)
- [Sidney, Systems Administrator](/handbook/product/personas/#sidney-systems-administrator)
- [Sam, Security Analyst](/handbook/product/personas/#amy-application-security-engineer)
- [Rachel, Release Manager](/handbook/product/personas/#rachel-release-manager)
- [Alex, Security Operations Engineer](/handbook/product/personas/#alex-security-operations-engineer)

このコモンスクリーナーでは、回答者と各リサーチ調査をマッチングするために、以下のような重要項目に関する質問を設けています。

- 企業規模
- 勤務先企業で導入されている機能（例: Merge Trains）や製品（例: GitLab Dependency Proxy、JFrog Artifactory、Sonatype Nexus）
- 利用している環境（GitLab SaaS か Self-Managed か）および利用中の GitLab 機能（例: マージリクエスト）
- 居住地のタイムゾーン
- 対象ペルソナへの分類に利用できる普段の主な業務タスク

### コモンスクリーナーで使用する質問の例

主な業務タスクに関する質問は、回答内容の違いによって回答者を別々の調査へ的確に振り分けられるため、コモンスクリーナーに適した代表的な質問例です。

また、複数のペルソナにまたがる選択肢の中から普段の業務タスクを選んでもらう形式にすることで、「調査対象に選ばれたい」という心理から実際には担当していない業務まで選んでしまう回答バイアスを抑える効果もあります。タスクベースの質問の具体例は以下のとおりです。

> あなたの主な担当業務に含まれるものをすべて選択してください。
>
> - 効果的でユーザーに寄り添った効率的なユーザー体験のデザインを主導する
> - プロダクトデザインをアプリケーションコードに落とし込む
> - コードのデプロイ、ビルド、リリースを行う
> - 機能実装やバグ修正のためのアプリケーションコードを書く
> - インフラストラクチャと構成の保守・スケーリングを行う
> - チームと連携してセキュリティ修正を実装する、またはセキュリティテストを実行する
> - パイプラインビルドの実行とテストを行う
> - リリースの調整とオーケストレーションを行う
> - セキュリティを強化するためのツールを構築・導入する

表 1: パイロット対象のどのユーザーペルソナに回答者が該当するかを判別するために、ハンドブックから抽出した業務タスクの一覧。

| ユーザーペルソナ | 判別に用いる主な業務タスク |
| ------ | ------ |
| [Presley, Product Designer](/handbook/product/personas/#presley-product-designer) | 効果的でユーザーに寄り添った効率的なユーザー体験のデザインを主導する |
| [Sasha, Software Developer](/handbook/product/personas/#sasha-software-developer) | プロダクトデザインをコードに落とし込む |
| [Devon, DevOps Engineer](/handbook/product/personas/#priyanka-platform-engineer) | コードのデプロイ・ビルド・リリースを行う、パイプライン定義と CI テンプレートを提供する、コードを書いて機能実装やバグ修正を行う |
| [Sidney, Systems Administrator](/handbook/product/personas/#sidney-systems-administrator) | インフラと構成の保守・スケーリングを行う、サーバーを構築してデプロイするか開発者のデプロイ作業を支援する |
| [Sam, Security Analyst](/handbook/product/personas/#amy-application-security-engineer) | チームと連携してセキュリティ修正を実装する、セキュリティテストを実行するか潜在的なセキュリティ上の問題を報告する |
| [Rachel, Release Manager](/handbook/product/personas/#rachel-release-manager) | パイプラインビルドの実行とテストを行う、パイプラインを自動化する、リリース全体にわたってチーム間を調整する |
| [Alex, Security Operations Engineer](/handbook/product/personas/#alex-security-operations-engineer) | セキュリティインシデントに対応する、セキュリティを強化するためのツールを構築・導入する |

### コモンスクリーナーを利用する際の必須要件

コモンスクリーナー方式を利用する際は、以下の 2 点を守る必要があります。

1. コモンスクリーナー経由で参加者を募集する担当者は全員、調整用（コーディネーション）Issue に紐づいた同一の謝礼管理スプレッドシートを使用する必要があります。これにより、複数の調査で同じ参加者に重複して依頼してしまうのを防ぎます。
1. コモンスクリーナーを利用する調査ごとに、個別の参加者募集リクエスト Issue を作成する必要があります。

### コモンスクリーナーを新しく立ち上げる場合の手順

新しいコモンスクリーナーをセットアップしたい PM やデザイナーは、以下の手順で進めてください。

1. コモンスクリーナー調整用 Issue テンプレートを使って、運用調整用の [Issue](https://gitlab.com/gitlab-org/ux-research/-/issues/new#) を作成します。
1. 募集対象としたいターゲットペルソナを特定します。
1. 募集対象とする調査の種類（例: 問題検証）と実施形式（例: 60 分間の Zoom インタビュー）を明確にします。
1. このコモンスクリーナーを一緒に活用できそうな GitLab のプロダクトステージチームを洗い出します。
1. 担当の UXR に声をかけ、たたき台として使えるコモンスクリーナーのテンプレート（Qualtrics 形式またはドキュメント形式）を共有してもらいます。
1. そのテンプレートのコピーを作成します。
1. 参加メンバーが調整案（例: タスク選択肢への新しい業務タスクの追加など）を記入できるよう、コモンスクリーナーの各設問の下にフィードバック記入用の自由記述欄を追加します。
1. 各チームメンバーに Qualtrics アンケート形式でドラフトに回答してもらい、フィードバックを集めます。
1. 寄せられた変更点を反映します。
1. [インセンティブリクエスト](https://gitlab.com/gitlab-org/ux-research/-/blob/master/.gitlab/issue_templates/Incentives%20request.md)を作成し、このコモンスクリーナーから募集する全参加者で共通利用する謝礼管理スプレッドシートの発行を依頼します。
1. 調整用 Issue で担当の UXR または ReOps メンバーにメンションし、新しい共通参加者プールへの募集を開始する準備が整ったことを確認します。

コモンスクリーナーのセットアップが完了したら、続けて以下の手順で運用します。

1. 各調査のリサーチ Issue と参加者募集 Issue を、コモンスクリーナーの調整用 Issue にリンクします。
1. 調査ごとの募集 Issue で ReOps にメンションし、対象候補者の抽出を依頼するとともに、次に利用するメンバーのために新しい候補者が集まるよう追加の募集告知を依頼します（担当の UXR がこれをサポートする場合もあります）。
1. ある調査の案内対象として選ばれた参加者については、UXR または ReOps 担当者がコモンスクリーナー用 Qualtrics データダッシュボードの「study be included in」欄に記録します。一度いずれかの調査で連絡を取った参加者は、以降の調査の募集対象から除外します。参加実績は謝礼管理スプレッドシートで一元管理します。

### 既存のコモンスクリーナーを利用する場合の手順

1. 現在運用中のコモンスクリーナー調整用 Issue（下表を参照）の中から、自分の調査に適したものを見つけます。

   | コモンスクリーナー | 対象となる調査の種類 |
   | ------ | ------ |
   | [Benchmark Loop Stages Common Screener](https://gitlab.com/gitlab-org/ux-research/-/issues/2246) | 60 分・90 分・120 分の Zoom セッション、またはモデレーター付きユーザビリティ調査 |
   | [2023 CI/CD Solution Validation Studies](https://gitlab.com/gitlab-org/ux-research/-/issues/2284) | アンケート、20 分のオンライン・モデレーターなし調査、30 分または 60 分のインタビューもしくはモデレーター付きユーザビリティセッション |
   | [Problem Validation + Foundational Research 2023](https://gitlab.com/gitlab-org/ux-research/-/issues/1894) | 30 分または 60 分の Zoom インタビュー、60 分のインタビュー、30 分または 60 分のタスクベース・モデレーター付きユーザビリティ調査 |

1. 該当するコモンスクリーナー調整用 Issue（上のリンク先）のオーナーにメンションし、以下の情報を伝えます。

   - 参加者を募集したい調査の内容
   - 募集対象のペルソナ
   - 募集開始の希望時期と、集めたい参加者の人数

1. 調整用 Issue のオーナーから「理想の参加者になりきってコモンスクリーナーに回答してほしい」と案内があり、その回答をもとに ReOps チームが候補者リストを絞り込むためのフィルターを作成します。
