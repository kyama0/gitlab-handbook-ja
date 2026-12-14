---
title: "ハンドブックの方向性"
upstream_path: /handbook/about/direction/
upstream_sha: "01f835f06db20910292a19bbc4a918173612b28d"
translated_at: "2026-12-14T21:11:15+00:00"
translator: claude
stale: false
lastmod: "2026-12-14T13:46:46+01:00"
---

## 概要 {#overview}

[GitLab ハンドブック](/handbook/)は、プロセス、ポリシー、製品の方向性を含め、私たちが GitLab でどのように業務を行っているかについての唯一の信頼できる情報源です。私たちの透明性という価値観に沿って、GitLab ハンドブックは世界に対して完全にオープンです。コミュニティからのフィードバックを歓迎しており、現在および将来の他の企業の[インスピレーション](/handbook/)になれば幸いです。GitLab ハンドブックは、候補者に GitLab が企業としてどのように運営されているかについての貴重な洞察を提供する、素晴らしい人材獲得ツールでもあります。

[handbook.gitlab.com](https://handbook.gitlab.com)ウェブサイトのサブセクションである GitLab ハンドブックは、特にウェブサイトの `/handbook/` ネームスペース内のコンテンツを指します。GitLab ハンドブックの全体的なユーザーエクスペリエンスとアーキテクチャは共有責任です。フィードバックや質問は、`#handbook` Slack チャンネルにお寄せください。

### 対象読者 {#target-audience}

**GitLab チームメンバー:** すべての GitLab チームメンバーには、ハンドブックを使用し更新する責任があります。これはプロセスドキュメントと製品の方向性に関する中央リポジトリです。

**リーダーシップ:** GitLab のリーダーシップは、他のチームメンバーと同じようにハンドブックを使用しますが、加えてステークホルダーや投資家へのプレゼンテーション中にコンテンツを参照する必要があります。私たちが行うすべてのことは公開されているため、GitLab 外のリーダーシップチームのメンバーも、自身のチームのプロセスやポリシーの参考やインスピレーションとして GitLab ハンドブックを使用することがあります。

**応募候補者:** GitLab の求人候補者は、ハンドブックを使用してその役割への期待、報酬、福利厚生、GitLab の企業価値観、その他のポリシーについて学びます。GitLab チームメンバーも、応募候補者と特定の関連情報を共有するためにハンドブックを広範に使用しており、それ自体が強力な人材獲得ツールとなっています。

**現在および見込みのユーザー:** GitLab の製品の方向性、戦略、ビジョンは、製品およびエンジニアリングプロセスとともにハンドブックに文書化されています。これにより、現在のユーザーは GitLab の今後の優先事項を垣間見ることができ、見込みのユーザーが GitLab をツールとして採用するかどうかについて情報に基づいた判断ができるようになります。

## 私たちの目指す方向 {#where-we-are-headed}

GitLab では、非同期でのコラボレーションとドキュメンテーションを促進するために、誰もが[ハンドブックファースト](/handbook/about/handbook-usage/#why-handbook-first)で働くことを推奨しています。この働き方には、変更を加えるのに必要な時間と労力という、決して小さくない課題があります。この余分な投資は、コントリビューターが変更をより慎重で意図的なものにするよう促すことができますが、ある時点で意味のあるコラボレーションを妨げ、私たちの目標に反することになります。

私たちは、GitLab ハンドブックを他の人が真似したくなるものにしたいと考えています。それを実現するために、すべてのユーザーがハンドブックを簡単に使用および更新できるようにしたいのです。理想的には、ハンドブックは以下を備えています：

- 整理された、最新のコンテンツ
- 高速で予測可能なデプロイ
- クリーンでスケーラブルな情報アーキテクチャと最新のコードベース
- 専門的な技術知識がなくても誰もが貢献できる、エージェントを使った編集
- よくある編集・保守作業に使えるエージェントスキル
- GitLab Software Factory による保守作業の自動化

### 次に何を、なぜ行うか {#whats-next--why}

私たちは、ハンドブックの速度と安定性を保ち、誰もが貢献できるようにすることに注力しています。
この取り組みの進捗は [FY27 のハンドブック保守エピック](https://gitlab.com/groups/gitlab-com/content-sites/-/work_items/25)で確認できます。
過去の取り組みは [FY25 と FY26 のエピック](https://gitlab.com/groups/gitlab-com/content-sites/-/work_items/12)にまとめています。

#### FY27 の成果 {#fy27-achievements}

1. **ハンドブックの編集**
   1. ハンドブックの各プロジェクトに [`AGENTS.md` の指示](https://gitlab.com/gitlab-com/content-sites/docsy-gitlab/-/work_items/36)を整備しました。
   1. [エージェントを使ったハンドブック編集のユーザーガイド](https://gitlab.com/gitlab-com/content-sites/docsy-gitlab/-/work_items/44)を作成しました。
   1. ローカルで編集するための [Docker Compose 開発ワークフロー](https://gitlab.com/gitlab-com/content-sites/docsy-gitlab/-/work_items/39)を整備しました。
   1. ページ名の変更とリダイレクトの追加に使える、初の[エージェントスキル](https://gitlab.com/gitlab-com/content-sites/docsy-gitlab/-/work_items/37)を作成しました。
1. **CI/CD の効率化**
   1. CI/CD ジョブの指標を導入しました。
   1. [Hugo と Docsy のアップグレード](https://gitlab.com/gitlab-com/content-sites/docsy-gitlab/-/work_items/51)により、Hugo のビルド時間を約 10 分から 5 分に短縮しました。
1. **レビュー** ハンドブックのマージリクエスト向けに [GitLab Duo Code Review の指示](https://gitlab.com/gitlab-com/content-sites/docsy-gitlab/-/work_items/38)を整備しました。
1. **セキュリティと信頼性** npm の依存パッケージの脆弱性とシークレット検出の誤検知に対処し、Hugo と Docsy をサポート対象のバージョンに更新し、Mermaid のバージョンを固定しました。

#### ロードマップ {#roadmap}

以下は今後の計画です。[DRI とボランティアグループ](/handbook/about/maintenance/#team-structure)が確保できるリソースに応じて変更することがあります。

1. **ハンドブックの利用者向け** ハンドブックを編集しやすくします。
   1. 技術者以外の利用者もエージェントを使ってローカルで編集できるようにします。
   1. よくある編集作業に使える[エージェントスキル](https://gitlab.com/gitlab-com/content-sites/docsy-gitlab/-/work_items/37)を増やします。
   1. ページバンドルのリソースとして、[画像をコンテンツと同じ場所に移動](https://gitlab.com/groups/gitlab-com/content-sites/-/work_items/23)します。
   1. ページ名の変更やリダイレクトなどに対応できるよう、[GitLab Duo Code Review の指示](https://gitlab.com/gitlab-com/content-sites/docsy-gitlab/-/work_items/65)を改善します。
1. **ハンドブックのメンテナー向け**
   1. ハンドブックの各プロジェクト間で[エージェントの指示、スキル、スクリプトの同期を保ちます](https://gitlab.com/gitlab-com/content-sites/docsy-gitlab/-/work_items/52)。
   1. CODEOWNERS の承認プロセスを改善します。
   1. [検索を改善](https://gitlab.com/gitlab-com/content-sites/handbook/-/work_items/229)します。
   1. [チームデータのワーキンググループ](https://gitlab.com/groups/gitlab-com/people-group/-/work_items/118)で `team.yml` への依存関係を解消します。
   1. 保守作業に Software Factory を導入します。

その他のトピックについては、[ハンドブックの Issue](https://gitlab.com/gitlab-com/content-sites/handbook/-/issues/)を参照してください。

### 現時点で計画していないこと {#what-is-not-planned-right-now}

私たちは現在、別の外部のコンテンツ管理システムやパブリッシングプラットフォームへの移行を検討していません。

GitLab ハンドブックのニーズは[ウィキ（や類似の）製品で扱える範囲を超えている](/handbook/about/handbook-usage/#wiki-handbooks-dont-scale)ため、コンテンツをそのフォーマットに移行する計画はありません。

コンテンツは[文字通り毎日変化している](https://gitlab.com/gitlab-com/content-sites/handbook/-/commits/main)ため、GitLab ハンドブックのコンテンツからデジタルまたは印刷された書籍を生成することは検討していません。

GitLab ハンドブックは現在、[Stack Overflow](https://stackoverflow.com/)で見られるような、検索可能なナレッジベースや FAQ リポジトリとして機能するように最適化されていません。
