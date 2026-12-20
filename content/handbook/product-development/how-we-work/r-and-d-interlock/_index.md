---
title: "R&D Interlock"
upstream_path: /handbook/product-development/how-we-work/r-and-d-interlock/
upstream_sha: d8f01edd369596a3b2897877d21a24d50e5b0550
translated_at: "2026-12-15T21:05:25+00:00"
translator: claude
stale: false
lastmod: "2026-12-15T14:32:40-05:00"
---

**R&D Interlock プロセス**は、ロードマップの策定と実行の調整において、Product Management、User Experience、Engineering の各チームの足並みを揃えるための仕組みです。インターロックは次の 3 つの主要要素で構成されます。

- [Resource Allocation Framework](#resource-allocation-framework): プロダクト主導およびエンジニアリング主導の取り組みを、利用可能なエンジニアリングリソースに割り当てるための枠組みを定めます。
- [Roadmap Structure](#roadmap-structure): 合意形成に用いる計画ドキュメント（各種ロードマップ）について説明し、それぞれのオーナーシップ、目的、対象読者を定義します。
- [R&D Alignment Process](#rd-alignment-process): 次の実行四半期に向けて合意を形成するためのプロセスとスケジュールを示します。

この合意形成プロセスでは、プロダクト主導とエンジニアリング主導の両イニシアチブにまたがる共同アプローチを定めるとともに、各ステークホルダーとの明確な情報共有ルートを確保します。

R&D の優先順位は、Foundational、Revenue、Strategic の 3 つの優先区分に基づいて決定します。これらの区分は、以前インターロック項目の整理に使われていた投資テーマに代わるものです。インターロックのエピック、マイルストーン、ヘルスステータスを最新の状態に保つことを含め、エンジニアリングデリバリーのプログラム管理は EM が担います。PM は、プロダクト主導の各イニシアチブについて、ビジネスケースならびに利用拡大（アダプション）と売上における目標成果に責任を持ちます。

注: FY26 の残り期間（2026 年 1 月まで）、各チームは 2 か月ごとに 1 四半期分を計画する短期集中型の計画サイクルで進めます。目標は、業界全体のトレンドや GitLab と同規模の成熟しつつある SaaS 企業の水準に沿った、4 四半期分のロードマップを整備することです。1 月末にこれを達成した後は、3 か月ごとに 1 四半期分を計画する通常の計画サイクルに移行します。

## Resource Allocation Framework

私たちは、顧客ニーズ、品質基準、そしてプロダクトの長期的な持続可能性を重視し、プロダクト主導のイニシアチブとエンジニアリング主導のイニシアチブをバランスよく進めるアプローチを採っています。このバランスが Product Management チームと Engineering チームの継続的な対話の土台となり、各チームの状況に応じて配分比率を柔軟に調整できます。

各イニシアチブは [R&D Interlock Dashboard](https://gitlab.com/groups/gitlab-org/-/wikis/CXO-Operational-Dashboards/R&D-Interlock-Dashboard) で追跡されます。

- ### P1/P2/P3: プロダクト主導イニシアチブ

  - 優先度レベル
    - P1: コミットした期日までにイニシアチブ全体を完了できるエンジニアリング上の達成確度が 100%
    - P2: コミットした期日までにイニシアチブ全体を完了できるエンジニアリング上の達成確度が 80%
    - P3: エンジニアリング上の達成確度が 50%。P1 〜 2 または E1 〜 2 の達成が危ぶまれる場合は中断可能
  - P1/P2/P3 プロジェクトのうち一部（すべてではありません）は、[Public Roadmap](#public-roadmap)（GTM がオーナー）に掲載され、GTM ティア T1/T2/T3 のラベルが付与されます（参考: [GTM ティアの定義](https://docs.google.com/spreadsheets/d/1Pis-VRUYTlitNjoKmDKNQMIf-4bWBo5XjPyWOYo0R54/edit?gid=838006198#gid=838006198&range=B20)）。
    - T の優先度と P の優先度は必ずしも一致するとは限りません。たとえば、契約上の顧客コミットメントは Product にとっては P1 でも、GTM にとっては T3 になることがあります。同様に、競合との機能差を埋める対応が Product にとっては P2 でも、GTM にとっては T3 になることもあります。このような優先度の違いは頻繁に生じることが想定されています。
    - **GTM 優先度（T1 〜 3）を Product 優先度（P1 〜 P3）より高く設定することはできません（常に同等またはそれ以下とします）。これに反すると優先順位の逆転が生じてしまいます。例外を設ける場合は PLT/ELT/MLT の承認が必要です。**
    - T 優先度は [Public Roadmap](#public-roadmap) を通じて社外ステークホルダーに共有されます
    - P 優先度は [Internal Roadmap](#internal-roadmap) を通じて対象ステークホルダーに共有されます

- ### E1/E2/E3: エンジニアリング主導イニシアチブ

  - 優先度レベル:
    - E1: コミットした期日までにイニシアチブ全体を完了できるエンジニアリング上の達成確度が 100%
    - E2: コミットした期日までにイニシアチブ全体を完了できるエンジニアリング上の達成確度が 80%
    - E3: エンジニアリング上の達成確度が 50%。P1 〜 2 または E1 〜 2 の達成が危ぶまれる場合は中断可能
  - 社内公開のみ
  - 社外への発信対象外
  - Engineering 部門外への依存関係なし

Product または Engineering の担当 VP の承認がある場合を除き、エンジニア 20 名あたりの上限は、P1 または E1 が合計 1 件まで、P2 または E2 が合計 2 件までとなります。

Product と Engineering の間で明確に足並みを揃える（「インターロック」する）には、ユーザー要件と、重点的な品質改善や不可欠な技術的取り組みを一体として扱う体系的な計画手法が必要です。本フレームワークでは 2 トラック制（デュアルトラック方式）を採用し、プロダクト主導イニシアチブ（P1/P2/P3）に対して明確なリソース配分基準を定めています。P1 には計画スコープの 100% を 100% の確実性でやり切るためのエンジニアリング工数が割り当てられ、社外向けのコミュニケーションでも全面的に公開されます。P2 には計画スコープの 100% を 80% の確実性で達成するためのエンジニアリングリソースが配分され、P1・P2 いずれにも明確な受け入れ基準が定義されます。P3 の取り組みは、余力がある場合に達成確度 50% を目安として、反復的な開発サイクルの中で進められます。この体系的なアプローチにより、適切なリソース配分を確保するとともに、コミットした機能と実際の遂行状況を紐づけて追跡できるようになります。

こうした要件主導の開発と並行して、本フレームワークでは技術的持続可能性トラック（E1/E2/E3）を設けています。同等のリソース配分基準を持ちつつも、社外の依存関係やリリース発表からは切り離されているのが特徴です。この仕組みにより、社外向けのスケジュール制約に縛られることなく、重要なリファクタリング、依存関係のアップグレード、テスト自動化の改善、インフラ最適化を適切な優先度で進められます。

P トラックと E トラックの配分比率を柔軟に調整できるため、システムコンポーネントやアーキテクチャ層ごとの事情に合わせた運用が可能です。各チームは技術的負債の蓄積状況、システムの安定性指標、コンポーネントのライフサイクル段階に応じてこのフレームワークを適用でき、機能要件を満たしながらアーキテクチャの健全性も維持できるシステムを実現できます。

## Roadmap Structure

### R&D Execution Roadmap

- **内容:** すべての P1/P2/P3 および E1/E2/E3 イニシアチブ
- **更新頻度:** 四半期ごとに更新、4 四半期のローリングウィンドウ
- **対象読者:** Product および Engineering のリーダーシップ層
- **オーナー:** Product と合意のうえで Eng VP が担当
- **目的:** 準備状況・実現可能性の確認、および実行計画の策定
- **形式:** セクションごとに 1 つのスライドデッキ（[テンプレート](https://docs.google.com/presentation/d/1UTjvJVl544gj9cYrmKeW8KI8dtXBZ6jzxywOuIxRHrI/edit)）、ステージごとに顧客主導・エンジニアリング主導イニシアチブをまとめたロードマップ概要 1 枚、および各イニシアチブの個別合意スライド

### R&D Investment Roadmap

- **内容**: P1/P2 および E1/E2 イニシアチブ（達成確度 80% 以上）
- **更新頻度**: 四半期ごとに更新、4 四半期のローリングウィンドウ
- **対象読者**: 取締役会（ボード）レベル
- **オーナー: CPO と CTO / 目的**: 戦略的投資の全体像の共有

### Internal Roadmap

- **内容**: すべての P1/P2/P3 機能
- **更新頻度**: 四半期ごとに更新、4 四半期のローリングウィンドウ
- **対象読者**: 一部の特定顧客
- **オーナー**: Eng および UX と合意のうえで PM VP が担当
- **目的**: プロダクトの進化と機能計画の共有

### Public Roadmap

- **内容**: P1/P2/P3 のプロダクト主導機能のうち一部を抜粋し、GTM 向けに T1/T2/T3 としてラベル付けしたもの。**注: 優先順位の逆転を防ぐため、GTM 優先度 T1/T2 をプロダクト優先度より高く設定することはできません。**
- **更新頻度**: 四半期ごとに更新、4 四半期のローリングウィンドウ
- **対象読者**: 顧客全般
- **オーナー**: Product と合意のうえで GTM が担当
- **目的**: 社外向けコミットメントの追跡

```mermaid
---
config:
  look: handDrawn
  theme: neutral
---
flowchart LR
    Execution_Roadmap("
        ⚙ **R&D Execution Roadmap**<br>
        *Purpose*: Readiness, Feasibility and Execution Planning<br>
        **P1/P2/P3 and E1/E2/E3 Initiatives**<br>
        *Audience*: PM, UX and Engineering Leadership
        *Owner*: Env VP in alignment with PM and UX
    ")

    Product_Roadmap("
        🧁 **Product Roadmap**<br>
        *Purpose*: Product Evolution and Features<br>
        **P1/P2/P3 Initiatives**<br>
        *Audience*: Select Customers
        *Owner*: PM VP in alignment with Eng and UX
    ")

    Investment_Roadmap("
        💰 **R&D Investment Roadmap**<br>
        *Purpose*: Strategic investment overview<br>
        **P1/P2 and E1/E2 Initiatives**<br>
        *Audience*: Board level
        *Owner*: CPO and CTO
    ")

    Public_Roadmap("
        📢 **Public Roadmap**<br>
        *Purpose*: Strategic investment overview<br>
        **P1/P2/P3 Initiatives**<br>
        *Audience*: Select Customers
        *Owner*: PM VP in alignment with Eng and UX
    ")

    Execution_Roadmap --> Product_Roadmap
    Execution_Roadmap --> Investment_Roadmap
    Product_Roadmap --> Public_Roadmap
```

## R&D Alignment Process

R&D Alignment プロセスでは、計画対象期間の 1 四半期前に、関係者間で合意された [R&D Execution Roadmap](#rd-execution-roadmap)（およびそこから派生するすべての[ロードマップ](#roadmap-structure)）を作成します。Q<sub>n</sub> から Q<sub>n+3</sub> までの計画を立てる場合、明確な計画スケジュールを示せるよう、実行前の計画四半期を Q<sub>n-1</sub> と表記します。この合意形成プロセスは Q<sub>n-1</sub> の第 7 〜 12 週に実施されます。

```mermaid
---
config:
  look: handDrawn
  theme: neutral
---
gantt
    dateFormat YYYY-MM-DD
    axisFormat End of Week %W
    tickInterval 1week

    title Quarterly Planning Timeline

    Feature Alignment : 2025-02-16, 7d
    R&D Alignment     :             7d
    GTM Alignment     :             7d
    Commitment        :             7d
    Comms             :             7d
    Retrospective     :             7d
```

<table>
  <tr>
    <td>
      <h3 id="#feature-definition">Feature Definition</h3>
      <p>スケジュール: Q<sub>n-1</sub> 第 1 週</p>
    </td>
    <td>
      <ul>
        <li>目標: すり合わせに向けた準備を整える
          <ul>
            <li>Phase 1: <a href="/handbook/product-development/how-we-work/roles-and-responsibilities/#who-what-why-how-and-when">Who、What、Why</a> の概要をまとめる
              <ul>
                <li>事業価値</li>
                <li>要件（ユースケースと解決すべき課題）</li>
                <li>対象ユーザー</li>
              </ul>
            <li>
            <li>Phase 2: すり合わせに向けた準備状況を評価する
              <ul>
                <li>問題検証（Problem validation）の状況</li>
                <li>UX 成果物およびソリューション検証のスコープ</li>
                <li>UX の稼働余力とスケジュール<li>
              </ul>
            </li>
          </ul>
        </li>
        <li>オーナー: Phase 1: PLT、Phase 2: UXLT</li>
        <li>
          参加者: PM / PD / Eng リーダー
        </li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>
      <h3 id="#feature-alignment">Feature Alignment</h3>
      <p>スケジュール: Q<sub>n-1</sub> 第 8 週</p>
    </td>
    <td>
      <ul>
        <li>目標: P1 〜 3 および E1 〜 3 の全機能候補について PM / PD / EM 間で認識を揃える</li>
        <li>
          内容:
          <ul>
            <li>P1/P2/P3 および E1/E2/E3 の初期ドラフト案を議論する</li>
            <li>オーナーシップ、依存関係、競合・重複を特定する</li>
            <li>
              以下の項目を初期評価する:
              <ul>
                <li>技術的な実現可能性</li>
                <li>エンジニアリングの稼働余力とスケジュール</li>
                <li>必要なリソースと依存関係</li>
                <li>戦略との整合性</li>
                <li>Customer Zero の要件と活用準備</li>
              </ul>
            </li>
            <li>
              各種改善（品質、安定性、セキュリティなど）も、P 主導または E 主導のいずれかのイニシアチブとして位置づける
            </li>
          </ul>
        </li>
        <li>
          成果物: <a href="#rd-execution-roadmap">R&amp;D Execution Roadmap</a> 内のステージ別合意スライド
        </li>
        <li>オーナー: PLT/ELT</li>
        <li>
          参加者: 検討対象の各機能を担当する Group PM / PDM / EM
        </li>
        <li>形式: 各グループチームの希望に応じて同期または非同期で実施</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>
      <h3 id="#rd-alignment-discussion">R&amp;D Alignment Discussion</h3>
      <p>スケジュール: Q<sub>n-1</sub> 第 9 週</p>
    </td>
    <td>
      <ul>
        <li>
          目標: Product および Engineering のリーダーシップ層で以下の認識を揃える:
          <ul>
            <li>
              機能のスコープと、顧客・品質・ニーズに対する重要度
            </li>
            <li>提案された E / P の優先順位に対するコミット可否</li>
          </ul>
        </li>
        <li>
          内容:
          <ul>
            <li>
              以下の項目をすり合わせる議論:
              <ul>
                <li>顧客の課題と事業価値</li>
                <li>
                  Definition of Good（良い状態の定義）: 明確なユーザー体験、成功基準および完了（ランディング）基準
                </li>
                <li>提案する優先度</li>
                <li>必要なリソース</li>
                <li>UX および Eng の初期スケジュール見積もり</li>
                <li>依存関係の洗い出し</li>
                <li>リスク評価</li>
              </ul>
            </li>
          </ul>
        </li>
        <li>
          対象テーマの粒度: 最低基準として 1 四半期あたり 1 FTE（フルタイム換算 1 名分）以上
          <ul>
            <li>
              それより小規模な取り組みは、テーマ別の機能におけるマイルストーンとして集約する
            </li>
          </ul>
        </li>
        <li>
          成果物:
          <a href="#rd-execution-roadmap">R&amp;D Execution Roadmap</a>（機能ごとに 1 枚の共同合意スライドを作成。<a
            href="https://www.google.com/url?q=https://docs.google.com/presentation/d/1UTjvJVl544gj9cYrmKeW8KI8dtXBZ6jzxywOuIxRHrI/edit"
            >テンプレート</a
          >）
        </li>
        <li>オーナー: PLT/ELT/UXLT</li>
        <li>
          参加者:
          <ul>
            <li>E トラック: 対象機能を担当する EM</li>
            <li>P トラック: 対象機能を担当する PM / PDM / EM</li>
          </ul>
        </li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>
      <h3 id="#gtm-alignment-discussion">GTM Alignment Discussion</h3>
      <p>スケジュール: Q<sub>n-1</sub> 第 10 週</p>
    </td>
    <td>
      <ul>
        <li>
          目標: R&amp;D と GTM のリーダーシップ層で以下の認識を揃える:
          <ul>
            <li>GTM の観点から見た機能のスコープと重要度</li>
            <li>提案された T 優先度に対するコミット可否</li>
          </ul>
        </li>
        <li>
          内容:
          <ul>
            <li>
              事前資料: <a href="#rd-execution-roadmap">R&amp;D Execution Roadmap</a> 内の R&amp;D 共同合意スライド
            </li>
            <li>議論用の成果物: GTM 側から提案された T 優先度</li>
          </ul>
        </li>
        <li>オーナー: MLT</li>
        <li>参加者: ELT、PLT、MLT</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>
      <h3 id="#final-prioritization-and-commitment">
        Final Prioritization and Commitment
      </h3>
      <p>スケジュール: Q<sub>n-1</sub> 第 11 週</p>
    </td>
    <td>
      <ul>
        <li>
          目標: すり合わせの結果を <a href="#rd-execution-roadmap">R&amp;D Execution Roadmap</a> に明文化する
        </li>
        <li>
          内容:
          <ul>
            <li>T / P / E の最終割り当て</li>
            <li>デリバリースケジュールのコミットメント</li>
            <li>リソース配分の確定</li>
            <li>依存関係の特定</li>
            <li>リスクの文書化</li>
          </ul>
        </li>
        <li>
          オーナー:
          <ul>
            <li>E トラック: 対象機能を担当する EM、および Eng VP の最終承認（サインオフ）</li>
            <li>
              P トラック: 対象機能を担当する PM・PDM・EM、および PM・UX・Eng 各 VP の最終承認（サインオフ）
            </li>
          </ul>
        </li>
        <li>形式: 非同期</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>
      <h3 id="#upstream-communication">Upstream Communication</h3>
      <p>スケジュール: Q<sub>n-1</sub> 第 12 週</p>
    </td>
    <td>
      <ul>
        <li>
          合意された P1 〜 3 イニシアチブを <a href="#internal-roadmap">Internal Roadmap</a> に反映する
        </li>
        <li>
          P1/P2 および E1/E2 イニシアチブを <a href="#rd-investment-roadmap">R&amp;D Investment Roadmap</a> に反映する
        </li>
        <li>
          選定された P1/P2 イニシアチブを T1/T2 として <a href="#public-roadmap">Public Roadmap</a> に反映する（注: 優先順位の逆転を防ぐため、GTM 優先度 T1/T2 をプロダクト優先度より高く設定することはできません）。
        </li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>
      <h3 id="#retrospective">Retrospective</h3>
      <p>スケジュール: Q<sub>n</sub> 第 1 週</p>
    </td>
    <td>
      <ul>
        <li>
          目標: 前回の計画サイクルから学びを得て、次回以降に改善すべき点を特定する。
        </li>
        <li>
          内容: 前回の計画イテレーションに関するフィードバックを収集・議論し、プロセスに反映する
        </li>
        <li>成果物: Q<sub>n-2</sub> 計画プロセスの振り返り（レトロスペクティブ）。</li>
        <li>オーナー: PLT/ELT</li>
        <li>参加者: セクションおよびステージレベルの計画担当者</li>
      </ul>
    </td>
  </tr>
</table>

## 成功指標

- 会社目標とロードマップの整合度
- 計画策定の効率性（計画とすり合わせに要した時間、工数見積もりの妥当性、顧客価値・品質・持続可能性のバランス）
- 計画と実行の精度（コミットメントに対する期日どおりのデリバリー）

## Commitment Change Request {#commitment-change-requests}

優先度 P1/E1 および P2/E2 としてコミット済みの機能について、スケジュール、スコープ、コスト、優先度、品質、またはリスクに重大な変更が生じる場合は、該当する PLT・ELT メンバーならびに CPO と CTO に対して **Commitment Change Request（コミットメント変更リクエスト）**を提出し、明示的な承認を得るとともに全ステークホルダーへ状況を共有する必要があります。

1. プロジェクトの DRI は、該当するインターロックエピックに新規スレッドとして内部ノート（コメント）を投稿し、そのコメントへのリンクを [\#r-and-d-roadmap-changes](https://gitlab.enterprise.slack.com/archives/C08G1GJLKN0) に共有して関係ステークホルダーにメンションします。意思決定者が迅速に判断・対応できるよう、エピックへのコメントは以下の定型フォーマットに沿って記載してください。

   ```text
   ### Proposing change to feature

   - Change Type: [select: Timeline / Scope / Cost / Priority / Quality / Risk]
   - What’s changing: <Priority from XX to YY>, <Delivery Milestone from YY.Y to ZZ.Z>, …
   - Background: [2-3 sentences describing the decision]
   - Impact: [optional, further detail on impact to customers / cost / list of projects that are dependent on this project + @ mentions of DRIs for those projects]
   - Proposed by: [Name of Product and Engineering DRI]
   - Approvers: [specific PLT, ELT members], CPO, CTO

   <more narrative / details of change, motivation, impact>

   /label ~"Interlock status::Change requested" ~"Interlock changed"
   ```

   注: 変更リクエストを取り下げた場合は、テンプレートによって付与されたラベルを元に戻すか削除してください。
2. エピックのコメントスレッド上で自由に議論を行います（必要に応じてミーティングを実施）。
3. CPO および CTO から変更に対する承認を得ます。
4. 承認されたら、変更リクエストを起票したチームメンバー（PM、EM など）が `"Interlock status::VP approved"` ラベルを付与します。

期日の遅延、スコープの大幅な縮小、その他顧客の期待を損なうあらゆる変更は「重大な変更」とみなされます。*迷った場合は、変更管理プロセスを通してください。*

## GitLab 上での運用プロセス

原則として、実装作業を公開リポジトリで進められる場合は、機密に関わる情報（顧客名、ARR への影響額、その他外部に公開すべきでない事業上の詳細など）のメモや議論には[内部ノート（Internal note）](https://docs.gitlab.com/user/discussions/#add-an-internal-note)を使用してください。

実装作業が `gitlab-org/` グループ外で行われる場合は、[所定のテンプレート](https://gitlab.com/groups/gitlab-org/-/epics/new?description_template=interlock_template)を使って別途インターロックエピックを作成してください。実際の実装作業へ簡単にたどり着いて詳細を確認できるよう、各インターロックエピックから対応するワークストリームエピックへリンクを張ります。インターロックエピックはインターロックプロセスに関するあらゆる議論の場として活用し、健全性（ヘルス）と進捗のサマリーを定期的に更新してください。

## R&D Interlock の計画スケジュール

- FY27Q2: 2025 年 9 月 1 日 〜 2025 年 9 月 30 日
- FY27Q3: 2025 年 10 月 15 日 〜 2025 年 11 月 15 日
- FY27Q4: 2025 年 12 月 8 日 〜 2026 年 1 月 30 日

## ベストプラクティス

1. **エピックの件数ではなく、事業目標との整合に注力する**
R&D Interlock の項目は、R&D の優先区分（Foundational、Revenue、Strategic）に直接紐づいている必要があります。事業の目的・目標と最も合致する取り組みに絞り込み、リーダー陣と直接すり合わせて認識が一致していることを確認してください。
2. **インターロックに割り当てるキャパシティの上限を守る**
インターロック項目が占める割合は、最大でもチームのキャパシティの 70% までに抑えてください。事業ニーズの変化やリソース・キャパシティ上の課題によって、R&D の優先事項を完遂するために追加の工数が必要になる場合があるため、これ以上の比率にすることは推奨しません。チームが確実に成果を届けられるよう、十分な余力を残しておいてください。
3. **コミットメントの重みを常に意識する**
チームがインターロック項目にコミットするということは、その取り組みを最優先し、他のイニシアチブの優先度を下げる覚悟を持つことを意味します。
4. **部門横断で優先順位を揃える**
他チームのプロダクトやデリバリーとインターロックする場合、GitLab の事業目標を達成するために自チームの担当分を責任を持って推進し、他の作業の優先度を下げることにコミットしたことになります。
5. **早い段階から計画に着手する**
継続的な計画プロセスを進めるうえで、可能な限り早い段階からチーム間の連携を始めることが極めて重要です。関係ステークホルダーがすり合わせのための時間を確実に確保できるよう、インターロック計画期間の中盤にあらかじめ同期ミーティングの予定枠を押さえておくことをお勧めします。

### GitLab のプロダクトロードマップ R&D Interlock プロセス

<table>
    <tr>
        <th>段階</th>
        <th>手順</th>
        <th>アウトカム</th>
    </tr>
    <tr>
        <td><strong>1. Feature Alignment</strong></td>
        <td>
            <ol>
                <li><strong>PM または EM:</strong> インターロックテンプレートを使ってエピックを作成する</li>
                <li><strong>PM:</strong> エピックの初期説明、顧客への影響、および利用拡大と売上における目標成果を明記したビジネスケースを追記する</li>
                <li><strong>EM:</strong> "Interlock status::New/Proposal in progress" ラベルを付与する</li>
                <li><strong>EM:</strong> セクション、ステージ、グループの各ラベルを付与する</li>
                <li><strong>PM:</strong> エピック上で EM と UX にメンションして協働を開始し、初期スコープ、実現性、UX のリソース要件について合意する</li>
                <li><strong>UX:</strong> デザインのスコープと実現可能性についてインプットを提供する</li>
            </ol>
        </td>
        <td>
            <ul>
                <li>初期情報を記載したエピックの作成完了</li>
                <li>P / E トラックの初期区分の特定</li>
                <li>必要な UX リソースの特定</li>
                <li>ステージレベルでの認識一致</li>
            </ul>
        </td>
    </tr>
    <tr>
        <td><strong>2. R&D Alignment Discussion</strong></td>
        <td>
            <ol>
                <li><strong>EM:</strong> 技術的詳細、評価、スコープ定義、予算・工数情報、想定マイルストーン、事前精査（デューデリジェンス）結果を追記する</li>
                <li><strong>UX:</strong> デザインの複雑さの評価と必要なリソースを追記する</li>
                <li><strong>PM + EM + UX:</strong> エピック上で協働・議論する（コメントまたは同期ミーティング）</li>
                <li><strong>PM、EM または UX:</strong> 方針を確認し、"Interlock status::Ready for review with alignment across the PM, EM and UX" に更新する</li>
                <li><strong>EM:</strong> 適切な優先度ラベル（P1/P2/P3 または E1/E2/E3）を付与する</li>
                <li><strong>PM:</strong> GPM / Director にメンションしてレビューを依頼する</li>
            </ol>
        </td>
        <td>
            <ul>
                <li>技術面および UX 面の評価が完了したエピック</li>
                <li>P / E 優先度の設定完了</li>
                <li>リーダーシップレビューの準備完了</li>
            </ul>
        </td>
    </tr>
    <tr>
        <td><strong>3. GPM/Director Review</strong></td>
        <td>
            <ol>
                <li><strong>GPM + Eng Director + UX Director:</strong> エピックの詳細をレビューする</li>
                <li><strong>GPM + Eng Director + UX Director:</strong> コメントで疑問点を確認する</li>
                <li><strong>GPM または Eng Director:</strong> 双方が承認で合意した場合、"Interlock status::GPM/Director approved" に更新する</li>
                <li><strong>GPM または Director:</strong> 双方が不承認で一致した場合、"Interlock status::Alternate proposed" に更新し、フィードバックを記載する</li>
                <li><strong>PM + EM + UX:</strong> 代替案が提示された場合は、フィードバックに対応してプロセスを再度進める</li>
            </ol>
        </td>
        <td>
            <ul>
                <li>GPM / Director 承認済みのエピック</li>
                <li>優先度レベルの妥当性確認完了</li>
            </ul>
        </td>
    </tr>
    <tr>
        <td><strong>4. GTM Alignment Discussion</strong></td>
        <td>
            <ol>
                <li><strong>PM + PMM:</strong> 社外公開の観点から P トラック項目をレビューする</li>
                <li><strong>PM + PMM:</strong> 社外コミュニケーション戦略を議論する</li>
                <li><strong>PM + PMM:</strong> GTM ティア案（T1/T2/T3）に合意する</li>
                <li><strong>PM:</strong> 該当する場合、適切な GTM ティアラベルを付与する</li>
                <li><strong>PM:</strong> VP にメンションして最終レビューを依頼する</li>
            </ol>
        </td>
        <td>
            <ul>
                <li>GTM ティア案（T1/T2/T3）の割り当て完了</li>
                <li>対象エピックへの GTM ティアラベルの付与完了</li>
            </ul>
        </td>
    </tr>
    <tr>
        <td><strong>5. VP Review</strong></td>
        <td>
            <ol>
                <li><strong>VP:</strong> エピックの詳細をレビューし、割り当ての優先順位を判断する</li>
                <li><strong>VP:</strong> R&amp;D の優先区分（Foundational、Revenue、Strategic）に照らして全エピックをレビューする。事業ニーズに基づいて優先順位を見直し、事業目標に対する重要度が相対的に低い項目にはインターロック非必須（Non-essential）ラベルを付与する。</li>
                <li><strong>VP:</strong> コメントで疑問点を確認する。</li>
                <li><strong>VP:</strong> "Interlock status::Non-essential" ラベルを付与した場合は、その判断理由をコメントに残す。</li>
                <li><strong>VP:</strong> 承認する場合は、"Interlock status::VP approved" に更新する</li>
                <li><strong>VP:</strong> 承認しない場合は、"Interlock status::Alternate proposed" に更新し、フィードバックを記載する</li>
                <li><strong>PM + EM + UX:</strong> 代替案が提示された場合は、フィードバックに対応してプロセスを再度進める</li>
                <li><strong>PM + EM + UX:</strong> エピックに非必須ラベル（"Interlock status::Non-essential"）が付与された場合は、その成果物の今後の進め方やキャパシティの調整（別の成果物へ注力先を切り替えるか、そのまま作業を継続するかなど）についてリーダーとすり合わせる</li>
            </ol>
        </td>
        <td>
            <ul>
                <li>VP 承認済みのエピック</li>
                <li>最終コミットメントの確定</li>
            </ul>
        </td>
    </tr>
    <tr>
        <td><strong>6. Executing</strong></td>
        <td>
            <ol>
                <li><strong>EM:</strong> エピックのステータスラベルを "R&D roadmap status::Executing" に更新する</li>
                <li><strong>EM:</strong> 毎週、エピックのヘルスステータスラベルを更新する</li>
                <li><strong>EM:</strong> 新たに判明したリスク、依存関係、スケジュールの変化を記録する</li>
                <li><strong>EM:</strong> 作業開始に伴い、実装用エピックへのリンクを追加する</li>
                <li><strong>EM/UX:</strong> リスクや依存関係が判明した時点で随時記録する</li>
            </ol>
        </td>
        <td>
            <ul>
                <li>週次でのヘルスステータス更新</li>
                <li>透明性の高いデリバリー状況の可視化</li>
                <li>リスクの早期発見</li>
            </ul>
        </td>
    </tr>
</table>

### R&D Interlock プロセスの定期レビュー

直近 2 四半期のインターロック対象エピックについて、**EM** は以下を実施します。

- 対象項目をレビューし、デリバリーの達成確度を検証する
  重大な依存関係やリスクがある場合は適切に管理し、見直しやスケジュール変更に向けてリーダー陣に懸念事項を共有する
- 適切なデリバリーマイルストーンが設定されていることを確認する
- ヘルスステータスラベルが最新かつ正確な状態に保たれていることを確認する

**PM** は、ビジネスケースならびに利用拡大と売上における目標成果が引き続き有効であることを確認します。

### このプロセスを使わないケース

すべての開発業務でこのインターロックプロセスを経る必要はありません。部門横断での調整や大規模なリソースのコミットメント、GTM 連携を必要としない通常の開発業務では、これまでどおり標準のワークストリームエピックや Issue を使用できます。R&D Interlock プロセスは、GitLab プラットフォーム全体における Foundational、Revenue、Strategic の各優先区分のうち、優先度の高い事業目標に限定して適用します。

### メリット

R&D Interlock プロセスを通じて提案された取り組みには、以下のメリットがあります。

- **経営層レベルでの可視化**: このプロセスに乗った項目は、組織の最上位層まで可視化されます
- **GTM（市場展開）との連携**: 顧客向けの項目は `GTM tier` に応じて GTM 計画に組み込まれ、営業およびマーケティングとの連携がスムーズになります
- **リソースの確実なコミットメント**: 指定された達成確度に基づく正式なエンジニアリングコミットメントが得られます。すなわち、担当チームはその投資項目の完遂にコミットし、その分ほかの作業の優先度を下げて取り組みます
- **部門横断での優先順位の一致**: Product、Engineering、GTM の各チーム間で優先順位の認識が確実に揃います
- **社外への発信**: 選定された項目は、公開ロードマップや顧客向けロードマップに掲載される場合があります

### 提案候補の作成手順

1. 既存のエピックが `gitlab-org` 外にある場合は、**エピックを新規作成する**
   1. [`gitlab-org](https://gitlab.com/gitlab-org) グループ内に新しいエピックを作成します（[手順ドキュメント](https://docs.gitlab.com/user/group/epics/manage_epics/#create-an-epic)）
   1. [interlock_template](https://gitlab.com/groups/gitlab-org/-/epics/new?description_template=interlock_template) エピックテンプレートを、既存エピックの場合は[内部ノート](https://docs.gitlab.com/user/discussions/#add-an-internal-note)にコピーし、新規エピックの場合はテンプレートとして選択します
1. **必要事項を記入する**
   1. テンプレートの全セクションを記入します
   1. 各 DRI（PM、EM、UXPD および PDM）を割り当てます
   1. 適切なラベルを付与します（[ラベルガイド](https://gitlab.com/groups/gitlab-org/gitlab-rd-planning/-/wikis/R&D-Interlock-Process-Dashboard#labels-guide)を参照）
      - 注: 候補がコミットに至らなかった場合は、インターロック専用のラベルをすべて外してください。
   1. 目標マイルストーンを設定します
1. **プロセス全体を通じてインターロックステータスを更新する**
   1. 議論の進行に合わせてインターロックステータスを更新します
   1. 四半期が始まったら、毎週ヘルスステータスを更新します
   1. リスクや依存関係が判明した時点で随時記録します

### インターロックコミットメントの確認方法

四半期ごとのインターロックコミットメントは、[R&D Interlock Dashboard](https://gitlab.com/groups/gitlab-org/-/wikis/CXO-Operational-Dashboards/R&D-Interlock-Dashboard) で確認できます。

グループ、ステージ、またはセクション向けのカスタム GLQL ビューの作成についてサポートが必要な場合は、`@amandarueda` まで声をかけてください。

### コミットメント確定後の変更

インターロックでコミットした項目に変更が生じた場合は、以下の手順に沿ってエピックに[適切なラベル](#labels-guide)が維持されるようにしてください。

1. インターロック項目の内容を変更する場合は、[Commitment Change Request](#commitment-change-requests) プロセスを使用します。
1. コミット済みのインターロック項目をロードマップから取り下げる場合は、以下を行ってください。
   1. 取り下げの理由を説明する内部ノートを追加します（[Commitment Change Request](#commitment-change-requests) テンプレートを使用していた場合は、変更リクエスト用のラベルを外してください）。
   1. {{< label name="Interlock status::Canceled" color="#d77092" >}} ラベルを付与します。
   1. GTM ラベルが付いている場合は削除します。
   1. 廃止済みの `Investment theme` ラベルが付いている場合はすべて削除します。
   1. 上記以外のインターロック関連ラベルはすべてそのまま残します。

### ラベルガイド {#labels-guide}

| ラベル | 値 | 目的 |
| -------------------------- | -------------------- | ------------------- |
| Interlock candidate | {{< label name="Interlock candidate" color="#854bbe" >}} | R&D Interlock プロセスの対象エピックであることを示す。エピックテンプレートから自動的に付与される |
| Section | {{< label name="section::analytics" color="#f0ad4e" light="true" >}} <br> {{< label name="section::growth" color="#f0ad4e" light="true" >}} <br> {{< label name="section::ops" color="#f0ad4e" light="true" >}} <br> *同シリーズの他ラベルも利用可能...* | 取り組みが属する上位の組織セクションを示し、部門横断での絞り込みを可能にする |
| Stage | {{< label name="devops::plan" color="#e44d2a" >}} <br> {{< label name="devops::create" color="#e44d2a" >}} <br> {{< label name="devops::verify" color="#e44d2a" >}} <br> *同シリーズの他ラベルも利用可能...* | 取り組みを担当するプロダクトステージを指定する。ステージリーダーが自領域の全コミットメントを一覧できるようにする |
| Group | {{< label name="group::authorization" color="#a8d695" light="true" >}} <br> {{< label name="group::dedicated" color="#a8d695" light="true" >}} <br> {{< label name="group::planner intelligence" color="#a8d695" light="true" >}} <br> *同シリーズの他ラベルも利用可能...* | 実装を担当する具体的なチームを識別し、各チームが自チームのコミットメントだけを絞り込めるようにする |
| Interlock priority | {{< label name="Interlock Priority::E1" color="#cd5b45" >}} <br> {{< label name="Interlock Priority::E2" color="#cd5b45" >}} <br> {{< label name="Interlock Priority::E3" color="#cd5b45" >}} <br> {{< label name="Interlock Priority::P1" color="#cc338b" >}} <br> {{< label name="Interlock Priority::P2" color="#cc338b" >}} <br> {{< label name="Interlock Priority::P3" color="#cc338b" >}} | プロダクト主導（P1/P2/P3）およびエンジニアリング主導（E1/E2/E3）の両イニシアチブについて、達成確度とコミットメント水準を示す。<br><br> - P1/E1: リソースを完全にコミットし、達成確度 100% でデリバリーすることを示す。<br> - P2/E2: 達成確度 80% でのデリバリーを示す。<br> - P3/E3: 達成確度 50% を示し、P1/P2 または E1/E2 項目の達成が危ぶまれる場合は優先度が下げられる場合がある。<br><br> プロダクト優先度（P）ラベルは顧客向け機能に使用し、エンジニアリング優先度（E）ラベルは社内公開のみの技術的改善に使用する。 |
| Go-to-market tier | {{< label name="GTM tier::Tier 1" color="#067aef" >}} <br> {{< label name="GTM tier::Tier 2" color="#067aef" >}} <br> {{< label name="GTM tier::Tier 3" color="#067aef" >}} | 顧客や社外ステークホルダーへ発信される一部のプロダクト主導イニシアチブに付与され、Go-To-Market 上の優先度と公開範囲を表す。<br><br> - Tier 1: 機能の一般提供（GA）と顧客導入事例（カスタマーリファレンス）が必要であり、差別化のストーリーを打ち出すもの。極めて高いデリバリー確度が求められ、社外にコミットメントとして発信される。<br> - Tier 2: ストーリー全体をつなぐ主要な機能アップデートを含む。戦略的重要度は Tier 1 ほど高くないものの、ブログ記事やメディア取材の対象となり得る注目機能。正式な早期アクセスやベータプログラムを経る必要はないが、広く利用可能になっている必要があり、顧客導入事例は必須要件ではなく「あると望ましい」位置づけとなる。顧客に案内できる高い達成確度が求められる。<br> - Tier 3: 社外に方向性として共有される場合がある項目。大がかりな GTM 施策は行わない通常の月次リリース項目だが、月次リリースノートや場合によってはブログ記事などの発信に含めることが望ましい。<br><br> GTM ティアは協働フェーズで議論された後、第 10 週の GTM Alignment Discussion にて Marketing および Sales のリーダーシップ層により確定される。優先順位の逆転を防ぐため、GTM 優先度ティアは対応するプロダクト優先度（P1 〜 P3）より高く設定してはならない。 |
| [Feature release state](https://docs.gitlab.com/development/documentation/experiment_beta/) | {{< label name="Feature state::Experiment" color="#dc143c" >}} <br> {{< label name="Feature state::Beta" color="#dc143c" >}} <br> {{< label name="Feature state::GA" color="#dc143c" >}} | 該当する場合、リリース時点での目標機能ステータス（ワークアイテムのタイトルと一致するもの）を示す。絞り込みに不可欠 |
| 投資テーマ（廃止） | {{< label name="Investment theme::AI across SDLC" color="#1b694f" >}} <br> {{< label name="Investment theme::Core DevOps" color="#1b694f" >}} <br> {{< label name="Investment theme::Security & Compliance" color="#1b694f" >}} | 廃止済みのため、新規エピックには付与しないこと。以前は FY26 の全社戦略における投資領域と取り組みを紐づけるために使用していたが、現在は R&D の優先区分（Foundational、Revenue、Strategic）に置き換わっている。既存エピックには残っている場合がある。 |
| Subscription tier | {{< label name="GitLab Free" color="#8e44ad" >}} <br> {{< label name="GitLab Premium" color="#8e44ad" >}} <br> {{< label name="GitLab Ultimate" color="#8e44ad" >}} | その機能が含まれる GitLab サブスクリプションプランを指定する。GTM 施策の計画に役立つ |
| Platform | {{< label name="platform: GitLab.com" color="#f2be02" light="true" >}} <br> {{< label name="platform: dedicated" color="#f2be02" light="true" >}} <br> {{< label name="platform: dedicated for gov" color="#f2be02" light="true" >}} <br> {{< label name="platform: self-managed" color="#f2be02" light="true" >}} | その機能が提供されるデリバリープラットフォームを示す |
| Quarters | {{< label name="FY27::Q1" color="#cc338b" >}} <br> {{< label name="FY27::Q2" color="#cc338b" >}} <br> {{< label name="FY27::Q3" color="#cc338b" >}} <br> *同シリーズの他ラベルも利用可能...* | 計画および進捗追跡における目標デリバリー四半期を示す。期間での絞り込みに不可欠 |
| Interlock status labels | {{< label name="Interlock status::New/Proposal in progress" color="#d77092" >}} <br> {{< label name="Interlock status::Alternate proposed" color="#d77092" >}} <br> {{< label name="Interlock status::Ready for review" color="#d77092" >}} <br> {{< label name="Interlock status::GPM/Director approved" color="#d77092" >}} <br> {{< label name="Interlock status::Non-essential" color="#d77092" >}} <br> {{< label name="Interlock status::VP approved" color="#d77092" >}} <br> {{< label name="Interlock status::Changed requested" color="#dc143c" >}} <br> {{< label name="Interlock status::Canceled" color="#d77092" >}} <br> {{< label name="R&D roadmap status::Executing" color="#c21e56" >}} <br> {{< label name="R&D roadmap status::Completed" color="#c21e56" >}} | インターロックプロセスにおけるエピックの現在ステータスを追跡する。各レビューステージの進行に合わせて更新され、ボード表示やレポート出力に利用される |
| Interlock changed | {{< label name="Interlock changed" color="#808080" >}} | [Commitment Change Request](#commitment-change-requests) を通じて、コミット済み項目に対する変更が承認されたエピックを識別する |
| Interlock committed | {{< label name="Interlock committed" color="#e5a294" light="true" >}} | R&D Interlock プロセスを通じて確定・コミットされたエピックを識別する |
| Health | {{< label name="health::on track" color="#009966" >}} <br> {{< label name="health::needs attention" color="#ed9121" >}} <br> {{< label name="health::at risk" color="#dc143c" >}} | 実行フェーズにおけるデリバリーリスクを示す。四半期開始後に EM が毎週更新し、リーダーシップ層がフォローの必要な項目を把握するのに役立つ <br><br> *（注: エピックボードで標準の[ヘルスステータス](https://docs.gitlab.com/user/group/epics/manage_epics/#health-status)機能を利用できるようになるまでの間、ラベルで代用しています）* |

### 今後の機能強化

Plan ステージでは今年、このインターロックプロセスを直接改善する数多くの機能を含む充実したプロダクトロードマップを予定しています。今後予定されている以下の機能をご確認いただき、さらなる改善アイデアがあればぜひお寄せください！

- **エピックマイルストーン** - 四半期ラベルを正式なマイルストーン機能に置き換え、マイルストーンのバーンダウンチャートを含めて四半期の進捗を一目で把握できるようにする
- **カスタムフィールド** - ラベルの代わりに専用フィールドを使用することで、ラベルの乱立を抑える
- **ボード機能の強化** - スイムレーン（横軸でのグループ化）の選択肢を拡充し、フィルターや保存ビューの数を減らす
- **メタデータ表示のカスタマイズ** - 表示項目を制御できるようにし、経営層向けビューから不要な情報を省いて見やすくする

## よくある質問（FAQ）

<summary>クリックして展開</summary>

1. **Q:** なぜ Issue ではなくエピックを使っているのですか？
   - **A:** 今後 Plan の機能が成熟するのに合わせて、このプロセスをロードマップビュー上で扱えるようにし、最終的にはワークストリームと戦略（計画）を結びつけてドリルダウンや進捗確認ができるようにすることを目指しているためです。

1. **Q:** なぜ `gitlab-org` とは別のグループを作ってエピックを管理しないのですか？
   - **A:** SRE チームが安全性を維持しなければならない社内グループがすでに数百にのぼることがわかりました。管理対象をさらに増やすのではなく、「退屈な解決策（Boring Solution）」として既存の `gitlab-org` グループを使うことにしました。もしノイズや懸念が生じるようであれば、改めて判断を見直します。

1. **Q:** ラベルではなく標準のヘルスステータスウィジェットを使えない理由は何ですか？
   - **A:** エピックボードで標準の[ヘルスステータス](https://docs.gitlab.com/user/group/epics/manage_epics/#health-status)機能を利用できるようになるまでの間、ラベルでヘルスステータスを管理しています。

1. **Q:** このプロセス用に自分専用のビューを保存しても構いませんか？
   - **A:** もちろんです。絞り込み条件やラベルの使い分けについて不明な点があれば気軽にお知らせください。

1. **Q:** 顧客情報に言及するため、エピックを機密（Confidential）に設定する必要がありますか？
   - **A:** インターロックに関する議論には、原則として[内部ノート](https://docs.gitlab.com/user/discussions/#add-an-internal-note)を使用してください。実装内容そのものを非公開にする必要がある場合は、[エピックを機密に設定](https://docs.gitlab.com/user/group/epics/manage_epics/#make-an-epic-confidential)してください。

1. **Q:** インターロック計画用のエピック作成は、EM と PM のどちらが担当しますか？
   - **A:** どちらが作成しても構いません。エンジニアリングデリバリーのプログラム管理は EM が担うため、P と E のどちらの優先度であっても、デリバリーの詳細、マイルストーン、ヘルスステータスは EM が最新の状態に保ちます。P 優先度の項目については、PM がビジネスケース、顧客への影響、利用拡大と売上における具体的な目標成果を追記します。

1. **Q:** インターロック完了後にスケジュールを調整する方法がよくわかりません。デリバリー時期を前倒しまたは後ろ倒しすることはできますか？
   - **A:** 調整が必要な場合は、[変更リクエスト](#commitment-change-requests)を使用してください。リーダーシップ層の適切な承認を得ることで、デリバリー時期を前倒しまたは後ろ倒しに更新できます。

1. **Q:** 現在、スケジュールどおりの達成が難しい状況です。他チームとのインターロックを進めていますが、連携先チームの状況に不透明な部分があります。見通しが明確でない場合は、そもそもインターロックを行うべきではないのでしょうか？
   - **A:** いいえ、不透明な点があってもチーム間で協力してインターロックを進めてください。プロセス自体にもまだ詰めるべき曖昧な部分が残っています。開発上の不確定な領域について見通しが立ち次第、連携と実行に正式にコミットする形で構いません。現時点では、「さらなるすり合わせに追加情報が必要であり、100% の確実性はない場合がある」という前提を置いたうえで、設定された期日に向けて進めてください。各期日はあくまで各フェーズに十分な時間を確保し、プロセスを遅滞なく進めるための目安であり、今後の計画サイクルに向けて引き続き見直していきます。

1. **Q:** 現在のプロセスを進めるうえで困っており、詳しいガイダンスが必要です。どこに相談すればよいですか？
   - **A:** インターロックプロセスに関する質問は、[`#r-and-d-planning-leads` Slack チャンネル](https://gitlab.enterprise.slack.com/archives/C08ESJBC0VB)に投稿してください。また、計画期間中は毎週、計画期間外は月 1 回、R&D Interlock オフィスアワーを開催しています。参加して質問したり、インターロックの最新状況を確認したりできます。なお、アジェンダ（ノート）に事前質問の記載がない回はキャンセルされます。

</details>
