---
title: "顧客製品使用状況情報"
description: "GitLab の製品使用データポリシー"
upstream_path: "/handbook/legal/privacy/customer-product-usage-information/"
upstream_sha: "2acb6a36f5913874b3efaee9e3cfab167323ea96"
translated_at: "2026-12-05T08:19:01+00:00"
translator: claude
stale: false
lastmod: "2026-12-04T18:49:25+01:00"
---

GitLab は、無料のオープンソースソフトウェアおよび有料オファリング（総称して「ソフトウェア」）を通じて価値と機能を提供することに尽力しています。成長し続けるユーザーベースへのイノベーションとサポートを継続するために、ユーザーがソフトウェアをどのように活用しているかについての詳細な知識が役立ちます。これは、顧客やユーザーによるソフトウェアの使用から生成される特定のメトリクス（「メトリクス」）として収集されます。この目的を達成するため、GitLab はインスタンス、ネームスペース、またはユーザーレベルでソフトウェアの機能がどのように使用されているかについての情報を収集します。

インスタンスまたはネームスペースレベルのメトリクスは、そのインスタンスまたはネームスペース全体に関連するプロジェクト、パイプライン、Issue、マージリクエストの合計数など、合計カウントで構成されます。これらのメトリクスには、database_version や container_registry_enabled などのインスタンスまたはネームスペースの設定も含まれる場合があります。ユーザーレベルのメトリクスは、ユーザーが特定のページを閲覧したか、ソフトウェアの特定のボタンをクリックしたかなど、ソフトウェアとの特定のユーザーインタラクションに関連するイベントです。後続のセクションで説明する例外を除き、個々のユーザーの個人データは一般的に収集されません。

収集されるメトリクスは、Service Ping、Snowplow、License Sync の 3 つの収集サービスに分類されます（総称して「製品使用データ」）。各収集サービスの詳細は以下に記載されており、製品使用データが動作する適用ソフトウェアの種類、収集の頻度、収集されるメトリクスの種類が含まれます。

## 製品使用データを構成するデータ収集サービス {#what-are-the-data-collection-services-that-constitute-product-usage-data}

上述のとおり、GitLab が製品使用データを生成するために使用する 3 つの収集サービスがあり、これらによってより効率的に投資を行い、オープンソースおよび有料ソフトウェアの両方のオファリングを継続的に拡大できます。

### Service Ping（旧称：Usage Ping） {#service-ping-formerly-known-as-usage-ping}

*目的*：GitLab は Service Ping メトリクスを収集し、顧客との協力によって価値の帰属を加速し、投資対効果（ROI）目標を達成し、ソフトウェアによるビジネス成果を実現します。Service Ping メトリクスは、インスタンス、テナントまたはネームスペース全体に関連する集計カウントメトリクスと、特定の設定や機能の有効化に関する true/false メトリクスで構成されます。集計カウントは「全期間」形式と「28 日」形式で集計されます。Service Ping FAQ は[こちら](/handbook/customer-experience/csm/service-ping-faq/)をご覧ください。

*適用ソフトウェア*：Service Ping メトリクスは、Self-Managed 版、GitLab.com 版、および[Dedicated](https://about.gitlab.com/dedicated/)版のソフトウェアで収集されます。一般的に、「Service Ping」は個々の Self-Managed インストールおよび Dedicated から適用メトリクスを収集するテクノロジーの名称です。GitLab.com は本質的に GitLab がホストする Self-Managed インスタンスのマルチテナント版であるため、GitLab.com 向けの Service Ping のバージョンが実装されており、Self-Managed インスタンスで達成するものと同等の GitLab.com メトリクスを提供します。Self-Managed インスタンス専用の Service Ping の動作方法についての詳細は、[Service Ping ガイド](https://docs.gitlab.com/ee/development/internal_analytics/service_ping/)をご参照ください。

*設定*：Self-Managed および Dedicated の Service Ping ペイロードには、各 Self-Managed インストールおよび Dedicated テナントのインスタンスレベルメトリクスが含まれます。GitLab.com の Service Ping メトリクスは、GitLab.com インスタンス全体とすべての GitLab.com ネームスペースの両方に関連します。さらに、ページビューは GitLab.com で自動的に計測されます。

*収集される個人データ*：Service Ping メトリクスは集計されているため、これらのメトリクスは一般的に個人に関連せず、プロジェクトやユーザー名に関する情報を含みません。ただし、Service Ping メトリクスが識別可能な人物に関連する可能性がある 2 つの例外があります。

1 つ目の例外は、Self-Managed インスタンスまたは Dedicated のホスト名と IP アドレスの収集です。これらのメトリクスはインスタンスに関連することを意図していますが、ソフトウェアの種類によっては自然人の個人データが収集される可能性があります。例えば、Self-Managed インスタンスが個人の自宅サーバーにインストールされている場合、自宅の IP アドレスを取得する可能性があります。同様に、GitLab.com ネームスペースの収集は、命名規則によっては自然人の個人データを含む可能性があります。2 つ目の例外は、有料ライセンス情報の収集です。すべての Service Ping メトリクスはアクティブなライセンシーの名前、メールアドレス、会社名に関連付けられているため、Service Ping によって収集されるすべてのメトリクスはそのライセンシーに関連する可能性があります。

*データ共有*：Service Ping メトリクスは独立したサードパーティとは共有されません。データは Self-Managed インスタンス、Dedicated、または GitLab.com ネームスペースから[バージョンアプリ](https://version.gitlab.com/)と処理のためのデータウェアハウスに送信されます。これらは GitLab が管理するシステムです。

*収集頻度*：Self-Managed インスタンス、Dedicated、GitLab.com ネームスペース経由で収集される Service Ping は、週次で自動生成されます。データは生成後 1 日以内にデータウェアハウスに表示されます。Self-Managed インスタンスが実行しているバージョンを通じて計測されたメトリクスのみが利用可能です。例えば、バージョン 16.9 の開発中に計測されたメトリクスは、バージョン 16.9 以降を実行しているインスタンスで利用可能になります。

*オーナーシップ*：Service Ping は[GitLab Analytics Instrumentation Group](/handbook/engineering/gitlab-brain/event-platform/analytics-instrumentation/)が所有しています。

*データの種類*：Service Ping メトリクスは以下の 4 つのカテゴリに分類されています。

- **運用データ**：運用データは、ソフトウェアの機能とパフォーマンスを最適化するために GitLab が必須としている、使用状況と true/false メトリクスの集計コレクションです。運用データは、ソフトウェアの使用を通じて価値がどのように提供されているかを追跡し、最適な顧客実装に関するインサイトを提供します。これらのメトリクスは、適切に機能する製品を提供する GitLab の能力に不可欠なものであり、顧客が Success Tiers にサブスクライブしているかどうかに関係なく収集されます。

   収集される運用データの完全なリストは[こちら](https://metrics.gitlab.com/?category=operational)で確認できます。

- **任意データ**：任意データは、日々の運用サポートには必要ではないものの、GitLab がプロセス、ソフトウェア、および投資判断を改善するために使用できる価値あるインサイトと知識を提供する、ユーザーが生成した使用状況と true/false データの集計コレクションです。任意データは月ごと（または週ごと）のカウントを比較してインスタンスがさまざまなソフトウェア機能をどのように使用しているかの大まかな傾向を把握し、GitLab インストールの分類と理解を助けるその他の情報を収集し、ステージや機能の成功を測定するのに役立つステージ月間アクティブユーザー数（SMAU）を計算します。

    収集される任意データの完全なリストは[こちら](https://metrics.gitlab.com/?category=optional)で確認できます。

- **サブスクリプションデータ**：サブスクリプションデータは、バージョン 14.1 以降でインターネットに接続している Self-Managed インスタンスからデータウェアハウスに同期されるライセンス関連メトリクスのコレクションです。このデータは Dedicated および GitLab.com からも収集されます。サブスクリプション契約に記載されているように、これらのメトリクスはユーザー数とインスタンスバージョンに関する基本情報を提供するために必要であり、プロビジョニングと更新の分野での顧客行動に関する議論を促進するのに役立ちます。

    収集されるサブスクリプションデータの完全なリストは[こちら](https://metrics.gitlab.com/?category=subscription)で確認できます。

- **標準データ**：標準データは、ホスト名やエディションなどのメタデータのコレクションで、他の Service Ping カテゴリを正しいインスタンスまたはネームスペースに関連付けるために使用されます。これらのメトリクスの収集は、データウェアハウス内の他の 3 つの Service Ping メトリクスカテゴリ間で Service Ping メトリクスを適切に関連付けるために有効にする必要があります。

    収集される標準データの完全なリストは[こちら](https://metrics.gitlab.com/?category=standard)で確認できます。さらに、インスタンスの IP アドレスもこのカテゴリで収集されるメタデータの 1 つです。

*オプトアウト*：4 つの Service Ping カテゴリそれぞれでオプトアウトに関する異なるパラメータがあります。

- **運用データ**
  - <ins>無料 Self-Managed インスタンス（CE または EE ディストリビューション）</ins>：これらのメトリクスの目的は最適なソフトウェア使用について顧客を支援することであるため、運用データは収集されません。
  - <ins>有料 Self-Managed インスタンス（EE ディストリビューション）および Dedicated</ins>：運用データは必須を意図しており、設定は有料ライセンスに関連しています。このデータはソフトウェアの運用と改善に必要であるため、ほとんどの有料デプロイメントではオプトアウトはできません。ただし、インスタンスが[オフラインライセンス](/handbook/support/license-and-renewals/workflows/self-managed/cloud-licensing/#cloud-licensing-exemptions)を使用している場合、インスタンスが[Service Ping を無効にする手順](https://docs.gitlab.com/ee/administration/settings/usage_statistics.html#enable-or-disable-optional-data-in-service-ping)に従っている限り、GitLab は運用データを自動的に収集しません。
  - <ins>無料および有料 GitLab.com ユーザー</ins>：グローバルプライバシーコントロール（GPC）シグナルは、GPC シグナルが有効なユーザーによるボタンクリック回数などのブラウザレベルの集計合計に関連する特定の運用データメトリクスの収集を防ぐ場合があります。ただし、GPC シグナルはイベントのトリガー方法に依存するため、すべての状況で認識されるわけではありません。さらに、GPC シグナルはダウンストリームの非同期メトリクスの収集を妨げません。例えば、GPC を有効にしたユーザーが CI ジョブを開始するボタンをクリックした場合、このボタンクリックは追跡されません。しかし、同じユーザーがリポジトリに新しいコードをプッシュして同じジョブの自動実行を引き起こした場合、これはユーザーの直接のアクションとは非同期で発生したためカウントされます。GitLab の API への直接呼び出しなど、ブラウザ外で発生するその他のインタラクションもメトリクスに含まれる場合があります。
- **任意データ**:
  - <ins>無料および有料 Self-Managed インスタンス（CE または EE ディストリビューション）または Dedicated</ins>：これらのメトリクスはデフォルトで収集されます。任意データはアプリ内の管理設定または設定ファイルの変更によって無効にできます。詳細は[ドキュメント](https://docs.gitlab.com/ee/administration/settings/usage_statistics.html#enable-or-disable-optional-data-in-service-ping)をご参照ください。
  - <ins>無料および有料 GitLab.com ユーザー</ins>：運用データと同様に、GPC シグナルはブラウザレベルの集計合計に関連する特定の任意データメトリクスの収集を防ぐ場合があります。ただし、GPC シグナルはイベントのトリガー方法に依存するため、すべての状況で認識されるわけではありません。
- **サブスクリプションデータ**:
  - <ins>無料 Self-Managed インスタンス（CE または EE ディストリビューション）</ins>：これらのメトリクスはデフォルトで収集されます。サブスクリプションデータはアプリ内の管理設定または設定ファイルの変更によって無効にできます。詳細は[ドキュメント](https://docs.gitlab.com/ee/administration/settings/usage_statistics.html#enable-or-disable-usage-statistics)をご参照ください。
  - <ins>有料 Self-Managed インスタンス（EE ディストリビューション）および Dedicated</ins>：サブスクリプションデータの収集は、インスタンスのアクティベートに使用されるライセンスの種類によって異なります。その収集はサブスクリプション契約に記載されています。アクティベーションコードを使用してインスタンスをアクティベートした場合、使用データは[Self-Managed インスタンスと GitLab の間で毎日自動的に同期されます](https://docs.gitlab.com/ee/subscriptions/self_managed/#subscription-data-synchronization)。インスタンスが[オフラインライセンス](https://docs.gitlab.com/ee/subscriptions/self_managed/#export-your-license-usage)を使用している場合、データは自動的に収集されません。月に 1 回、インスタンス管理者はメールで GitLab に使用データを手動で送信するよう促されますが、これは必須ではありません。さらに、インスタンスが[レガシーライセンス](/handbook/support/license-and-renewals/workflows/self-managed/cloud-licensing/#1-which-license-type-should-i-provide-for-an-approved-opt-out)を使用している場合、サブスクリプションデータは収集されません。
  - <ins>無料および有料 GitLab.com ユーザー</ins>：GitLab.com のいずれのオファリングでもサブスクリプションデータのオプトアウトはできません。
- **標準データ**:
  - <ins>無料 Self-Managed インスタンス（CE または EE ディストリビューション）</ins>：これらのメトリクスはデフォルトで収集されます。標準データはアプリ内の管理設定または設定ファイルの変更によって無効にできます。詳細は[ドキュメント](https://docs.gitlab.com/ee/administration/settings/usage_statistics.html#enable-or-disable-usage-statistics)をご参照ください。
  - <ins>有料 Self-Managed インスタンス（EE ディストリビューション）および Dedicated</ins>：標準データは無効にできません。ただし、インスタンスが[オフラインライセンス](https://docs.gitlab.com/ee/subscriptions/self_managed/#export-your-license-usage)を使用している場合、インスタンスが[Service Ping を無効にする手順](https://docs.gitlab.com/ee/administration/settings/usage_statistics.html#enable-or-disable-optional-data-in-service-ping)に従っている限り、GitLab は標準データを自動的に収集しません。
  - <ins>無料および有料 GitLab.com ユーザー</ins>：GitLab.com のいずれのオファリングでも標準データのオプトアウトはできません。

### Snowplow

*目的*：GitLab は、GitLab.com バージョンのソフトウェア内のユーザーレベルのインタラクション（特定のページの閲覧、ボタンのクリックなど）を収集するために、インフラに Snowplow と呼ばれる製品インテリジェンスプラットフォームを運用しています。Snowplow はソフトウェアの Self-Managed および Dedicated デプロイメントにも統合されています。これにより、顧客に詳細な使用状況情報を提供し、ユーザーが製品をどのようにナビゲートするかを理解できます。Service Ping とは異なり、収集されるメトリクスはネームスペース、インスタンス、またはテナント全体で集計されません。Snowplow のメトリクスは収集時点では特定のユーザーに結び付いており、その後に仮名化されます。Snowplow の詳細については、[内部アナリティクスドキュメント](https://docs.gitlab.com/ee/development/internal_analytics/)をご参照ください。

*適用ソフトウェア*：Snowplow メトリクスは、GitLab.com、Self-Managed、Dedicated バージョンのソフトウェアの無料および有料ユーザーから収集されます。

*設定*：Snowplow コレクターは、GitLab.com、Self-Managed、Dedicated からリアルタイムでユーザーイベントを受け取り、これらのユーザーメトリクスを仮名化プロセスに通します。この段階で、メトリクスは以下の例外を除いて個人識別子が取り除かれますが、メトリクスはネームスペース、インスタンス、またはテナントに帰属可能です。Self-Managed と Dedicated では、この仮名化プロセスはインスタンスまたはテナント内で行われます。

*収集される個人データ*：Snowplow は個々のユーザーの個人データを生の形式で収集します。しかし、これらの生のメトリクスは仮名化プロセスを経た後に削除されます。つまり、仮名化されたメトリクスのみがデータウェアハウスに配信されます。これらの仮名化されたメトリクスは、再識別が可能なため、適用されるデータ保護法の下では依然として個人データとみなされます。しかし、GitLab はメトリクスを個々のユーザーに再識別または関連付けるプロセスは実施しません。仮名化しない Snowplow メトリクスが 2 つあります：Project_ID と Namespace_ID/Group_ID です。また、ユーザーの位置の国と地域も収集しますが、IP アドレスは保存しません。

*データ共有*：Snowplow メトリクスは独立したサードパーティとは共有されません。Snowplow メトリクスの収集と転送に使用されるすべてのシステムとソフトウェアは GitLab が管理するシステムです。

*収集頻度*：Self-Managed、GitLab.com、Dedicated から収集された Snowplow メトリクスはリアルタイムでデータウェアハウスに送信されます。

*オーナーシップ*：Snowplow は[GitLab Analytics Instrumentation Group](/handbook/engineering/gitlab-brain/event-platform/analytics-instrumentation/)が所有しています。

*メトリクスの種類*：Snowplow メトリクスは、[こちら](https://metrics.gitlab.com/events/)に記載されているすべての仮名化されたユーザーインタラクションメトリクス、および Project_ID、Namespace_ID/Group_ID、ユーザーの位置の国と地域で構成されます。

*オプトアウト*：GitLab.com については、Snowplow メトリクスは個々の仮名化されたユーザーイベントに関連しており、GPC シグナルを使用して個人ベースでのみオプトアウトできます。ただし、GPC シグナルはイベントのトリガー方法に依存するため、すべての状況で認識されるわけではありません。Self-Managed と Dedicated については、Snowplow メトリクスはアプリ内の管理設定によって無効にできます。また、Self-Managed インスタンスで Snowplow メトリクスがデフォルトで無効になるシナリオについての詳細は[FAQ](/handbook/legal/privacy/product-usage-events-faq/)をご参照ください。

### License Sync

*目的*：GitLab は、有料ライセンスでプロビジョニングされたユーザー数がサブスクリプションの金銭的価値を超えているかどうかを判断するために、License Sync を通じて Self-Managed インスタンスと Dedicated の特定のメトリクスを収集します。サブスクリプションとライセンス下のユーザー数の間に乖離がある場合、これらのメトリクスは GitLab Fulfillment チームが月次、四半期、または年次の調整プロセスの一環として使用します。これらのメトリクスはライセンス下のオープンシート数の判断にも役立ち、更新とライセンス統合の分析を支援します。

*適用ソフトウェア*：License Sync メトリクスは、有料 Self-Managed（EE ディストリビューション）インスタンスと Dedicated から収集されます。License Sync は無料 Self-Managed（CE または EE ディストリビューション）からはメトリクスを収集しません。GitLab.com バージョンのソフトウェアについては、GitLab Fulfillment チームは Service Ping によって収集されるサブスクリプションデータを使用して、前述の調整レビューを行います。詳細は[GitLab.com サブスクリプション](https://docs.gitlab.com/ee/subscriptions/gitlab_com/)と[Self-Managed サブスクリプション](https://docs.gitlab.com/ee/subscriptions/self_managed/)ページをご参照ください。

*設定*：License Sync は[クラウドライセンシング](https://about.gitlab.com/pricing/licensing-faq/cloud-licensing/)をアクティベートするために有料 Self-Managed インスタンスと Dedicated からメトリクスを収集します。さらに、License Sync は Self-Managed と Dedicated の顧客向けにこれらのメトリクスを取り込み、前述のライセンス管理と調整のために[カスタマーポータル](https://docs.gitlab.com/ee/subscriptions/customers_portal.html)に送信します。その後、メトリクスはデータウェアハウスに送信されます。

*収集される個人データ*：License Sync によって収集される個人データは、有料 Self-Managed または Dedicated ライセンスに記載された個人の名前、メールアドレス、ホスト名、会社名のみです。これらの個人データ要素はライセンスキー内で暗号化されます。詳細は[こちら](https://docs.gitlab.com/ee/subscriptions/self_managed/#subscription-data)をご参照ください。

*データ共有*：License Sync メトリクスは独立したサードパーティとは共有されません。License Sync、カスタマーポータル、データウェアハウスは GitLab が管理するシステムです。

*収集頻度*：License Sync メトリクスは毎日収集されます。

*オーナーシップ*：License Sync は[GitLab Fulfillment チーム](https://about.gitlab.com/direction/fulfillment/)が所有しています。

*データの種類*：収集されるメトリクスには、有料 Self-Managed または Dedicated ライセンスに記載された個人の名前、メール、ホスト名、会社名、および[こちら](https://docs.gitlab.com/ee/subscriptions/self_managed/#subscription-data)に記載されているメトリクスが含まれます。

*オプトアウト*：デフォルトでは、インターネットに接続している 14.1 以降の有料 GitLab.com サブスクリプションはすべて、License Sync 経由でサブスクリプションデータが収集されます。Self-Managed または Dedicated の顧客が License Sync をオプトアウトしたい場合は、GitLab Sales に相談してレガシーまたはオフラインライセンスを取得してください。有料 GitLab.com サブスクリプションについては、Service Ping 経由で収集されるサブスクリプションデータのオプトアウトはできません。

## Switchboard

*目的*：GitLab の Dedicated シングルテナント SaaS オファリングを使用する顧客は、[Switchboard](/handbook/engineering/infrastructure-platforms/gitlab-dedicated/switchboard/)と呼ばれる顧客コンソールにアクセスできます。Switchboard は顧客チームが自身の Dedicated テナントを維持・設定するために使用されます。Switchboard アプリケーションのメトリクスは GitLab が Dedicated 顧客による Switchboard の使用方法をより深く理解するために収集されます。これらのメトリクスは Switchboard アプリケーションのさらなる開発を推進するのに役立ちます。

*適用ソフトウェア*：Switchboard メトリクスは Switchboard アプリケーションにアクセスできる Dedicated ユーザーのみから収集されます。

*設定*：Switchboard メトリクスは Switchboard アプリケーション自体からのみ収集され、Dedicated テナントからは収集されません。したがって、Dedicated テナントでのユーザーインタラクションはこのセクションで収集されるデータには含まれません。Switchboard アプリケーションから収集されてデータウェアハウスに送信されるメトリクスのフローを示す[ハイレベルダイアグラム](https://docs.gitlab.com/administration/dedicated/architecture/)をご参照ください。

*収集される個人データ*：Switchboard メトリクスは当初、生の形式で個々のユーザーに関連付けられます。しかし、これらのメトリクスは非識別化プロセスを経た後に削除されます。つまり、仮名化されたメトリクスまたは Switchboard 顧客コンソール全体で集計されたメトリクスのみがデータウェアハウスに配信されます。仮名化されたメトリクスは、再識別が可能なため、適用されるデータ保護法の下では依然として個人データとみなされます。しかし、GitLab はメトリクスを個々のユーザーに再識別または関連付けるプロセスは実施しません。

*データ共有*：Switchboard メトリクスは独立したサードパーティとは共有されません。Switchboard アプリケーションとデータウェアハウスは GitLab が管理するシステムです。

*収集頻度*：Switchboard メトリクスは GitLab.com から収集され、リアルタイムでデータウェアハウスに送信されます。

*オーナーシップ*：Switchboard メトリクスは[GitLab Dedicated Group](/handbook/engineering/infrastructure-platforms/gitlab-dedicated/)と[Analytics Instrumentation Group](/handbook/engineering/gitlab-brain/event-platform/analytics-instrumentation/)が所有しています。

*データの種類*：収集される Switchboard メトリクスの完全なリストは[こちら](https://metrics.gitlab.com/events/?serviceName=Switchboard)で確認できます。

*オプトアウト*：現在、Switchboard メトリクスをオプトアウトする仕組みはありません。

## GitLab Duo（AI 機能）

*目的*：GitLab は GitLab Duo ユーザーから[Snowplow イベント](/handbook/legal/privacy/customer-product-usage-information/#snowplow)を収集し、特定の Duo 機能の成功と価値に関するインサイトを得るとともに、これらの機能とのエンドツーエンドのユーザーインタラクションを理解し、機能のデバッグと正常動作を確認します。

*適用ソフトウェア*：GitLab Duo はクラウドコネクトされた追加機能であるため、GitLab Duo メトリクスは、Duo ライセンスを持つ GitLab.com、Dedicated、Self-Managed ユーザーから収集されます。自己ホスト型モデルのみを使用するインスタンスについては、このセクションの末尾にあるオプトアウト手順をご参照ください。

*設定*：GitLab.com または Dedicated については、ファーストパーティの Duo メトリクスはエディタ拡張機能から Snowplow コレクターによって収集され、データウェアハウスに送信されます。Self-Managed インスタンスについては、ファーストパーティの Duo メトリクスはエディタ拡張機能から収集され、インスタンスに送信され、Snowplow コレクターがインスタンスからデータウェアハウスにメトリクスを送信します。

*収集される個人データ*：GitLab Duo メトリクスには、個々のユーザーの個人データが生の形式で含まれる場合があります。しかし、これらの生のメトリクスは仮名化プロセスを経た後に削除されます。つまり、仮名化されたメトリクスのみがデータウェアハウスに配信されます。具体的には、ユーザーのプライバシーを保護しながら使用パターンの分析能力を維持するために、[user_id、namespace_id、project_id、page_url](https://metrics.gitlab.com/identifiers/)などのフィールドを仮名化します。これらの仮名化されたメトリクスは、再識別が可能なため、適用されるデータ保護法の下では依然として個人データとみなされます。しかし、GitLab はメトリクスを個々のユーザーに再識別または関連付けるプロセスは実施しません。

*データ共有*：GitLab Duo メトリクスは独立したサードパーティとは共有されません。GitLab Duo メトリクスの収集と転送に使用されるすべてのシステムとソフトウェアは GitLab が管理するシステムです。

*収集頻度*：GitLab.com、Dedicated、Self-Managed から収集される GitLab Duo メトリクスはリアルタイムでデータウェアハウスに送信されます。

*オーナーシップ*：GitLab Duo メトリクスは[Analytics Instrumentation Group](/handbook/engineering/gitlab-brain/event-platform/analytics-instrumentation/)が所有しています。

*データの種類*：収集される GitLab Duo メトリクスのリストは[こちら](https://metrics.gitlab.com/events/?searchText=duo)で確認できます。さらに、Duo テレメトリの概要は[こちら](https://docs.gitlab.com/user/gitlab_duo/data_usage/#telemetry)で確認できます。

*オプトアウト*：現在、インスタンスまたはネームスペース全体で GitLab Duo メトリクスをオプトアウトする GitLab 設定内の仕組みはありません。ただし、エディタ拡張機能のテレメトリをオプトアウトした場合、GitLab は GitLab.com、Dedicated、Self-Managed を問わず、そのユーザーレベルのオプトアウトを尊重します。自己ホスト型モデルのみで Duo を動作させる Self-Managed インスタンスについては、Self-Managed のすべての Snowplow メトリクスを無効にするために使用されるものと同じアプリ内管理設定を通じて GitLab Duo メトリクスをオプトアウトできます。
