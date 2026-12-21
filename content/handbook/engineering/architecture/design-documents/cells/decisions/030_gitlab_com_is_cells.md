---
title: "Cells ADR 030: GitLab.com はすべての Cell の集合"
description: "GitLab.com は、レガシー Cell を含むすべての Cell の集合です。Cells 導入前のインフラは「GitLab.com」と区別して「レガシー Cell」と呼びます。機能やサービスはすべての Cell で動作する必要があります。レガシー Cell に先にデプロイする場合も、そこだけで稼働するのは一時的な状態です。"
owning-stage: "~devops::tenant-scale"
group: cells-infrastructure
creation-date: "2026-12-21"
authors: ["@tkuah"]
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/cells/decisions/030_gitlab_com_is_cells/"
translator: codex
upstream_sha: 8a9d4b95295bbc1807c85556f97328f631899dd0
lastmod: "2026-12-21T13:19:17+13:00"
translated_at: "2026-12-21T21:09:48.052Z"
stale: false
---

## 背景

Cells 導入前に GitLab.com を支えていたインフラは、今後は[レガシー Cell](../goals.md#legacy-cell)という 1 つの Cell として稼働します。[Cell ID `1`](012_cell_unique_identifier.md)はこの Cell のために予約されています。
新しい Cell は GitLab Dedicated のツールでプロビジョニングし、Organization はレガシー Cell から新しい Cell に移行します。
一部の Organization は[期限を定めずレガシー Cell に残る可能性がある](../../organization/decisions/015_non_isolation_is_permanent.md)ため、レガシー Cell は今後も数ある Cell の 1 つとして稼働します。
[すべての Cell が単一の GitLab.com ドメインを共有する](../goals.md#all-cells-are-under-a-single-gitlabcom-domain)ため、どの Cell がサービスを提供しているかは、お客様にはわかりません。

レガシー Cell には既存のツールがそろい、現在のお客様も全員この Cell を利用しています。そのため、チームがレガシー Cell でしか動作しない機能を開発したり、そのようなサービスをデプロイしたりすることがあります。
そのたびに [Cell 間で利用できる機能の差](../_index.md#feature-parity)が広がり、Organization をレガシー Cell から移行できなくなります。こうした機能やサービスは、後から改修する必要があります。

## 決定事項

1. GitLab.com を構成するのは Cells です。GitLab.com はすべての Cell の集合であり、レガシー Cell はそのうちの 1 つです。
1. 設計文書、Issue、エピック、コード、会話で、Cells 導入前に GitLab.com を支えていたインフラを指すときは、「GitLab.com」と区別して「レガシー Cell」と呼びます。たとえば、「GitLab.com にデプロイした」ではなく「レガシー Cell にのみデプロイした」と書きます。
1. 機能やサービスは、すべての Cell で動作するように設計・実装する必要があります。レガシー Cell でしか動作しない機能を実装してはいけません。
1. 機能やサービスをまずレガシー Cell にデプロイし、後から他の Cell にもデプロイする場合、レガシー Cell だけで稼働するのは一時的な状態です。その時点でデプロイを完了とすることはできません。この方法をとるチームは、次の両方を行う必要があります。
   1. すべての Cell で動作するように機能やサービスを設計・実装します。
   1. すべての Cell にデプロイする計画を立て、Issue またはエピックで作業の進捗を追跡します。

   ここで定めているのは、機能やサービスをどの Cell で利用できるようにするかです。[ADR 022](022_ring_definition_for_protocells.md)で定めるリングへの自動デプロイの順序は対象外です。
1. [Topology Service](../topology_service.md)のように、設計上グローバルに提供するサービスは、すべての Cell を対象としているため、この決定の影響を受けません。

## この決定の影響

- 設計文書と準備状況のレビューでは、機能やサービスがすべての Cell でどのように動作するかを説明する必要があります。
- 実行先がレガシー Cell か他の Cell かによって処理を分岐させるコードには、その分岐が必要な理由と、分岐を削除する計画が必要です。
- レガシー Cell にしかデプロイしていない機能やサービスは、すべての Cell で動作するまでは未完成です。その機能やサービスが原因で、Organization を他の Cell に移行できなくなってはいけません。

## 代替案

### レガシー Cell を GitLab.com とみなし、Cells をその拡張と位置づける

この案では、まずレガシー Cell 向けに機能を開発し、他の Cell をサポートするかどうかや、いつサポートするかは各チームが判断します。
この案は採用しませんでした。Cell ごとに利用できる機能に差が生じ、レガシー Cell のお客様を他の Cell に移行すると、それまで利用できた機能の一部を失うためです。
