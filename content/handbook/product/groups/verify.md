---
title: "Verify プロダクトグループ"
description: "Verify Product Group は、情報共有と情報の見つけやすさを高め、非同期コミュニケーションを基本とする文化を推進することを目指しています。"
upstream_path: /handbook/product/groups/verify/
upstream_sha: 52419353ea755a1ac823553385f8636ff2fcde17
lastmod: "2026-10-30T14:17:26-04:00"
translated_at: "2026-11-01T06:39:33+00:00"
translator: claude
stale: false
---

### Verify {#verify}

<figure class="video_container">
  <iframe src="https://www.youtube.com/embed/9iF9zWAxdH0" frameborder="0" allowfullscreen="true"> </iframe>
</figure>

### このページの目的 {#intent-of-this-page}

Verify Product Group は、情報共有と情報の見つけやすさを高め、非同期コミュニケーションを基本とする文化を推進することを目指しています。このハンドブックページは、私たちのチームのプロセスを紹介する場であると同時に、振り返り（レトロスペクティブ）に向けてチームメンバー同士がプロセスについて率直に議論するきっかけをつくる場としても活用します。

### 連絡先 {#where-can-i-reach-you}

Slack: #s_verify

GitLab プロジェクト: [Verify](https://gitlab.com/gitlab-org/verify-stage)

Verify の各チーム:

- [Verify:Pipeline Execution](/handbook/engineering/devops/verify/pipeline-execution/)
- [Verify:Pipeline Authoring](/handbook/engineering/devops/verify/pipeline-authoring/)
- [Verify:Runner](/handbook/engineering/devops/runner/)
- [Sec:Secrets Manager](/handbook/engineering/development/sec/security-platform/secrets-manager/)

### 担当領域・取り組み内容 {#what-do-yall-do}

このプロダクトグループの目的は、[Verify ステージの方向性（Direction）](https://about.gitlab.com/direction/ops/#verify)にまとめられています。具体的には、パイプライン全体の体験、`.gitlab-ci.yml` ファイルの作成・オーサリング、パイプライン内でのジョブ実行、CI/CD における各種テスト機能などを幅広く扱っています（これらに限定されません）。

![Verify バナー](/images/product/groups/verify_groups_banner.jpg)

#### Continuous Integration と Runner の境界（オーナーシップ／DRI） {#continuous-integration-and-runner-boundaries-ownershipdris}

Continuous Integration と Runner の機能は互いに密接に依存していますが（Runner は CI ジョブを実行するビルドエージェントです）、Verify ステージ内のカテゴリとしてはそれぞれ独立した機能領域を構成しています。そのため、上位カテゴリの枠組みだけではきれいに切り分けにくい機能について、どのチームや Product Manager が DRI を担うのか判断しづらいケースがあります。このセクションでは、そうした責任範囲の境界を明確にします。

GitLab では責任分担の明確化に [DACI](/handbook/people-group/directly-responsible-individuals/#dri-accountable-consulted-informed-daci) を用いており、原則として誰もが Consulted（相談先）および Informed（共有先）になり得ますが、その中でも必ず事前に相談すべき重要なチームメンバーを明確にするため、以下の表に相談必須のメンバーを明記しています。

意思決定のオーナーシップおよび関係メンバーへの連絡・相談の責任は引き続き記載の DRI が持ちますが、「相談必須（Must be consulted）」の対象者を明示しておくことで、DRI の Product Manager と組んでいるコアエンジニアリングチーム外のメンバーを巻き込む必要がある場合にも、誰に相談すべきか迷わずに済みます。

| カテゴリ | コードベース | 説明 | PM DRI | EM DRI | 相談必須 |
| ------ | ------ | ------ | ------ | ------ | ------ |
| Runner Core | runner | 各種コンピュートプラットフォームおよびアーキテクチャ上で Self-Managed の顧客が利用するコア Runner コードベース（Runner バイナリ、Docker イメージ）の機能開発 | Runner PM - Darren Eastman | Runner EM - Nicole Williams | N/A |
| Runners Fleet | RAILS | GitLab UI 上での Runner の設定、利用、管理に関する機能開発。 | Runner PM - Darren Eastman | Runner EM - Nicole Williams | tbd |
| Runner SaaS | autoscaler | SaaS Runner（Linux、Windows、macOS）および GitLab 社内向け Runner フリート | Runner PM - Gabriel Engel | Runner EM - Nicole Williams | Infrastructure Mgr. - David Smith |
| SaaS Runner のコンピュート時間管理 | RAILS | SaaS Runner に関する GitLab SaaS 顧客向けのコンピュート時間設定の変更。 | SaaS runners PM Gabriel Engel | Runner EM - Nicole Williams | N/A |
| CI パイプラインの実行とパフォーマンス | RAILS | GitLab UI 上でパイプラインを実行またはトリガーするための機能。 | CI PM | CI EM - Cheryl Li | N/A |
| CI/CD のキューイング（GitLab SaaS および Self-Managed） | RAILS | CI ジョブのキューイングアーキテクチャ。 | Pipeline Execution PM | Lead engineers: Kamil Trzciński , Grzegorz Bizon, Stan Hu | |
| CI/CD フェアスケジューリング（GitLab SaaS） | RAILS | CI ジョブのフェアスケジューリングのアーキテクチャと設定。 | Pipeline Execution PM | Lead engineers: Kamil Trzciński , Grzegorz Bizon, Stan Hu | |

### ワークフロー {#workflow}

マイルストーンおよび [GitLab のプロダクト開発フロー](/handbook/product-development/how-we-work/product-development-flow/)に沿いながら、カンバン方式で開発を進めています。

### 部門横断のパートナーシップ {#cross-functional-partnership}

私たちは他チームと頻繁に協働しており、連携のあり方を常により良くしていきたいと考えています。この対話に加わりたい方は、ぜひ Slack の #s_verify チャンネルで声をかけてください！

#### Product Marketing との連携 {#product-marketing-enagement}

私たちは [Product Marketing Management](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/core-product-marketing/) と非常に緊密に連携しています。Verify ステージには、[PMM チーム体制](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/core-product-marketing/)で定義され、[CI ユースケース](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/ci/)に対応する専任カウンターパート（Stable Counterpart）が配置されています。

主な連携プロセスは次の 4 つです。

1. 半期ごとのステージ全体の GTM および戦略ポジショニング
1. 四半期ごとのセールスイネーブルメント
1. プロダクトグループ向けの四半期ごとのロードマップすり合わせ
1. プロダクトグループ向けの月次リリース投稿と市場ポジショニング

##### ステージ全体の GTM および戦略ポジショニング {#stage-wide-gtm--strategy-positioning}

- **頻度**: 年 2 回
- **対象**: 社内
- **作成する成果物**: スライドデッキ、録画、Issue ボード
- **目標**: ステージの半期プロダクト戦略を、GTM の営業活動（セールスモーション）や競合環境とすり合わせる 30 分間の録画を作成・共有します。営業チームが顧客への提案で活用できる資料や、Product Manager が見込み顧客との面談で初期提案を行う際に役立つ資料もあわせて用意します。

先日、F[Y22 1H](https://youtu.be/B03ke3WlnaE) に向けて、[スライドデッキ](https://docs.google.com/presentation/d/1K0QXBtW48UbG7uQMaTa83X99RIbDXuY0tFYynSyuSGo/edit)とともに、ステージ全体での PMM・プロダクトポジショニング合同セッションを初めて実施しました。

##### セールスイネーブルメント {#sales-enablement}

- **頻度**: 四半期ごと
- **対象**: 社内
- **作成する成果物**: スライドデッキと録画
- **目標**: フィールドチームのイネーブルメントで活用できるよう、さまざまなプロダクトトピックについて 10 〜 30 分の解説動画を作成・共有します。

先日、[cs-skill#116](https://gitlab.com/gitlab-com/sales-team/cs-skills-exchange/-/issues/116) を通じて、技術トピックを語れる人材層を厚くするための議論に参加しました。こうしたセッションは、PMM と連携してフィールドチーム向けの説得力あるストーリーを組み立てるうえで活用されます。

##### プロダクトグループ向けロードマップすり合わせ {#roadmap-alignment-for-product-group}

- **頻度**: 四半期ごと
- **対象**: 社外
- **作成する成果物**: 録画
- **目標**: ウェビナー、パートナーとのミーティング、ホワイトペーパーで活用できるよう、さまざまなプロダクトトピックについて 10 〜 30 分の解説動画を作成・共有します。

これらは今後のテーマの方向性を示し、市場に向けたストーリーづくりの機会を提供することを目的としたものであり、リリースのコミットメントではありません（コミットメントである場合は特定のマイルストーンにスケジュールされます）。

##### 機能ごとのリリース投稿と市場ポジショニング {#release-post--market-postioning-for-features}

- **頻度**: 月次
- **対象**: 社外
- **作成する成果物**: コピー／文章
- **目標**: リリース投稿アイテムやブログ記事において、Product Manager と連携してマージリクエスト上で発信文面を作成します。

[Moving CI to Lovable...again（CI を再び愛される機能へ）](https://about.gitlab.com/blog/2021/02/22/continuously-improving-ci-lovability/)や、[Pipeline Editor](https://about.gitlab.com/blog/2021/02/22/pipeline-editor-overview/) の解説記事のように、特定の機能に焦点を当てたブログ記事を公開することもあります。これらは、[リリース投稿のレビューとポジショニング](https://docs.gitlab.com/development/documentation/release_notes/)と並んで PMM と協働する絶好の機会です。

#### Customer Success および契約更新に向けた連携 {#customer-success--renewal-engagement}

見込み顧客や既存顧客から寄せられたプロダクトへのフィードバックを Customer Success（SA／CSM）と Product Manager の間ですり合わせるため、CS <> Product のフィードバックループを設けています。毎月定例で集まり、[cs-product-feedback](https://gitlab.com/gitlab-com/cs-product-feedback) プロジェクトに Issue として起票され、こちらの [Issue ボード](https://gitlab.com/gitlab-com/cs-product-feedback/-/boards)に集約された「解決すべき課題」について議論しています。

#### Alliances との連携 {#alliances-engagement}

詳細は今後追加予定です

### コミュニティコントリビューション {#community-contributions}

私たちはオープンソースコミュニティの活動をできる限り後押しし、サポートしたいと考えています。成功を測る指標は次の 2 つです。

1. [Verify ステージ](https://gitlab.com/groups/gitlab-org/-/merge_requests?scope=all&utf8=%E2%9C%93&state=merged&label_name[]=devops%3A%3Averify&label_name[]=Community%20contribution)におけるコミュニティからのマージ済み MR 数
1. [MRARR](/handbook/marketing/developer-relations/performance-indicators/#mrarr)

コミュニティからのマージリクエストを受け入れ・支援するプロセスについては、Verify チームのページに記載されています。
