---
title: "GitLab プロダクトドキュメントのローカリゼーション"
description: AI を活用した翻訳と自動化ワークフローを通じて docs.gitlab.com の多言語提供を実現する、GitLab ドキュメントローカリゼーション基盤の概要。
upstream_path: /handbook/marketing/product-and-technical-marketing/globalization/tech-docs-localization/
upstream_sha: bc76a1a59f8b471f304263e712307581bdc7d128
translated_at: "2026-09-04T21:00:56+09:00"
translator: claude
stale: false
lastmod: "2026-08-27T23:30:57+02:00"
---

## 目次

- [概要](#overview)
  - [ローカライズ済みドキュメントの主要用語](#key-terms-for-localized-documentation)
  - [翻訳のスコープと除外](#translation-scope-and-exclusions)
    - [翻訳されるもの](#what-gets-translated)
    - [翻訳から除外されるコンテンツ](#content-excluded-from-translation)
- [フォーク型ローカリゼーションアーキテクチャ](#forked-localization-architecture)
  - [Argo-GitLab integration](#argo-gitlab-integration)
  - [ブランチ戦略](#branch-strategy)
  - [Translation MR](#translation-mrs)
  - [翻訳済みドキュメント Push MR レビュー](#translated-documentation-push-mr-reviews)
- [翻訳ワークフロー](#translation-workflow)
  - [AI 翻訳の生成](#ai-translation-generation)
  - [翻訳のための Markdown 処理](#markdown-processing-for-translation)
  - [AI 翻訳の QA](#qa-of-ai-translations)
  - [翻訳リクエスト管理](#translation-request-management)
- [Tech Docs 国際化 (i18n) アーキテクチャ](#tech-docs-internationalization-i18n-architecture)
  - [ロケールフォルダ構造](#locale-folder-structure)
  - [Hugo の多言語ドキュメント実装](#multilingual-hugo-docs-implementation)
  - [ローカライズ済みプロダクトドキュメントのパイプライン](#pipelines-for-localized-product-documentation)
  - [国際化ドキュメントにおけるリダイレクトの挙動](#redirect-behavior-in-internationalized-documentation)
- [ローカリゼーション UX 機能](#localization-ux-features)
  - [翻訳済みドキュメントへの貢献](#contributing-to-translated-documentation)
- [既知の制限と今後の作業](#known-limitations-and-future-work)

## 概要 {#overview}

GitLab Globalization チームは、[docs.gitlab.com](http://docs.gitlab.com) の多言語公開を支える、エンタープライズグレードの AI 活用ローカリゼーション基盤を構築しました。まずは日本語（ja-JP）対応からローンチし、すべてのプロダクトドキュメントが翻訳され、上部ナビゲーションバーの言語切り替えトグルまたは [docs.gitlab.com/ja-jp](http://docs.gitlab.com/ja-jp) からアクセスできるようになります。

本ページでは、GitLab の多言語ドキュメントサイトを支える技術アーキテクチャ、ワークフロー、ツール、および運用プロセスの全体像を解説します。

Globalization チームは、docs.gitlab.com の多言語展開を実現するローカリゼーションおよび国際化（i18n）基盤を管轄しています。対象範囲には以下が含まれます:

- 翻訳ワークフローの自動化
- AI 翻訳生成コード
- ローカリゼーションツール（Argo、Phrase TMS）
- 翻訳済みコンテンツの品質保証（QA）プロセス
- リンギスト（言語担当者）およびレビュアーとの連携

### ローカライズ済みドキュメントの主要用語 {#key-terms-for-localized-documentation}

ローカリゼーション基盤を理解するにあたり、以下の主要用語を確認しておいてください:

| 用語 | 定義 |
|------|------------|
| ソース言語 | 翻訳元となる言語。ドキュメントでは常に英語です。 |
| ターゲット言語 | 翻訳先の対象言語。 |
| Translation MR | ローカリゼーションワークフローから GitLab プロジェクトへ翻訳済みファイルのみを反映するマージリクエスト。[詳細はこちら](#translation-mrs)。 |
| 翻訳リクエスト | フォークされたドキュメントプロジェクトからファイルを取得し、AI 翻訳および人間によるレビュー工程向けにパッケージ化する翻訳プロジェクト。 |
| Target Update | 英語ソースコンテンツの変更を起点とせず、通常の翻訳ワークフロー外で翻訳済みファイルに直接加えられた更新。 |
| TMS | 翻訳管理システム（Translation Management System。本ドキュメントでは Phrase TMS を指します） |

### 翻訳のスコープと除外 {#translation-scope-and-exclusions}

#### 翻訳されるもの {#what-gets-translated}

docs.gitlab.com で利用可能なすべてのコンテンツが翻訳されます。これには以下が含まれます:

- 5 つすべての GitLab ドキュメントリポジトリにわたるプロダクトドキュメント:
  - [GitLab](https://gitlab.com/gitlab-org/gitlab)
  - [Runner](https://gitlab.com/gitlab-org/gitlab-runner)
  - [Omnibus](https://gitlab.com/gitlab-org/omnibus-gitlab)
  - [Charts](https://gitlab.com/gitlab-org/charts/gitlab)
  - [Operator](https://gitlab.com/gitlab-org/cloud-native/gitlab-operator)
- [GitLab Docs](https://gitlab.com/gitlab-org/technical-writing/docs-gitlab-com) におけるナビゲーション要素および UI 文字列

#### 翻訳から除外されるコンテンツ {#content-excluded-from-translation}

##### Contribute セクション

「Contribute」セクション ([https://docs.gitlab.com/development/](https://docs.gitlab.com/development/)) のコンテンツは翻訳されず、ローカライズ済みサイトでは英語のまま提供されます。このセクションは、主に GitLab エンジニア向けの社内エンジニアリングドキュメントとして機能します。プロダクトドキュメントではなく、コードガイドラインや貢献情報を含みます。Technical Writing チームは、このセクションのリンティング遵守は確保しますが、コンテンツの管理は行いません。

##### ビジュアルアセット

- 初回ローンチでは画像はローカライズされません
- 初回ローンチでは図はローカライズされません

##### 旧バージョンの docs.gitlab.com サイト

当初、ローカライズ版 Tech Docs サイトは最新のドキュメントバージョンのみを提供します。追加のローカライズ版の展開には、英語サイトに適用されるバージョン区切り方針と同じ方針に従い、別途スコーピングおよびエンジニアリング作業が必要となります。[エピックの作業はこちら](https://gitlab.com/groups/gitlab-com/localization/-/epics/21)。

## フォーク型ローカリゼーションアーキテクチャ {#forked-localization-architecture}

本番環境に影響を与えたり大人数のグループへ通知を飛ばしたりすることなく、ローカリゼーション作業を安全に検証できる環境を整えるため、フォーク型のリポジトリ構成を採用しています。

このフォーク型アーキテクチャは、[Prod](https://gitlab.com/gitlab-com/localization/tech-docs-forked-projects/prod) と [Test](https://gitlab.com/gitlab-com/localization/tech-docs-forked-projects/test) の 2 種類のフォークで構成されています。Test フォークは、ローカリゼーションワークフローの初期検証や新機能の試行、ツール変更の検証用に作成されたもので、Argo GitLab Clone 連携によって監視されています。

Prod フォークは Argo から直接 Translation MR を受け取り、実際の翻訳作業を行う環境です。「Argo GitLab Production」連携によって監視されています。

### Argo-GitLab integration {#argo-gitlab-integration}

**Argo** は、ローカリゼーションリクエストを一元管理するシステムであり、GitLab リポジトリと翻訳ワークフローをつなぐオーケストレーション層として機能します。翻訳リクエストの作成・管理、本番用フォークリポジトリからのソースファイル取得、翻訳ワークフロー向けのファイルパッケージ化、そして翻訳ライフサイクル全体を通じた各ファイルのステータス追跡を担います。[Argo-GitLab integration プロジェクトへのリンク](https://gitlab.com/gitlab-com/localization/argo-gitlab-integration)。

主な連携ポイント:

- [Argo-GitLab integration](https://gitlab.com/gitlab-com/localization/argo-gitlab-integration) はフォーク済みリポジトリを監視し、MR を自動作成します
- [Argo-Phrase integration](https://gitlab.com/groups/gitlab-com/localization/-/epics/95) は翻訳対象ファイルを Phrase に送信し、翻訳完了後のファイルを取得します
- [Argo Asset dashboard](https://gitlab.com/gitlab-com/localization/localization-team/-/issues/173) は翻訳アセットとそのステータスの追跡を支援します。GitLab ドキュメントプロジェクトと Argo の更新日時を比較することで、翻訳履歴を追跡し、翻訳対象となる新規または更新された英語アセットを特定できます。

#### Translation MR の Slack 通知

チーム内の連携と翻訳作業の対応スピードを高めるため、[tech-docs-forked-projects/prod](https://gitlab.com/groups/gitlab-com/localization/tech-docs-forked-projects/prod) グループ内の全プロジェクトで GitLab-Slack 連携を有効にしています。

**設定の詳細:**

- **Slack チャンネル**: #localization-alerts
- **通知をトリガーするイベント**: ~"gitlab-translation-service" ラベルが付いたマージリクエストの作成、マージ、クローズ、または再オープン
- **連携ステータス**: 6 つのローカリゼーションプロジェクト（GitLab Chart、GitLab Docs、GitLab Operator、GitLab、gitlab-runner、omnibus-gitlab）すべてで有効
- **目的**: 新しい Translation MR が作成された際にチームへ通知し、メンバーが速やかに担当となってフォーク上の Translation MR をレビュー・マージした上で、アップストリームのドキュメントプロジェクトへ迅速にプッシュできるようにすること。

**現状の制限:**

- MR レビューのアサインは自動化されていません。チームメンバーは自身のキャパシティに応じて自発的に Translation MR をレビューします
- Translation MR のレビュー方法に関する明確な指示はまだありません。Localization チームは Translation MR をレビューし続け、考え抜かれた効率的なレビュー指示を整備していきます。
- 今後の作業: 明確な Translation MR レビュー指示と共にアサインプロセスを自動化することは、今後のイテレーションで計画されています

#### `argo_translation.yml` 設定ファイル

[`argo_translation.yml` 設定ファイル](https://gitlab.com/gitlab-com/localization/argo-gitlab-integration/-/blob/main/doc/en-US/argo_translation_yaml.md) は、翻訳可能なファイルを含むすべてのプロジェクトのルートに追加されます。これは、どのファイルおよびファイルタイプを翻訳すべきか、どのターゲット言語に翻訳すべきか、翻訳済みファイルをどこに配置すべきかを定義することで、Argo-GitLab integration を設定します。

ドキュメントの継続的ローカリゼーションのための [argo_translation.yml の設定実装](https://gitlab.com/groups/gitlab-com/localization/-/epics/111) のエピックがあります。

[argo_translation.yml とは何か、その設定可能性とオーナーシップ](https://gitlab.com/gitlab-com/localization/localization-team/-/issues/159#top) Issue。

#### ブランチ戦略 {#branch-strategy}

- `main-translation` は、本番フォークにおいて翻訳が最初にマージされる特別なブランチです
- `main-translation` から、本番プロジェクトの main/master ブランチをターゲットとするアップストリーム MR が作成されます
- この分離により、不完全な翻訳が本番に影響を及ぼすのを防ぐと同時に、並行作業を可能にします。また、より自由に試行錯誤し、迅速にターンアラウンドできるようになります。

関連 Issue: [GitLab Tech Docs 翻訳のためのブランチ保守プロセスを文書化する](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/112)

### Translation MR {#translation-mrs}

[Translation MR](https://gitlab.com/gitlab-com/localization/argo-gitlab-integration/-/blob/main/doc/en-US/merge_requests.md) は翻訳ファイルのみを運びます。これらの翻訳は、対応する EN ファイルが翻訳元となるソースコミットを基準としています。[Product docs Translation MR - process and configuration enhancements](https://gitlab.com/groups/gitlab-com/localization/-/epics/114) エピックには、ワークフロー強化、Argo の設定、MR テンプレート更新など、Translation MR のさまざまな最適化が含まれています。

#### Translation MR ラベル

以下のテーブルは、Argo-GitLab integration によって自動的に、または Globalization チームによって手動で Translation MR に追加されるラベルのリストを示します。

| ラベル | 用途 |
|-------|-------|
| [~"translation-MR-status:: AI complete"](https://gitlab.com/groups/gitlab-com/localization/-/merge_requests/?sort=updated_desc&state=opened&label_name%5B%5D=translationMR-status%3A%3AAI%20Complete&first_page_size=20) | この MR、または以前の Translation MR にすべての AI 翻訳がコミットされたことを示すために Argo が追加するラベル。 |
| [~"translation-MR-status:: in progress"](https://gitlab.com/groups/gitlab-com/localization/-/merge_requests/?sort=updated_desc&state=opened&label_name%5B%5D=translationMR-status%3A%3AIn%20Progress&first_page_size=20) | まだ翻訳中のファイルがあり、翻訳完了時にこの MR にコミットされることを示すために Argo が追加するラベル。 |
| [~translation-MR-status:: complete"](https://gitlab.com/groups/gitlab-com/localization/-/merge_requests/?sort=updated_desc&state=opened&label_name%5B%5D=translationMR-status%3A%3AComplete&first_page_size=20) | 言語担当者によってレビューされたファイルがすべて、この MR、または以前の Translation MR にコミットされたことを示すために Argo が追加するラベル。 |
| [~"gitlab-translation-service"](https://gitlab.com/groups/gitlab-com/localization/-/merge_requests/?sort=updated_desc&state=opened&label_name%5B%5D=gitlab-translation-service&first_page_size=20) | [Argo GitLab Integration](https://gitlab.com/gitlab-com/localization/argo-gitlab-integration) によって自動生成された変更であることを示すために Argo が追加するラベル |
| [~"L10n-target-update:: New"](https://gitlab.com/groups/gitlab-com/-/merge_requests/?sort=updated_desc&state=merged&label_name%5B%5D=L10n-target-update%3A%3A%20New&first_page_size=20) | ローカリゼーションワークフロー外でローカライズ済みファイルに編集が加えられたことを示すラベル。 |
| [~"L10n-target-update: Applied in TMS"](https://gitlab.com/groups/gitlab-com/-/merge_requests/?sort=updated_desc&state=merged&label_name%5B%5D=L10n-target-update%3A%3A%20Applied&first_page_size=20) | GitLab 上のローカライズ済みファイルへの編集がローカリゼーションワークフロー内で反映されたときに使用するラベル。 |
| [~"translation-upstream:: pending"](https://gitlab.com/groups/gitlab-com/localization/tech-docs-forked-projects/prod/-/merge_requests/?label_name%5B%5D=translation-upstream%3A%3A%20pending) | ローカリゼーションフォーク上で Argo が追加するラベルで、その MR の翻訳済みファイルが、master または main をターゲットとするアップストリーム MR にまだ含まれていないことを示します。 |
| [~"translation-upstream:: complete"](https://gitlab.com/groups/gitlab-com/localization/tech-docs-forked-projects/prod/-/merge_requests/?label_name%5B%5D=translation-upstream%3A%3A%20complete) | フォーク内の翻訳済みファイルがアップストリームの translation push MR に追加されたことを示すために Globalization チームが追加するラベル。 |

> [!note]
> 広範なコミュニティからの貢献を追跡するための target updates ラベルは、[GitLab.org グループ内にも作成されています](https://gitlab.com/groups/gitlab-org/-/labels?subscribed=&archived=false&sort=relevance&search=target-update)。

#### Translation MR タイプ

ローカリゼーションワークフローで自動的に作成される Translation MR には、主に 2 種類があります:

**[AI Translation MR](https://gitlab.com/groups/gitlab-com/localization/-/merge_requests/?sort=updated_desc&state=opened&label_name%5B%5D=translationMR-status%3A%3AAI%20Complete&first_page_size=20)**

- いつ: Phrase TMS で QA 済みの AI 翻訳が完了した直後に作成されます
- どこで: 本番フォークプロジェクト上で作成され、main-translation ブランチをターゲットとします
- 内容: ファイル QA を経た AI 生成翻訳
- なぜ: 初期翻訳の迅速なデプロイを可能にし、JA サイトを可能な限り本番に追従させ続けるため
- ラベル: translation-MR-status:: AI complete は、QA 済みの AI 翻訳を含む MR であることを示します

**[Human-Reviewed Translation MR](https://gitlab.com/groups/gitlab-com/localization/-/merge_requests/?sort=updated_desc&state=opened&label_name%5B%5D=translationMR-status%3A%3AComplete&first_page_size=20)**

- いつ: 言語担当者が Phrase で AI 翻訳の言語的レビューを完了した後に作成されます
- どこで: 本番フォークプロジェクト上で作成され、main-translation ブランチをターゲットとします
- 内容: 言語担当者によって言語的にレビュー・洗練された翻訳を運びます
- なぜ: AI 翻訳をより高品質なレビュー済みコンテンツに置き換える目的
- ラベル: translation-MR-status:: complete は、言語担当者によって言語的にレビューされた翻訳ファイルを含む MR であることを示します。

main-translation ブランチへのマージ後、両 MR タイプは同じアップストリームマージプロセスに従います。

#### AI 翻訳 MR と人間レビュー済み翻訳 MR の順次マージ

1 つの翻訳リクエストから同一ファイルに対して AI Translation MR と Human Translation MR の両方が生成された場合、必ず「先に AI、次に Human」という順序でマージする必要があります。この順序は [Argo GitLab Integration](https://gitlab.com/gitlab-com/localization/argo-gitlab-integration)（具体的には [v0.8.0+ の機能強化](https://gitlab.com/gitlab-com/localization/argo-gitlab-integration/-/work_items/67)）によって自動的に制御されており、マージされた AI Translation MR のコミット上に Human Translation MR が自動リベースされます。

この順次マージが必要なのは、Git の変更検出の仕組みに起因します。Git はファイル全体ではなく「変更差分」としてコンテンツを記録します。TMS 上で AI 翻訳が生成された後、人間のレビュアーが元の人間による訳文へ差し戻した場合、レビュアー視点では元の状態から変化がないため Human Translation MR にはそのセグメントの差分が含まれません。一方、AI Translation MR には差分が含まれています。もし 2 つの MR を別々にマージしてしまうと、Git は AI 側の変更を最新の更新とみなしてしまい、マージコンフリクトによる警告すら出ないまま、人間の訳文を気づかれないうちに AI 翻訳で上書きしてしまいます。

AI 側のマージ後に Human Translation MR をリベースすることで、レビュアーが AI 翻訳をそのまま採用したか、修正したか、あるいは元の訳文に差し戻したかにかかわらず、人間がレビューしたすべてのセグメントで確実に AI 翻訳を上書きできるようになります。

技術的な調査と解決策の詳細は、[Git の変更検出挙動により MR マージ時に AI 翻訳が人手翻訳を上書きする問題](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/370)を参照してください。

#### 定期的なアップストリームマージ

翻訳がレビューされ、フォークの main-translation ブランチにマージされた後、翻訳をアップストリームにマージするための新しい MR が自動的に作成されます。

ターゲットプロジェクト:

1. [gitlab-org/gitlab](https://gitlab.com/gitlab-org/gitlab)
2. [gitlab-org/gitlab-runner](https://gitlab.com/gitlab-org/gitlab-runner)
3. [gitlab-org/omnibus-gitlab](https://gitlab.com/gitlab-org/omnibus-gitlab)
4. [gitlab-org/charts/gitlab](https://gitlab.com/gitlab-org/charts/gitlab)
5. [gitlab-org/cloud-native/gitlab-operator](https://gitlab.com/gitlab-org/cloud-native/gitlab-operator)

### 翻訳済みドキュメント Push MR レビュー {#translated-documentation-push-mr-reviews}

翻訳済みドキュメント Push MR は、翻訳済みコンテンツを [本番フォーク](#forked-localization-architecture) からアップストリームの [本番プロジェクト](https://docs.gitlab.com/development/documentation/site_architecture/#source-files) に移動します。翻訳は [Tech Docs MR QA Checker](https://gitlab.com/gitlab-com/localization/tech-docs-mr-qa-checker) と Phrase の [Phrase QA](https://support.phrase.com/hc/en-us/articles/5709703799324-Quality-Assurance-QA-TMS) でチェック済みです。人手の言語担当者が両方のチェックの変更をレビュー・実装し、翻訳は [Argo GitLab Integration](https://gitlab.com/gitlab-com/localization/argo-gitlab-integration) によってフォークの main-translation ブランチにプッシュされています。次に、ローカリゼーションエンジニアが [スクリプト](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/snippets/4889225) を使用して、完了した翻訳をアップストリームの翻訳済みドキュメント Push MR にバッチ化し、エンジニアがアップストリームプロジェクトで手動で MR を作成します。
Globalization チームメンバーがマージリクエストのレビュー担当としてアサインされ、GitLab メンテナーが MR の承認・マージのためにアサインされます。

Globalization チームメンバー:

- 自身を Assignee としてアサインします
- MR の説明をレビューし、MR にリンクされたすべてのコンテンツを読みます
- 対応するフォーク Translation MR のコメントスレッドを読むことで、フォーク上の翻訳履歴をレビューします
  - 未解決の懸念事項があればメモします
  - [Argo](https://gitlab.com/groups/gitlab-com/localization/-/epics/35) リクエストおよび Phrase プロジェクトを確認することで、未解決の懸念事項を検証します
- Changes タブを表示することで、翻訳済みファイルの構造とフォーマットをレビューします
- アップストリーム Translation MR で新しいパイプラインを実行します
  - パイプラインのステータスを確認します。フォーク上で問題が解決されているため、通常パイプラインは合格します。
  - **無視すべきパイプラインの警告（フォーク上）**: `gl-sbom-*.cdx.json` および `gl-container-scanning-report.json` ファイルの欠落に関する Container scanning ジョブの警告は想定内であり、**安全に無視できます**。フォークにはアップストリームの Docker アーカイブイメージがありませんが、ジョブは failure を許容するよう設定されており、翻訳品質には影響しません。
  - パイプラインが失敗した場合は根本原因を調査し、解決のためにローカリゼーションエンジニアに連絡します

- 常にコミュニケーションのベストプラクティスに従ってください:
  - コメントは具体的に
  - リンクとフルスクリーンのスクリーンショットを含めてください
  - @ を使用してコラボレーションを依頼してください
  - 可視性のために関連するベンダーチームメンバーを cc に入れてください
- パイプラインが合格したら、Maintainer ロールを持つユーザーに [レビューを依頼](https://docs.gitlab.com/user/project/merge_requests/reviews/#request-a-review) します

GitLab メンテナー:

Technical Writing チームのメンテナーとローカリゼーションエンジニアリングのメンテナーの両方がこれらの MR をマージできます。
翻訳済みドキュメント Push MR がアサインされたら:

- パイプラインが合格していることを検証します
- MR 構造が完全であることを確認します
- アップストリームの本番プロジェクトに承認・マージします

注意: メンテナーは言語コンテンツや翻訳品質をレビューしません。これは翻訳ワークフローの早い段階で、フォーク上および翻訳管理システム (Phrase) で行われるためです。

### フォークとアップストリームプロジェクトの同期

アップストリームプロジェクトとダウンストリームフォークの間のコンテンツ同期は、[Automate tech docs fork](https://gitlab.com/gitlab-com/localization/tech-docs-forked-projects/automate-tech-docs-fork) プロジェクトを使用して自動化されています。プロセスには 2 つの独立したステップがあります: [Pull Mirroring](https://docs.gitlab.com/user/project/repository/mirror/) は各フォークの `master`/`main` ブランチをアップストリームと同期し、別のパイプライン同期は 12 時間間隔で `master`/`main` から `main-translation` ブランチへ変更をマージします。これら 2 つのステップは意図的に分離されており、同期パイプラインがアップストリームプロジェクトに直接的な依存関係を持たない（アップストリームでのボットメンバーシップやアクセストークンが不要）ようになっています。

失敗レポートは、公開の [#localization-alerts](https://gitlab.enterprise.slack.com/archives/C095BS4NLE4) Slack チャネルに自動的に投稿されます。ミラーリング失敗、パイプラインエラー、アクセストークンの問題のトラブルシューティングについては、[Automate tech docs fork プロジェクトドキュメント](https://gitlab.com/gitlab-com/localization/tech-docs-forked-projects/automate-tech-docs-fork) を参照してください。

### 翻訳済みドキュメントサイトの有効化

本番で翻訳済みサイトを切り替えるには:

1. `config/_default/hugo.yaml` を編集します
2. 言語設定を変更します:

```yaml
languages.ja-jp.disabled: false
```

この単一の設定変更により、特定の言語の翻訳済みドキュメントサイトを有効化または無効化できます。

## 翻訳ワークフロー {#translation-workflow}

スピードと品質を両立させるため、2 段階の翻訳ワークフローを採用しています。まず、人間による言語レビューが完了する前の段階で AI 支援翻訳をドキュメントサイトに先行公開し、ユーザーが最新情報へいち早くアクセスできるようにします。その後、専門知識を持つプロの翻訳者がレビューを行い、正確性と品質を高めるために必要な修正を反映します。このアプローチにより、翻訳品質を段階的に磨き上げながらも、ローカライズ版ドキュメントサイトを常に英語版に限りなく近い状態に保つことができます。
全体の流れは以下の図のとおりです:

```mermaid
graph TD
    Start[English Source Files on Fork] --> A1[Step 1: Files added to Argo Translation Request]
    A1 --> A2[Files sent to Phrase]
    A2 --> B[Step 2: Translation Project Created on Phrase<br/>with linguistic assets]
    B --> C[Step 3: AI Translations Generated<br/>custom script, style guide, prompts]
    C --> D[Step 4: QA Script Runs<br/>quality checks, spelling, tag placement]
    
    D --> E[Step 5: QA'ed AI Content Pushed to<br/>AI Translation MR on Fork]
    E --> E1[Pipeline runs & designated person<br/>reviews rendering]
    E1 --> F[Step 6: AI Translation MR<br/>Merged on Fork]
    F --> G[AI File added to Upstream MR<br/>targeting main/master branches]
    F --> H[Argo unblocks the release and push to GitLab of the human reviewed file]
    G --> I[AI Translation Merged Upstream]
    
    D -.Step 7: Parallel Track Starts.-> J[AI Files Available for<br/>Human Linguistic Review]
    J --> K[Japanese Linguists Review<br/>JA Style Guide, TM, Termbase]
    
    H --> L{Human-Reviewed File<br/>Complete on Phrase?}
    K --> L
    L -->|Yes| M[Step 8: Human-Reviewed File<br/>Sent from Phrase to GitLab through Argo]
    M --> N[Human-Reviewed Translation MR<br/>Created on Fork]
    N --> O[Step 9: Translation MR<br/>Merged on Fork]
    O --> P[Human-Reviewed File added to<br/>Upstream MR targeting main/master]
    P --> Q[Step 10: Human-Reviewed Translation<br/>Merged Upstream - Replaces AI Translation]
    
    style D fill:#e1f5ff
    style F fill:#d4edda
    style H fill:#fff3cd
    style J fill:#e1f5ff
    style O fill:#d4edda
    style Q fill:#c3e6cb
    
    classDef parallel fill:#f8d7da
    class J,K parallel
```

### AI 翻訳の生成 {#ai-translation-generation}

GitLab のプロダクトドキュメントが要求する技術的な精度を維持しつつ、効率的かつスケーラブルな翻訳を提供するため、Phrase TMS と Google の Vertex AI Gemini モデルを統合した AI 駆動システムを開発しました。このワークフローは両プラットフォームに対して認証を行い、Phrase TMS プロジェクトから MXLIFF ファイルをダウンロードし、翻訳メモリのマッチスコアに基づいて、各セグメントを完全翻訳またはポストエディットのいずれかに振り分けます。次に、自動的な品質修正を適用してから、完成した翻訳を Phrase TMS にアップロードして戻します。翻訳品質は、スタイルガイド、元のファイルコンテキスト、UI ラベル翻訳、[spaCy NLP](https://spacy.io/) で抽出した用語を用いてプロンプトをエンリッチすることで強化されます。

Python で構築された [翻訳スクリプト](https://gitlab.com/gitlab-com/localization/tech-docs-ai-powered-translation/-/blob/main/script.py) は、最大 5 回の反復修正サイクルを通じて XLIFF 構造を保持する高度なタグ処理機能を備えており、タグが欠落・破損していても XLIFF 1.2 標準への準拠を保証します。このシステムはデフォルトで 500 セグメント単位のバッチでコンテンツを処理し、最適なパフォーマンスのために並列処理を活用し、API レート制限やエラーを適切に処理するためのリトライロジックを含みます。

AI 駆動の翻訳スクリプトの動作の詳細については、[Tech Docs AI-powered translation](https://gitlab.com/gitlab-com/localization/tech-docs-ai-powered-translation) プロジェクトを参照してください。

### 翻訳のための Markdown 処理 {#markdown-processing-for-translation}

GitLab のドキュメントは、`%{placeholder}` 変数、`[!alert]` ブロック、`::include` ディレクティブ、GitLab 固有の参照といった標準的な翻訳システムのフィルターやパーサーではサポートされていないカスタム要素を含む、特殊な Markdown 構文 (GLFM) を採用しています。さらに、docs.gitlab.com ウェブサイトは [文書化された Hugo ショートコード](hhttps://docs.gitlab.com/development/documentation/styleguide/#shortcodes) を使用しています。これらの要素は、人手や機械の翻訳者による変更から保護する必要があり、Phrase TMS でカスタムの正規表現パターンとパーサー設定を必要としました。

Argos Multilingual のソリューションチームは、GitLab の多様なドキュメント要素を扱うため、Phrase TMS の 3 つのプロジェクトテンプレートにわたる包括的なパーサー設定を開発しました。これには以下が含まれます:

- コードブロック（トリプルバックティックおよびインラインコード）
- URL および GitLab 固有のアイコンプレースホルダー（例: `{check-circle}`、`{tanuki}`）
- アラートボックス
- タブ付きコンテンツの構文（`::Tabs`、`::TabTitle`、`::EndTabs`）
- YAML ヘッダー、フロントマター、混合コンテンツを含むナビゲーションファイル
- スタンドアロンの i18n YAML/JSON ファイル
- Markdownlint-disable コメント
- GitHub-flavored Markdown フォーマット

詳細については、以下のエピックを参照してください: [Phrase TMS configurations for product docs content](https://gitlab.com/groups/gitlab-com/localization/-/epics/93)。

#### Docs Markdown フィルター

Docs Markdown フィルターは、[markdown.md](https://gitlab.com/gitlab-org/gitlab/-/blob/master/doc/user/markdown.md) ファイルを除く、すべての GitLab ドキュメントの Markdown ファイルに使用されます。このフィルターで有効化されている主要な設定:

- Flavor: GitHub Flavored Markdown は Phrase TMS でサポートされている Markdown のうち最も近いバリアントです
- Preserve whitespaces: 無効化。さもなければ Phrase は英語の Markdown ファイルの構造（改行を含む）を再現しようとし、文が途中で分割されてしまいます。
- Process YAML header: この設定は Markdown ファイルの YAML ヘッダーを処理する機能を有効化します。
- Import code blocks: 無効化 - コードブロックを変更（翻訳）したくないため
- Exclude code elements: コード要素はインラインタグに変換され、保護されます。
- Convert to Phrase TMS tags: この正規表現は、以下の要素を Phrase のインラインタグに変換し、翻訳中に保護します: Hugo ショートコード（アイコンプレースホルダー、アラートボックス、タブ付きコンテンツ、折りたたみ可能なコンテンツ、ウォークスルースニペット）およびアンカー ID
- Don't escape characters: Phrase が翻訳済みファイル内で一部の文字をエスケープして保護しようとすることが分かりました。ここに `[` を追加することで、Phrase が翻訳済みファイル内に `\[` を挿入することを防ぎます。

#### Docs Markdown (markdown.md)

[markdown.md](https://gitlab.com/gitlab-org/gitlab/-/blob/master/doc/user/markdown.md) ファイルをパースするためのカスタム設定を持つ特別なテンプレート。

これは Docs Markdown 設定のコピーですが、いくつか例外があります:

- Import code blocks: この設定は markdown.md ファイルでは有効化されており、ファイル内で使用されているコードサンプルを翻訳する機会を提供します。
- Don't escape characters: # 文字がリストに追加されています。

#### Docs ナビゲーション

この翻訳プロジェクトテンプレートは、[navigation.yaml](https://gitlab.com/gitlab-org/technical-writing/docs-gitlab-com/-/blob/main/data/en-us/navigation.yaml) ファイルを扱うように設計されています。[walkthroughs](https://gitlab.com/gitlab-org/technical-writing/docs-gitlab-com/-/tree/main/data/en-us/walkthroughs) の .yaml ファイルでも動作します。

主要な設定:

- Import specific keys only: 特別に作成された正規表現により、（構造のどこにあっても）title および description 要素を翻訳のためにエクスポートします。

#### Docs i18n ファイル

追加のローカリゼーションファイル（en.json、en-us.json、en-us.yaml）を扱うように設計されています。

主要な設定:

- Convert to Phrase TMS tags: {0} や {1} のようなプレースホルダーは Phrase でインラインタグに変換されます
- Use Markdown subfilter: YAML 要素内の Markdown コンテンツは Markdown としてパースされます
- Use HTML subfilter: JSON 要素内の HTML コンテンツは HTML としてパースされます

### AI 翻訳の QA {#qa-of-ai-translations}

AI 翻訳が Phrase TMS にアップロードされた後、カスタム [Tech Docs MR QA checker](https://gitlab.com/gitlab-com/localization/tech-docs-mr-qa-checker) を実行します。現在は Markdown ファイルのみをチェックし、人手の言語担当者が確認・修正するためのエラーリストを生成します。2 つ目の QA チェックセットは、Phrase TMS の [QA チェックリスト](https://support.phrase.com/hc/en-us/articles/5709703799324-Quality-Assurance-QA-TMS#list-of-qa-checks-0-4) を使って Phrase TMS で直接実施されます。Tech Docs MR QA checker と Phrase TMS QA がリストアップした問題は、QA 済みの Markdown ファイルが AI Translation MR の一部としてフォークにプッシュされる前に修正されます。包括的な QA チェックリストは [この Issue](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/372#note_2861022087) での調査を通じて開発されました。特定のエラーが発生しないようにする自動防止ロジックが AI 翻訳スクリプトに追加され、QA チェッカーは自動的に防止できないその他の項目を検証します。

Phrase TMS はパース中にソースファイルをセグメント化し、QA チェックを個別のセグメントに限定して周囲のコンテキストにアクセスできないようにします。コンテキスト依存の検証には [Tech Docs MR QA checker](https://gitlab.com/gitlab-com/localization/tech-docs-mr-qa-checker) スクリプトを使用しています。

そのために、私たちはカスタムの Tech Docs MR QA checker を作成しました。この QA チェッカーはソースとターゲットの Markdown ファイル全体を取り込み、[こちらのすべてのチェック](https://gitlab.com/gitlab-com/localization/tech-docs-mr-qa-checker#tech-docs-mr-qa-checker) を実施します。これらのチェックの一部はカスタムであり、Phrase TMS QA では実装できないものです。

自動化できないチェックがいくつかあり、Phrase TMS の Revision ステップで AI 翻訳をレビューする際に、人手の言語担当者がチェックすることに依存しています:

- **引用符**: [引用符が文中の正しい位置に追加されている](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/343)
- **リンク**:
  - [文または段落内のリンクの配置が正しいことを確認する](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/346)。誤った配置がないこと。
  - 角括弧で挟まれたテキスト表示リンクの中に正しい単語が配置されていることを確認する。

### 翻訳リクエスト管理 {#translation-request-management}

翻訳作業は、6 つのプロダクトドキュメントプロジェクト（GitLab、GitLab Runner、Omnibus GitLab、GitLab Chart、GitLab Operator、GitLab Docs）のローカリゼーションフォークで実施されます。これらのフォークは Globalization チームによって管理されています。これらは本番プロジェクトでの問題のリスクを低減し、本番プロジェクトを保守する Technical Writing、Engineering、その他のチームへの中断を最小限に抑えます。ローカリゼーションフォークはアップストリームプロジェクトからの変更で定期的に更新されます。翻訳リクエストは、[Argo](https://gitlab.spartansoftwareinc.com/#login) と呼ばれるローカリゼーションリクエスト管理システムを通じてフォーク上で作成・管理されます。

Argo はローカリゼーションフォークを監視し、アップストリームプロジェクトとの同期後に新規・更新された英語ファイルを自動的に特定します。UI 内に監視中のすべてのファイルとその翻訳ステータスのリストを表示し、Globalization チームがシステムから直接、新しい翻訳リクエストにどのファイルを含めるか選択できるようにします。Argo は、すでにアクティブな翻訳リクエストに含まれているファイルなど、リクエストに含めるべきでないファイルも示します。リクエスト作成プロセスは自動化することもできます。

各リクエストに対して、Argo は特定のコミット時点でローカリゼーションフォークから選択したファイルをエクスポートし、事前定義された基準に従って適切な AI 翻訳プロセスを通してルーティングし、事前定義されたテンプレートとコミットメッセージを使って 1 つ以上の Translation MR としてフォークに翻訳済みファイルを返します。プロセス全体は、Argo-GitLab integration や翻訳ベンダー固有の integration など、さまざまな統合によってサポートされています。

Translation MR は自動品質チェックによってレビューされ、Globalization チームによってローカリゼーションフォーク上でマージされます。チームはその後、最新の翻訳をアップストリームプロジェクトに統合するためのアップストリーム MR を作成します。最後に、Technical Writing チームがこれらのアップストリーム MR をレビューし、master または main ブランチにマージします。

Argo はローカリゼーションリクエストのコマンドセンターとして機能するように設計されています。ワークフロー全体を通じて翻訳ステータスと進捗を追跡し、リクエスト内のソースコミットや Translation MR へのリンクなど関連情報を提供します。さらに、Argo はエクスポートされたソースファイルおよび翻訳済みファイルのコピーをすべて保持し、各リクエストで自動化されたすべてのステップの実行時間とレスポンスを記録に残し、トラブルシューティングを可能にします。Argo はまた、GitLab Issue のような Comments 機能も提供しており、リクエストに関わるすべてのユーザーがシステム内で直接コミュニケーションできます。

## Tech Docs 国際化 (i18n) アーキテクチャ {#tech-docs-internationalization-i18n-architecture}

### ロケールフォルダ構造 {#locale-folder-structure}

翻訳は各ドキュメントプロジェクト内のロケール固有のフォルダに保存されます。現在、サポートされているロケールは日本語 (ja-jp) のみです。

**プロジェクトをまたぐロケールフォルダ**:

- [gitlab-org/gitlab/doc のロケールフォルダ](https://gitlab.com/gitlab-org/gitlab/-/tree/master/doc-locale/ja-jp)
- [gitlab-org/gitlab-runner/docs のロケールフォルダ](https://gitlab.com/gitlab-org/gitlab-runner/-/tree/main/docs-locale/ja-jp?ref_type=heads)
- [gitlab-org/omnibus-gitlab/doc のロケールフォルダ](https://gitlab.com/gitlab-org/omnibus-gitlab/-/tree/master/doc-locale/ja-jp?ref_type=heads)
- [gitlab-org/charts/gitlab/doc のロケールフォルダ](https://gitlab.com/gitlab-org/charts/gitlab/-/tree/master/doc-locale/ja-jp?ref_type=heads)
- [gitlab-org/cloud-native/gitlab-operator/doc のロケールフォルダ](https://gitlab.com/gitlab-org/cloud-native/gitlab-operator/-/tree/master/doc-locale/ja-jp?ref_type=heads)

**GitLab Docs プロジェクト - docs-gitlab-com**

翻訳済みコンテンツは異なるディレクトリに存在します:

- [gitlab-org/technical-writing/docs-gitlab-com の Data フォルダ](https://gitlab.com/gitlab-org/technical-writing/docs-gitlab-com/-/tree/main/data?ref_type=heads)
- [gitlab-org/technical-writing/docs-gitlab-com の Locales フォルダ](https://gitlab.com/gitlab-org/technical-writing/docs-gitlab-com/-/tree/main/locales?ref_type=heads)

### Hugo の多言語ドキュメント実装 {#multilingual-hugo-docs-implementation}

Hugo の多言語コンテンツサポートを実現するため、以下の機能が開発されました:

1. [日本語ロケール設定](https://gitlab.com/gitlab-org/technical-writing/docs-gitlab-com/-/merge_requests/767) - すべてのドキュメントプロジェクト全体で適切なコンテンツマウントを伴い、Hugo の設定に ja-jp ロケールを追加
2. [言語セレクター](https://gitlab.com/gitlab-org/technical-writing/docs-gitlab-com/-/merge_requests/787) - 各ページからアクセス可能な、ユーザーフレンドリーな言語切り替え機能を実装
3. [国際化テスト](https://gitlab.com/groups/gitlab-com/localization/-/epics/109) - ナビゲーション、UI 文字列、さまざまなサイトコンポーネントを日本語翻訳で検証
4. [サイドバーナビゲーション](https://gitlab.com/gitlab-org/technical-writing/docs-gitlab-com/-/merge_requests/820) - ナビゲーション URL を言語相対に更新し、ユーザーが選択した言語に留まれるようにする
5. [テンプレートリンクのローカライゼーション](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/243) - 言語の永続化のために、内部リンクを relLangURL を使用するよう変換
6. [View Source/Edit リンク](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/28#note_2772393041) - 機能し、英語ソースを指す
7. ローカライズ済みコンテンツのための [CI/CD パイプライン](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/183#note_2621036727) 更新
8. [英語フォールバック](https://gitlab.com/gitlab-org/technical-writing/docs-gitlab-com/-/merge_requests/833) 機能
9. [Hreflang](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/313) タグの実装
10. 日本語コンテンツ向けの [免責事項バナー](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/255)
11. [画像ローカライゼーション](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/242) のサポート
12. 翻訳済みコンテンツのための [アンカー ID](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/155) の処理
13. 自動化された Tech Docs の [ブランチ保守](https://gitlab.com/gitlab-com/localization/pipeline-sync-test/automate-tech-docs-fork)
14. [Hugo フィーチャーフラグ設定](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/252) - 設定ベースのフィーチャーフラグを通じた i18n 機能の制御されたロールアウトを実現

### ローカライズ済み Tech Docs バージョンリリース

ローカライズ版 GitLab Docs サイトはプロダクトドキュメントの最新の未リリースバージョンのみを表示します。アーカイブされたバージョンは英語のみで構築されます。これは、アーカイブビルド中に日本語を無効にする別の config/archive/hugo.yaml を使用して実装されています。MR [Disable Japanese for archives with separate config](https://gitlab.com/gitlab-org/technical-writing/docs-gitlab-com/-/merge_requests/1557) を参照してください。ローカライズ済みコンテンツが英語と同等になり、アーカイブ可能な安定したバージョンが揃ったら、アーカイブバージョンにローカライズ済みコンテンツを含めるかどうかを再検討します。

詳細については、以下の Issue を参照してください:

- [ローカライズ済みプロダクトドキュメントのバージョン管理とリリースプロセスの設計](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/88)
- [アーカイブされたドキュメントバージョンに対する日本語翻訳の無効化](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/744)

### ローカライズ済みプロダクトドキュメントのパイプライン {#pipelines-for-localized-product-documentation}

ローカライズされたコンテンツ全体で一貫した品質を維持するため、ドキュメントの多言語テストを実装しました。これらのテストは英語ドキュメントと同じ品質チェックを使用しますが、対象は /doc-locale/ または /docs-locale/ ディレクトリ内の国際化されたコンテンツです。

私たちのパイプラインは、不正なショートコード、リンク内のスペース、裸の URL、孤立ファイル、壊れたリダイレクトといった重大な翻訳の問題を捕捉することに成功しています。パイプラインは、壊れた翻訳が本番に到達するのを防ぐ品質ゲートを提供します。詳細については、[Build pipelines for localized product documentation](https://gitlab.com/groups/gitlab-com/localization/-/epics/109) エピックおよび GitLab プロダクトドキュメント内の [Tests for translated documentation](https://docs.gitlab.com/development/documentation/testing/#tests-for-translated-documentation) ページを参照してください。

並行して、Translation MR は Markdown フォーマットの問題、特に CommonMark 仕様の CJK 言語に関するエッジケースによる太字・斜体の強調表現の破損が頻繁に発生していました（[Issue #597](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/597) を参照）。私たちは markdownlint-cli2 を使用した自動 Markdown リンティングチェックを実装し、マージ前にフォーマットエラーを捕捉できるようにしました。

### 国際化ドキュメントにおけるリダイレクトの挙動 {#redirect-behavior-in-internationalized-documentation}

リダイレクトは、コンテンツが移動・名前変更・再編成された場合に、ユーザーをある URL から別の URL へ自動的に送ります。グローバル化されたドキュメントサイトでは、リダイレクトは重要です。ユーザーが言語に関わらずコンテンツにアクセスできるよう保証し、すべてのロケールで一貫したエクスペリエンスを維持するためです。

ユーザーが日本語 URL にアクセスする際、不足している翻訳を補うために英語コンテンツのフォールバックメカニズムを使用して、ターゲットページに自動的にリダイレクトされます。リダイレクトはユーザーに通知することなくシームレスに行われます。

#### リダイレクトの仕組み

`/doc/old_path/` に `/new_path/` を指すリダイレクトが存在する場合:

- `/doc-locale/ja-jp/old_path/` にアクセスする日本語ユーザーは `/doc-locale/ja-jp/new_path/` にリダイレクトされます
- 翻訳が存在すれば翻訳済みコンテンツが、存在しない場合は英語フォールバックが表示されます

#### QA 環境でのリダイレクトのテスト

この挙動は私たちの [アップストリーム QA 環境](https://gitlab.com/gitlab-org/technical-writing/docs-gitlab-com/-/merge_requests/1371) で確認できます:

- **元の URL:** `https://docs.gitlab.com/review-mr-1371/ja-jp/user/duo_workflow/risks`
- **リダイレクト先:** `https://docs.gitlab.com/review-mr-1371/ja-jp/user/duo_agent_platform/flows/software_development/`

これは、master 上の日本語ロケールフォルダ (`/doc-locale/ja-jp/user`) に `/duo-workflow` ディレクトリが存在しなくても動作します。システムは `/doc/user/duo_workflow/risks.md` の英語ドキュメントで定義されたリダイレクトを使用します。

#### 重要なエッジケース

リダイレクトソースの位置にすでに日本語ファイルが存在する場合（例: `/doc-locale/ja-jp/old_path/_index.md`）、それが優先され、ユーザーはリダイレクトされずにそのコンテンツが表示されます。この場合:

- 英語側: ユーザーを新しいページにリダイレクト
- 日本語側: 古いページのコンテンツを表示

英語のリダイレクトは、日本語側にファイルが全く無い場合（英語フォールバック）にのみ日本語サイトで効力を発揮します。

#### ローンチ後の考慮事項

ローンチ後の継続的なローカリゼーションのために、以下のいずれかを行う必要があります:

1. コンテンツが移動するときに日本語ロケールに対応するリダイレクトファイルを作成する
2. 古い日本語ファイルを削除して英語のリダイレクトが効くようにする

ユーザーがリンクをブックマークしているわけではないので、ローンチまでリダイレクトの対応は遅らせて構いませんが、日本語ドキュメントサイトのローンチ時には準備されたプロセスが必要です。

#### 月次保守 - リダイレクト

`argo_translation.yml` の Redirects コンポーネントには、すべての Redirects ファイルのリストが含まれています。Argo を翻訳に使用する各プロジェクトには、ルートにこのファイルがあります。これにより、GitLab Globalization チームは Asset Dashboard でどのファイルを翻訳するかを判断する際に、Argo 上でこれらのファイルを区別できます。Redirects のリストは変更されるため、月次保守 Issue テンプレートで定義されているとおり、このファイルリストを定期的に更新する必要があります。

## ローカリゼーション UX 機能 {#localization-ux-features}

ドキュメントサイトには英語と他ロケールを切り替える言語ドロップダウンが設置されます（現時点で選択できるのは ja-jp のみです）。旧バージョンは翻訳対象外のため、ローカライズ版ドキュメントは最新バージョンのみでローンチされます。また、内容に差異がある場合は英語ドキュメントが正本である旨を示すサイト共通バナーが表示されます。

選択した言語設定はユーザーのセッション中すべてのナビゲーションで維持されます。リンクをクリックすると、翻訳が存在するページではローカライズ版ページへ遷移します。未翻訳のページでは `/ja-jp/` URL へ遷移し、ナビゲーションなどの翻訳済み共通 UI を表示しつつ本文のみ一時的に英語で表示します。そのため、未翻訳のページに当たっても日本語サイトのコンテキストから外れることなく、そのまま他の翻訳済みページを閲覧し続けられます。

**ローカライズ版サイト上の英語コンテンツ**

英語サイトとローカライズ版サイトでは更新ペースが異なるため、日本語訳がまだ存在しない場合は英語コンテンツを表示するよう [Hugo を設定](https://gitlab.com/gitlab-org/technical-writing/docs-gitlab-com/-/merge_requests/833)しており、未翻訳ページでの 404 エラーを防いでいます。そのため、ローカライズ版サイト内でも一部のみ翻訳されたページや全文が英語のページが表示される場合があります。

ローンチ時点で翻訳対象となるコンテンツと対象外のコンテンツについては、「[翻訳から除外されるコンテンツ](#content-excluded-from-translation)」セクションを必ず確認してください。

**免責事項バナー**

最新かつ正確な情報の正本は英語ドキュメントサイトです。日本語ユーザーにこの点を明確に伝えるため、日本語サイトには以下の趣旨の固定バナーを表示しています（原文ハンドブックには日本語バナー文面の英語逆翻訳が掲載されています）:

*「英語版が公式の正本ドキュメントであり、AI 支援翻訳を用いて作成されたこの日本語訳は参考情報として提供されています。日本語訳の一部はまだ人間によるレビューを経ていません。また、翻訳のタイムラグにより英語版との間に差異が生じる場合があります。最新かつ最も正確な情報については、[英語ドキュメント] を参照してください。」*

私たちの目標は、AI 支援翻訳ワークフローを通じて英語圏以外のユーザーへタイムリーに情報を届けることです。ただし、人間による言語レビューが完了するまでの間は、翻訳に不正確な表現が含まれる可能性があります。詳細については [Use of generative AI](https://docs.gitlab.com/legal/use_generative_ai/) を参照してください。

**多言語検索**

現時点では、ローカライズ版ドキュメントサイト内の検索機能は英語にのみ対応しています。

Globalization チームでは、多言語検索の実現に必要な作業の分析とスコープ定義を行いました。現在 [docs.gitlab.com](http://docs.gitlab.com) の検索には Elasticsearch が使われていますが、ラテン文字以外の文字体系を持ち専用の形態素・テキスト解析ツールを要する日本語ドキュメントへ拡張するには、技術的に大きな課題があります。

作業規模を踏まえ、初回ローンチでは多言語検索を対象外としましたが、ローンチ後の優先課題として取り組む予定です。

[docs.gitlab.com](http://docs.gitlab.com) での多言語検索対応に関する詳細は、[Docs multilingual search](https://gitlab.com/groups/gitlab-com/localization/-/epics/108) エピックを参照してください。

### 翻訳済みドキュメントへの貢献 {#contributing-to-translated-documentation}

レビューや一般公開リポジトリへのコントリビューションを含め、GitLab のコードへのコントリビューションおよびエンジニアリングプロセスはすべて英語で行う必要があります（[詳細はこちら](https://docs.gitlab.com/development/documentation/#translated-documentation)）。

特に翻訳済みドキュメントについては、現在、外部からのコントリビューションの受け入れを制限しています。翻訳は緻密なワークフローに沿って運用されており、外部からの修正を受け入れる場合、次回以降の翻訳イテレーションで上書きされてしまわないよう慎重にプロセスへ統合する必要があるためです。スケーラブルかつ持続可能な形で翻訳へのコントリビューションを受け入れられる仕組みづくりに現在も取り組んでいる段階ですので、MR で翻訳修正を提出いただいても GitLab Globalization チームによる審査の対象となり、採用できない場合があることをあらかじめご了承ください。

英語のソースコンテンツの変更とは無関係に翻訳ファイル側が更新された場合（「target updates」と呼びます）、その変更を言語アセット（翻訳メモリなど）側にも同期させる必要があります。この追跡を円滑に行うため、専用のラベル運用を設けています。

- [target-update:: New](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/?label_name%5B%5D=L10n-target-update%3A%3A%20New)
- [target-update:: Applied in TMS](https://gitlab.com/gitlab-org/gitlab/-/labels?subscribed=&archived=&sort=relevance&search=target-update#)

## 既知の制限と今後の作業 {#known-limitations-and-future-work}

ローカライズ版 Tech Docs サイトのローンチ後に取り組む課題には、Docs Site Localization プロジェクトで「docs-post-launch」ラベルを付与して管理しています。対象 Issue の一覧は[こちら](https://gitlab.com/groups/gitlab-com/localization/-/issues?sort=created_date&state=opened&label_name%5B%5D=docs-post-launch&first_page_size=20)で確認できます。

### サードパーティ UI コンテンツ、GitLab UI、太字要素

太字（ボールド）に関する GitLab のスタイルガイドでは、太字の使用を UI ラベルおよびナビゲーションパスのみに限定しています。翻訳時には以下の 2 種類を区別して処理しています:

**GitLab UI ラベル:** 英語テキストを `locale/ja/gitlab.po`（Crowdin から取得）にある日本語の UI 訳語に置き換えて翻訳します。

- 例: Select **Create group**. → **グループを作成**を選択します。

**サードパーティ UI ラベル:** 英語の太字表記を残したまま直後の括弧内に日本語訳を添える `**English**（Japanese）` 形式にします。

- 例: Select **Subnets** from the left menu. → 左側のメニューから**Subnet**（サブネット）を選択します。

実装を進める中で、強調目的で太字が使われているなど、英語の原文自体がスタイルガイドに厳密に従っていない箇所が見つかりました。こうした不統一により翻訳結果の表記にもばらつきが生じるため、翻訳ワークフローの人間による言語レビュー工程で見つけて修正する必要があります。

GitLab のドキュメント翻訳ワークフローに UI ラベルを組み込む仕組みについては、[こちらの詳細な概要](https://gitlab.com/gitlab-com/localization/tech-docs-ai-powered-translation/-/blob/main/doc/ui_labels.md)を参照してください。

### CJK 言語の Markdown レンダリングにおけるエッジケース

GitLab ドキュメントの日本語訳では、CJK（中国語・日本語・韓国語）における [CommonMark 仕様上の制約](https://spec.commonmark.org/0.31.2/#emphasis-and-strong-emphasis)が原因で、太字や斜体のフォーマットが崩れる問題が発生します。議論と調査の経緯はこちらの [Issue](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/597) で確認できます。

GitLab 製品の UI 上（Issue、マージリクエスト、コメントなど）については、[MR !208734](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/208734) で Markdown レンダラーの [comrak](https://crates.io/crates/comrak/) をバージョン 0.41.0+ へアップグレードし、CJK フレンドリーな強調（emphasis）拡張を有効化したことで解決済みです。しかし、GitLab ドキュメントサイトでは静的サイトジェネレーターの Hugo を採用しており、その内部で使われている Goldmark Markdown レンダラーに依存しているため、依然としてこの影響を受けています。Goldmark のメンテナーはライブラリ本体へ直接 CJK サポートを追加する [PR を却下しました](https://github.com/yuin/goldmark/pull/529)。独立した拡張として [goldmark-cjk-friendly](https://github.com/tats-u/goldmark-cjk-friendly) という外部 Go パッケージが開発されているものの、これを利用するには Hugo 自体をフォークするか（保守負担が大きいためチームでは不採用と判断）、Hugo 公式の Goldmark Extensions リポジトリへこの拡張を取り込んでもらう（実現すれば全 Hugo ユーザーが設定オプションとして利用可能になる）必要があります。

### オフラインヘルプページ

GitLab アプリケーションには `/help` でアクセスできるヘルプページがあります（例: [https://gitlab.com/help](https://gitlab.com/help)）。デフォルトの GitLab 環境では `/help` ページ内のリンクは [GitLab Docs](https://docs.gitlab.com) へリダイレクトされますが、オフライン環境で閲覧できるよう GitLab アプリケーション内で `/help` ページを直接レンダリングする設定も可能です。

今回のローカライズ版 Tech Docs サイトの初回ローンチでは、[/help ページは変更されないまま](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/5)となるため、[コードや機能への変更は行われません](https://gitlab.com/gitlab-com/localization/docs-site-localization/-/issues/5#note_2461165933)。英語以外の言語設定のユーザーが `/help` にアクセスした場合、UI の一部は翻訳されて表示されますが、ドキュメント本文は英語で表示され、ドキュメント内のリンクをクリックすると [docs.gitlab.com](http://docs.gitlab.com) の英語版ドキュメントへリダイレクトされます。
