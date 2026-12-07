---
title: Growth での Staff+ エンジニアとの連携
description: "Growth のイニシアチブに Staff+ エンジニアの参加を依頼するタイミングと方法、Staff+ エンジニアと Engineering DRI の役割の関係"
upstream_path: "/handbook/engineering/development/growth/staff-plus-engagement/"
upstream_sha: 5ae72d6bca3a19c307a70ea6410b7d685cbe4221
translated_at: "2026-12-07T21:06:16+00:00"
translator: codex
stale: false
lastmod: "2026-12-07T12:12:15-05:00"
---

## 概要 {#overview}

Growth には、複数のチームにまたがる仕事を担う Staff+ エンジニアがいます。このページでは、どのタイミングで参加を依頼するか、イニシアチブごとにどの役割を担うか、その役割が[大規模イニシアチブのエンジニアリング DRI](engineering_dri)とどう関係するかを説明します。

この指針の基礎となる [Engineering IC のリーダーシップ](/handbook/engineering/careers/ic-leadership/)では、Staff+ の 4 つの役割類型（Tech Lead、Architect、Solver、Right Hand）を挙げ、Staff+ エンジニアにはそのすべてに当てはまる行動が期待されると説明しています。Staff+ エンジニアが担う役割はイニシアチブごとに異なります。このページは、チームが状況を踏まえて役割を選ぶためのものです。

## Staff+ エンジニアに参加を依頼するタイミング {#when-to-involve-a-staff-engineer}

以下のいずれかに当てはまる場合は、イニシアチブが[問題の検証](initiative_refinement_estimation#problem-validation)に入った時点で Staff+ エンジニアに参加を依頼してください。Engineering <abbr title="Directly Responsible Individual">DRI</abbr> の任命や作業の分割に先立って依頼します。

1. イニシアチブが複数のチーム、グループ、コードベースにまたがるか、Growth の外で担当する作業に依存している。
1. 今後の作業の土台となる基盤、パターン、標準を確立する。
1. 他のチームとの責任範囲の境界が不明確か、その境界について意見が分かれている。
1. 技術的なアプローチが定まらず、スパイクや[設計ドキュメント](/handbook/engineering/architecture/design-documents/)が必要である。
1. 対外的な期日が決まっているか、事業上の注目度が高い。
1. セキュリティ、データの完全性、パフォーマンス、信頼性などの面で大きな技術的リスクがある。
1. 共通プロセスや AI ツールなど、Growth のエンジニアの仕事の進め方を変える。

要件が明確で 1 チームで完結する機能開発や、定型的なデリバリーには、通常、Staff+ エンジニアの参加は必要ありません。

## 役割の選び方 {#choosing-the-role}

状況に合う役割類型を選び、そのうえで誰が Engineering <abbr title="Directly Responsible Individual">DRI</abbr> を務めるか決めます。

| 状況 | Staff+ エンジニアの役割 | Engineering DRI |
|-----------|-------------|-----------------|
| 特に難しい問題、仕様が十分に定まっていない問題、不確実性が特に高い問題 | **Solver** は、複雑さを扱いやすい水準に抑えられるまで最初の数回のイテレーションを担当し、その後引き継ぎます | 最初は Staff+ エンジニアが務め、その後ほかのエンジニアに引き継ぎます |
| 複数チームにまたがる作業や基盤となる作業 | **Architect** は、技術的な方向性、スコープの線引き、設計レビューに責任を持ちます | Staff+ エンジニアまたはほかのエンジニア |
| 大部分が Growth 内で完結する大規模な作業 | **Tech Lead スポンサー**は、作業の分割内容をレビューし、定期的に状況を確認して、エスカレーションを支援します | 成長の機会として、ほかのエンジニアが務めます |
| リーダーの意思決定に技術的な見解が必要な場合 | **Right Hand** は、人員配置、投資、責任の所在について EM、PM、Director に助言します | 該当なし |

Growth では、Engineering <abbr title="Directly Responsible Individual">DRI</abbr> がイニシアチブの [Tech Lead の役割](/handbook/engineering/careers/ic-leadership/tech-lead/)を担います。Tech Lead スポンサーを務める Staff+ エンジニアは、その役割を引き取ることなく担当者を支援します。

原則として、Engineering <abbr title="Directly Responsible Individual">DRI</abbr> にはほかのエンジニアを優先し、Staff+ エンジニアはスポンサーを務めます。Engineering のカウンターパートは、問題の検証段階でエピックに担当者として指名されたエンジニアで、通常はその人が Engineering <abbr title="Directly Responsible Individual">DRI</abbr> になります。問題の検証段階で、Product Manager、Product Designer、Engineering のカウンターパートが Staff+ エンジニアと一緒にこの役割分担を決めます。合意に至らない場合は、チームの余力と、そのイニシアチブで何が求められるかを踏まえて Engineering Manager が決定します。Engineering Manager は後から担当者を変更することもできます。決定時や変更時には、その理由をエピックに記録します。Tech Lead は職位を問わず、どのエンジニアでも担当できます。Staff+ エンジニアが自ら作業を引き受ける代わりにほかの人が主導できるよう支援すると、[テクニカルレバレッジ](/handbook/engineering/careers/ic-leadership/#technical-leverage)が高まります。

十分な経験を持つほかのエンジニアが担当できない場合や、主な課題がデリバリーの調整よりもチーム間にまたがる技術的な不確実性にある場合は、Staff+ エンジニアが Engineering <abbr title="Directly Responsible Individual">DRI</abbr> を務めます。

## 責任分担 {#responsibilities}

| 担当領域 | 責任者 |
|------|-------|
| 何をなぜ開発するか、優先順位、スケジュール | Product Manager |
| 人員配置とキャパシティ計画 | Engineering Manager |
| デリバリーに必要な作業の分割、進捗報告、進行状況の管理 | Engineering DRI |
| 技術的な方向性、スコープの線引き、チーム横断の技術的リスク | Architect または Solver を務める Staff+ エンジニア。それ以外は Engineering DRI |
| 他のチームへの最初の連絡と責任分担についての合意 | Architect または Solver を務める Staff+ エンジニア。それ以外は Engineering DRI |

Product Manager は相手チームの Product Manager と優先順位やスケジュールをすり合わせます。最初の連絡が済んだら、Engineering <abbr title="Directly Responsible Individual">DRI</abbr> が依存関係を調整します。

Staff+ エンジニアが Tech Lead スポンサーまたは Right Hand を務める場合は、技術的な方向性やレビューについて助言します。どの役割を担う場合も、キャパシティ計画は Engineering Manager が、優先順位付けは Product Manager が引き続き担当します。

## 参加を依頼する方法 {#how-to-engage}

1. 問題の検証段階で、エピック、Issue、または設計ドキュメントで Staff+ エンジニアにメンションし、依頼したい役割を伝えてください。Staff+ エンジニアの一覧は [Growth リーダーシップとチーム](/handbook/engineering/development/growth/#growth-leadership--teams)にあります。
1. 簡単な質問は [#sd_growth_engineering](https://gitlab.slack.com/channels/sd_growth_engineering)に投稿し、回答をチーム全員が確認できるようにしてください。
1. Engineering のカウンターパートが決まったら、Staff+ エンジニアの役割をエピックに記録してください。
