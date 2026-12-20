---
title: 計画外のアップグレード停止ワークフロー
upstream_path: /handbook/engineering/workflow/unplanned-upgrade-stop/
upstream_sha: 8fce82673398dbfad74c667e7b35eb75d101d55d
translated_at: "2026-11-14T08:41:43+00:00"
translator: claude
stale: false
lastmod: "2026-11-11T16:10:12+01:00"
---

計画外のアップグレード停止（unplanned upgrade stop）が発生すると、アップグレードを完了するためにロールバックや追加のメンテナンス作業が必要になるため、顧客に大きな支障が生じます。そのため、計画外のアップグレード停止はインシデントとして扱う必要があります。以下では、インシデント解決プロセスの各段階と、担当チームおよび DRI（Directly Responsible Individual）が取るべき手順を説明します。

ワークフローの概要:

1. **計画外のアップグレード停止を検出する**: 計画外のアップグレード停止の事象を特定します。
2. **アップグレードのバグを解決する**: 修正をバックポートするか、新しい経由バージョンを含めるようアップグレードパスを更新します。
3. **計画外のアップグレード停止の根本原因分析（RCA）を実施する**: 発生原因を究明し、将来の再発を防止します。

## 計画外のアップグレード停止とは？

計画外のアップグレード停止とは、[アップグレードパス](https://docs.gitlab.com/ee/update/index.html#upgrade-paths)上で経由が必須となるバージョン（アップグレード停止ポイント）の必要性を事前に周知できていなかった事態を指します。詳細は[計画外のアップグレード停止に関するドキュメント](https://docs.gitlab.com/ee/development/avoiding_required_stops.html)を参照してください。

計画外のアップグレード停止の最も多い原因はデータベースマイグレーションのエラーです（例: [16.[012] でのマイグレーションエラー](https://gitlab.com/gitlab-org/gitlab/-/issues/423895)）。必須停止が必要になるその他の主な原因については、[必須停止の回避に関するドキュメント](https://docs.gitlab.com/ee/development/avoiding_required_stops.html#causes-of-required-stops)に記載されています。

### 計画外のアップグレード停止の深刻度

顧客への影響度に基づく計画外のアップグレード停止の深刻度（Severity）は以下のとおりです。

1. 新たなアップグレード停止の導入が必要になるアップグレードエラー（修正やバックポートが不可能なもの） - `~"severity::1"` に `~"unplanned-upgrade-stop"` ラベルを付与
   - 例: [16.[012] の計画外のアップグレード停止](https://gitlab.com/gitlab-org/gitlab/-/issues/423895)
2. 新たな必須停止の導入は不要なアップグレードエラー（修正・バックポートが可能なもの） - `~"severity::1"`
   - 例: [修正がバックポートされた 16.10 のマイグレーションエラー](https://gitlab.com/gitlab-org/gitlab/-/issues/451760)
3. 新たな必須停止の導入は不要で、顧客への影響も最小限にとどまるアップグレードエラー - `~"severity::2"` / `~"severity::3"` / `~"severity::4"`
   - 例: バックアップ / リストアを用いて GitLab インスタンスを移行した際に顧客環境でアップグレードエラーが発生した [issue#448948](https://gitlab.com/gitlab-org/gitlab/-/issues/448948#note_1842489335)

## 計画外のアップグレード停止の検出

_（DRI: Support チーム、または問題を検出したチーム / 個人）_

1. 顧客による Issue がまだ作成されていない場合は、[バグテンプレート](https://gitlab.com/gitlab-org/gitlab/-/blob/master/.gitlab/issue_templates/Bug.md?ref_type=heads)を使用してエラーの Issue を作成します。
1. 簡潔な概要、顧客への影響、および検出経緯を記載した[計画外のアップグレード停止の RCA Issue](https://gitlab.com/gitlab-org/gitlab/-/blob/master/.gitlab/issue_templates/rca_upgrade_stop.md)を作成します。
1. 該当バグを担当するエンジニアリングチームの PM または EM に RCA Issue を割り当てます。
1. Slack の [#f_gitlab_upgrades](https://gitlab.enterprise.slack.com/archives/C04FXB5CP08) チャンネルに投稿して共有します。

## 計画外のアップグレード停止の解決

_（DRI: 該当バグを担当するチームの Engineering Manager (EM) が指名）_

1. EM が深刻度を確認し、バグ解決の DRI を指名します。
1. DRI は可能な限り迅速にバグの解決に取り組みます。最優先事項は修正方法を見つけることです。
1. 顧客のブロックを解消できる回避策（ワークアラウンド）がある場合は、DRI がバグ Issue に追記します。
1. DRI は修正をバックポート可能かどうかを判断します。バックポートが不可能な場合は Distribution チームと連携してアップグレードパスを更新し、当面の解決策として[計画外の停止を事後追加](https://docs.gitlab.com/ee/development/avoiding_required_stops.html#retroactively-adding-required-stops)します。
1. EM が計画外のアップグレード停止の RCA を実施する DRI を指名します。
1. RCA の DRI が根本原因分析を実施し、是正措置を起票します。
1. RCA の DRI が Developer Experience チームと連携してテストカバレッジを分析し、是正措置を起票します。
1. EM が RCA の深刻度に応じて [GitLab の Priority ラベル](/handbook/product-development/how-we-work/issue-triage/#priority)のガイドラインに従い、是正措置の優先順位を決定します。

## メトリクス

根本原因分析（RCA）の Issue は、計画外のアップグレード停止に関するメトリクスを収集し、
バグの深刻度と影響範囲を可視化するのに役立ちます。アップグレードに関するすべての RCA の一覧は、
[`~RCA` および `~upgrades` ラベルが付いた GitLab プロジェクトの Issue](https://gitlab.com/gitlab-org/gitlab/-/issues/?sort=created_date&state=all&label_name%5B%5D=RCA&label_name%5B%5D=upgrades&first_page_size=20)で確認できます。

## リンク

- [必須停止の回避](https://docs.gitlab.com/ee/development/avoiding_required_stops.html)
- [必須停止の追加](https://docs.gitlab.com/ee/development/database/required_stops.html)
- [計画済みアップグレード停止 issue#358417](https://gitlab.com/gitlab-org/gitlab/-/issues/358417)
