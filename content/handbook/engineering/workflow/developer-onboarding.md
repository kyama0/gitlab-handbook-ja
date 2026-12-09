---
title: "開発者オンボーディング"
description: "これから GitLab の開発者になります！ここでは開発を始めるために必要なすべてのものを見つけることができます。"
upstream_path: "/handbook/engineering/workflow/developer-onboarding/"
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
translated_at: "2026-12-09T12:57:13+00:00"
translator: codex
stale: false
lastmod: "2026-12-08T07:31:24+01:00"
---

これから GitLab の開発者になります！
始める前に[ハンドブック](/handbook/)を必ず確認し、GitLab での作業スタイルを把握してください。以下では開発を始めるために必要なすべてのものを見つけることができます。
不足しているものがあれば追加してください（GitLab のすべてのことと同様に）！

## GitLab 環境

私たちには複数の [GitLab 環境](/handbook/engineering/infrastructure-platforms/environments/)があります。

それらのインスタンスでは、<kbd>p</kbd> を押してから <kbd>b</kbd> を押して（本番環境でも）[パフォーマンスバー](https://docs.gitlab.com/ee/administration/monitoring/performance/performance_bar.html)を有効にしてください。

次に、GitLab.com での[本番 Canary の使用と有効化の方法](/handbook/engineering/infrastructure-platforms/environments/canary-stage/)をお読みください。

## GitLab 開発を始める

開発を始めるには、[Caproni for GitLab](https://gitlab-org.gitlab.io/caproni/gitlab/)の手順に従ってください。

## GitLab リポジトリ

GitLab は多くのサブプロジェクトで構成されています。GitLab リポジトリのキュレーション済みリストは [GitLab エンジニアリングプロジェクト](/handbook/engineering/projects/)ページで確認できます。

ほぼすべてのリポジトリは GitLab.com と dev.gitlab.org の両方で利用可能です。可用性のために dev.gitlab.org にもミラーリングし、歴史的な理由から [GitHub](https://github.com/gitlabhq) にもミラーリングしています。

すべての Issue は GitLab.com で登録する必要があります。

## インフラストラクチャ

インフラストラクチャに関連するすべては、[インフラストラクチャハンドブック](/handbook/engineering/infrastructure/)を確認してください。
特に[プロダクションアーキテクチャ](/handbook/engineering/infrastructure-platforms/production/architecture/)はオンボーディングに役立ちます。

何らかの理由で VPS が必要な場合は、DigitalOcean でセットアップするのが最も簡単です。別の開発者にアクセスを依頼してください。

## GitLab 開発の基本

### ワークフロー

ハンドブックの[エンジニアリングワークフロードキュメント](/handbook/engineering/workflow/)を参照し、[開発者ドキュメント](https://docs.gitlab.com/ee/development/)をお読みください。

### セキュリティ

セキュリティ Issue に取り組む前に[開発者セキュリティドキュメント](https://gitlab.com/gitlab-org/release/docs/blob/master/general/security/engineer.md)をお読みください。

### 品質 {#quality}

GitLab の強みの 1 つはソフトウェアの高い品質です。これを達成するために、コントリビュートされるすべてのソースコードに要件を設けています。すべての要件は[コントリビューションガイド](https://about.gitlab.com/community/contribute/)に記載されています。必ず読んで従ってください。

### 依存関係

GitLab は様々な Linux ディストリビューションと macOS で Omnibus パッケージまたはソースからインストールできます。移植性を維持するために、余分な依存関係の追加やエキゾチックなデータベース拡張の使用を避ける必要があります。アプリケーションコードの変更と新しい依存関係の追加の間で選択するたびに、メンテナンスとセットアップが容易なため前者を優先すべきです。それでも GitLab に新しい依存関係を持ち込む必要がある場合は、別の開発者または CTO にアドバイスを求めてください。

### エージェントを使った開発 {#develop-with-agents}

私たちは、エージェントを使った開発をエンジニアリングの標準的な働き方にしようとしています。エンジニアには、エージェントを使ってコードを書き、テストし、改善することや、時間のかかるタスクも含めて、作業をひとまとまりでエージェントに任せることを推奨しています。オンボーディングはこの働き方を始めるよい機会です。

- [AI 支援開発プレイブック](/handbook/engineering/workflow/ai-assisted-development/)と[Duo ファースト開発](/handbook/engineering/workflow/duo-first-development/)を読んでください。
- [Developer Experience における AI](/handbook/engineering/infrastructure-platforms/developer-experience/ai/)に従ってツールをセットアップしてください。
- 現在失敗しているテストを通すなど、エージェントが自分で確認できる完了条件を示し、人が確認する前に自動検証で問題を検出できるようにしてください。検証にはテスト以外の方法も使えます。たとえば、エージェントに API のレスポンスを確認させたり、Playwright などを使ってブラウザーで UI を操作させたりします。

あなたがリリースする変更は、自分で書いたものもエージェントが書いたものも、その品質、セキュリティ、信頼性にあなた自身が責任を持ちます。

### コードの提出 {#submit-your-code}

変更ごとにマージリクエストを提出してください。各マージリクエストには、変更のリスクに応じたレビューが必要です。SOX などのコンプライアンス統制の対象外となるコードについては、次の[リスクに基づくレビュー](/handbook/engineering/workflow/code-review/#risk-based-review)に移行しています。

| リスク | 必要なレビュー |
| ---- | ------------- |
| 低 | 人によるレビューは不要です。GitLab Duo の指摘に対応し、必須チェックにすべて合格するとマージされます。 |
| 中 | 1 人のレビュアーによるレビューが必要です。 |
| 高 | 独立した 2 人目のレビュアーによるレビューが必要です。データベーススキーマ、認証、認可、請求、シークレット、顧客データ、公開 API の契約などに関わる変更は高リスクに該当することがあります。 |

どのリスクレベルでも、パイプラインの成功、セキュリティスキャンで問題が検出されないこと、変更行のテストカバレッジが 100% に近いこと、新しい動作に対する機能テストが必須です。SOX などのコンプライアンス統制の対象となる変更には、引き続き所定のレビューと承認が必要です。

[コードレビューガイドライン](/handbook/engineering/workflow/code-review/)には、リスクに基づくレビューを採用したプロジェクト、マージリクエストのリスク評価方法、承認とマージができる人を記載しています。上記の要約と異なる場合は、コードレビューガイドラインを適用します。

人によるレビューが必要な場合は、マージリクエストの準備が整い次第、レビューを依頼してください。レビューが必要でもレビュアーが割り当てられていないと、マージリクエストが見過ごされ、余計な遅れにつながりがちです。私たちは、レビューのサイクルタイムを 24 時間以内にすることを目指しています。

マージリクエストを提出する前に、1 つのタスクに何日も費やさないでください。どんなに大きなタスクでも小さく分割できますし、エージェントを使えば各部分を個別のマージリクエストとして提出しやすくなります。小さなマージリクエストは低リスクと判定しやすく、よりよいフィードバックが得られ、早くマージできます。[イテレーション](/handbook/engineering/workflow/iteration/)で説明しているように、可能であれば高リスクの変更と低リスクの変更は分けてください。

変更が非常に軽微でない限り、または同じバージョンで導入されたバグを修正する場合を除き、[`Changelog` Git コミットトレーラー](https://docs.gitlab.com/ee/development/changelog.html)を使用してチェンジログエントリを作成してください。
名前を記載するのはボランティアコントリビューターの貢献を称えるためだけなので、エントリに自分の名前を含めないでください。

### GitLab EE での作業（開発者ライセンス） {#working-on-gitlab-ee-developer-licenses}

Premium および Ultimate 機能のロックを解除するには、有効なサブスクリプションが必要です。

GitLab チームメンバーは[これらの手順](/handbook/support/internal-support/#unlock-premiumultimate-features-on-self-managed--gdk-for-team-members)に従ってサブスクリプションを取得または更新できます。

より広いコミュニティメンバーは [Developer Relations Engineering チーム](/handbook/marketing/developer-relations/engineering/community-contributors-workflows#contributing-to-the-gitlab-enterprise-edition-ee)に連絡してください。

### Ruby Gems

[Ruby gems の開発ガイドライン](https://docs.gitlab.com/ee/development/gems.html)に従ってください。

## より広いコミュニティへの参加

- [Merge Request Coach](/job-description-library/expert/merge-request-coach/)になる
- [コミュニティ Discord](https://discord.gg/gitlab)に参加する
- チームが[コミュニティオフィスアワー](/handbook/marketing/developer-relations/engineering/community-contributors-workflows/#community-office-hours)を開催することを奨励する
- Slack の `#developer-relations-engineering` で [Developer Relations Engineering チーム](/handbook/marketing/developer-relations/engineering)に連絡する
- あなたの活動にコミュニティを巻き込む
- 公開で会話する
- チームの Issue をトリアージし、特に[ハッカソン](https://about.gitlab.com/community/hackathon/)に向けて、該当する Issue に `quick win` ラベルを付ける
- [コミュニティフォーク](https://gitlab.com/gitlab-community)を使用する
- チームメンバーおよび/またはコミュニティと[ライブストリーミング](/handbook/marketing/marketing-operations/youtube/#public-or-private-streaming)と[ペアリングセッション](/handbook/marketing/developer-relations/engineering/community-pairing-sessions/)を検討する
- [GitLab Unfiltered](https://www.youtube.com/channel/UCMtZ0sc1HHNtGGWZFDRTh5A) YouTube チャンネルのミーティングを録画する（ハンドブック情報は[こちら](/handbook/marketing/marketing-operations/youtube/)）
- コミュニティメンバーからのリクエストを擁護して社内で懸念点を提起する
- X/Twitter や LinkedIn などのチャンネルでコミュニティメンバーとオフラインでつながる

## 関連リンク

- [エンジニアリングハンドブック](/handbook/engineering/)
- [エンジニアリングワークフロー](/handbook/engineering/workflow/)
- [プロダクトハンドブック](/handbook/product/)
