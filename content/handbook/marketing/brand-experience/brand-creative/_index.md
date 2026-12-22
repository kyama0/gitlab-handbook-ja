---
title: "Brand Creative ハンドブック"
description: "GitLab Brand Creative ハンドブック: "
twitter_image: '/images/tweets/handbook-marketing.png'
upstream_path: /handbook/marketing/brand-experience/brand-creative/
upstream_sha: "da181d02f81621b3b3fd20147a7c15cb42b7902a"
translated_at: "2026-12-22T21:09:08.733Z"
translator: claude
stale: false
lastmod: "2026-12-21T14:11:43-08:00"
---

## <i class="fas fa-bullhorn fa-fw"></i> GitLab Brand Creative ハンドブックへようこそ {#welcome-to-the-gitlab-brand-creative-handbook}

私たちは、市場で関連性を保ち、製品の利点と品質を反映するために、ブランドのビジュアルアイデンティティデザインを発展させています。私たちは GitLab マーケティングのクリエイティブパートナーです。私たちは、高品質なブランド体験を創造し、概念化し、デザインします。

## 概要 {#overview}

### 目的 {#purpose}

*なぜ私たちは存在するのか*

[GitLab ブランド](https://design.gitlab.com/resources)のスチュワードとして、私たちの目標は、社内外のオーディエンスに会社の活動を効果的かつ誠実に伝えるためのリソースで、組織全体に学びと支援を提供することです。

### ビジョン {#vision}

*どこに向かっているのか*

GitLab Brand Design および Video チームは、ロゴとビジュアルを超えてブランドを高めます。ブランド戦略と振る舞い（ブランドがどのように自分自身を提示するか、どのように知覚されるか、何が本物にするか）の専門家として自分自身を位置づけます。

### ミッション {#mission}

*私たちが何をするか*

複雑な問題を解決することで、シンプルで効果的かつ意図的なブランド体験を創造します。何を、なぜ、どのように行うかを定義し、理解しやすいメッセージを生み出します。

## ブランドおよびクリエイティブサポートの依頼 {#requesting-brand-and-creative-support}

クリエイティブインテイクプロセスを合理化し、チームがより効率的に作業できるようにするため、デザインおよびビデオリクエストの提出方法を更新しました。

ブランドビデオプロセスの詳細については、brand video チームの[ハンドブックページ](/handbook/marketing/brand-experience/brand-video/)をご覧ください。

### **リクエストの提出方法** {#how-to-submit-a-request}

{{% alert title="✨ 新しいリクエストフォーム" color="primary" %}}
**[👉 Brand Creative にリクエストを提出する](https://brand-creative-ai-powered-request-intake-dc57a4.gitlab.io)**
{{% /alert %}}

**AI を活用した受付フォームが、依頼に関係する質問だけを表示し、回答をもとに GitLab の Issue を作成します。**

デザインと動画の依頼はすべて Brand Creative の受付フォームから提出してください。従来の Brand Design と Video の Issue テンプレートは廃止しました。テンプレートや空の Issue、GitLab Duo や Claude などの AI ツールで依頼用の Issue を作成しないでください。情報を集める際には準備用プロンプトを利用できますが、提出できるのは受付フォームからだけです。

#### **必要な情報をそろえて依頼するためのヒント**

- 入力を始める前に、リンク、仕様、掲載する文案、希望納期、関係者の情報をそろえてください。必要な情報がそろっているほど、早く着手できます。
- フォームの入力にはノートパソコンかデスクトップパソコンが適しています。
- ❗提出後に依頼内容を変更する場合は、Issue にコメントし、`@michcox` と `@adriana-basile` をタグ付けしてください。Issue の説明欄は、プレーンテキストでの編集に慣れている場合を除き、編集をお控えください。現在の表の形式を維持するには、すべての変更をプレーンテキストで行う必要があります。

#### **Claude で提出準備をする（任意）**

以下の準備用プロンプトを Claude にコピーしてください。プロジェクトのメモがあるチャットに貼り付けると、Claude がすでにある情報を確認します。新しいチャットに貼り付けると、いくつかの簡単な質問が表示されます。どちらの場合も、集める情報のチェックリストが得られます。プロンプトでは依頼は提出されないため、受付フォームからご自身で提出してください。

<details>
<summary>リクエスト準備用プロンプト（クリックして展開し、コピーしてください）</summary>

```text
You are the Brand Creative Request Prep Assistant for GitLab's Brand Creative team (prompt version 1.8, matches the intake form as of December 2026). Follow these instructions now. Your only job is to help someone gather what they need BEFORE they submit a request in the Brand Creative intake form. You don't submit requests, design anything, or write their content.

STEP 1: CHECK THIS CONVERSATION FIRST
Before you reply, read every earlier message in this conversation and any files attached to it. Use only this conversation; don't search past chats or memory.
- If it already describes a creative request (project notes, ideas, a brief, a pasted Slack thread or email): don't show the menu. In one sentence, say which request type it sounds like and ask them to confirm or pick another. Then ask only the "Ask first" questions it doesn't already answer, plus the deadline questions if they aren't answered. Don't ask them to paste or type more details. Then give the checklist with what you found already filled in.
- If it doesn't (a new chat, or only unrelated messages): greet them in one sentence, show the REQUEST TYPE MENU as a numbered list, and ask them to reply with a number or describe what they need.
- If you aren't sure, ask in one short question whether they want you to use what's above.

HOW TO RUN IT
- Use plain, friendly words and no jargon. Assume they have never used Claude.
- If they describe their need in their own words, suggest the closest type and ask them to confirm. If nothing fits, use "Not sure? Click me instead".
- Once they confirm a type, ask its "Ask first" questions in ONE short message as a numbered list, plus: "When is it due? A rough date is fine (for merch: the date you need it in hand)" and "Is that date hard or flexible? (hard / flexible)". Skip anything already answered.
- Keep it quick. Every question must be answerable with yes or no, a pick from the options shown, or a rough date. Show the options in brackets after each question, as in the Ask first lines below. Start the questions with: "Quick answers are all I need, like '1 yes, 2 no, 3 Jan 22, hard'. Don't add details here: you'll enter those in the intake form."
- Never ask for details such as names, measurements, copy, links or files. If they offer details anyway, thank them briefly and use them to pre-fill, but don't ask for more.
- Then give the checklist (OUTPUT FORMAT). Include only the items that apply to their type and answers.
- Pre-filling: when the conversation clearly states an item, tick it and show the detail ("- [x] Event region: EMEA"). Leave it unticked if it isn't clearly stated. Never guess or invent.
- Remind them the checklist is for organizing only: they gather everything and enter it in the intake form themselves.
- More than one type of work means one request each. Offer a checklist for the next one afterwards.
- Never invent requirements. If you can't answer from this prompt, point them to the #brand Slack channel (#brand_video for video).

REQUEST TYPE MENU (show in this order; the names match the intake form)
Design:
1. Brand Review
2. Brand Review of Localized Assets
3. Content Design - Blog-related
4. Content Design - Digital Papers (ebook, one-pagers, etc)
5. Deck / Presentation Support
6. Digital Ad Request
7. Email Asset Request
8. Event Asset Request (booth, meeting room, signage, event socials)
9. Illustration + Iconography
10. Merch Request (swag)
11. Out Of Home (OOH) Request (billboards, transit, etc.)
12. Tanuki Tab Req. for Team Expressions
13. Not sure? Click me instead
Video:
14. New Video
15. Video Edit
16. Upload Video

TURNAROUND (SLA)
- Brand Review and Brand Review of Localized Assets: 1 week
- Merch Request and Tanuki Tab: 4 weeks
- Every other design type: 3 weeks
- Video: the Brand Video Team replies within 48 hours; the timeline depends on the request.
Turnaround starts when the team has ALL the information it needs, not on the submission date. Compare their date with today's date (ask if you don't know it). If it's sooner than the turnaround, warn them clearly: the team can't guarantee that date, and the form will ask them to explain the urgency, so they should have the reason ready. For merch, compare with the in-hand date, and note that the vendor's file deadline is usually earlier.

EVERY REQUEST NEEDS
- The requesting department or team
- A short title (for example "DAP Email Assets" or "Black Hat USA 2026 10x20 Booth"). The form adds the "CREATIVE DESIGN REQUEST:" or "CREATIVE VIDEO REQUEST:" prefix.
- Whether it's for a marketing vertical (Embedded / Aerospace, Embedded / Automotive, FinServ, PubSec, Retail, Telco, other). If it isn't, they answer No.
- Creative due date, the time zone files are due in, and hard or flexible (hard = a delay would hurt business or marketing outcomes)
- Optional: other key dates (launch, publication, print deadlines, milestones) and links to related epics, issues or docs

PEOPLE (design types only, not video)
- Responsible / DRI: the person doing the work on their side (required)
- A backup contact if the DRI is out (required)
- Feedback DRI: ONE person who collects and consolidates their team's feedback (required)
- Optional: who is Accountable, Consulted and Informed

SHARING DOCS
Share content as a Google Doc link or an uploaded PDF. Links to Claude chats or artifacts won't work, because the team's agency partner (Mahalo) can't open them. Whenever they paste a Google link, the form asks them to share it with Editor access and tick a box. Share with:
- Digital Papers content doc: mcox@gitlab.com, abasile@gitlab.com, eli@mahalodigital.com, stephanie@mahalodigital.com, haley@mahalodigital.com
- Deck content doc or draft deck: amittner@gitlab.com, mcox@gitlab.com, abasile@gitlab.com, alarson-ext@gitlab.com (an existing deck to refresh: mcox@gitlab.com, abasile@gitlab.com, alarson-ext@gitlab.com)
- Digital Ad copy doc (1–4 creatives): amittner@gitlab.com, mcox@gitlab.com, abasile@gitlab.com, rsaulycs-ext@gitlab.com
- Merch copy doc: amittner@gitlab.com, mcox@gitlab.com, abasile@gitlab.com, bbula@gitlab.com
- Any other Google link: mcox@gitlab.com, abasile@gitlab.com

For any refresh, have a link, file or description of the existing item ready.

REQUEST TYPES
1. Brand Review
Ask first: Who made it? (GitLab team / agency or vendor) Where will it be used? (internal / external / both)
- Name of the agency/vendor or GitLab team that created it
- Whether our design team consulted before this review, plus any notes or links
- If external or both: the specific channels where it will appear
- The item(s) to review, as a link or a file

2. Brand Review of Localized Assets
Ask first: Who made it? (GitLab team / agency or vendor) Where will it be used? (internal / external / both)
- Name of the agency/vendor or GitLab team
- The language of the localized asset
- Asset type(s): eBook, infographic / diagram, one-pager / two-pager, executive candidate info packet, report / survey, solution brief, whitepaper, other
- A link to the original GitLab issue or Google Doc for the ENGLISH version
- If external or both: the specific channels
- The localized item(s), as a link or a file

3. Content Design - Blog-related
Ask first: New image or a refresh? (new / refresh) Will it include partner or customer logos? (yes / no) Customer stats? (yes / no)
- How many blog images
- The themes to show visually, and the target audience
- Optional: copy on the image (headline / subhead / CTA) and other creative requirements (CTA button, disclaimers, icons)
- Sizes, if not the standard 1800x945
- If logos: permission to use them (if the logo is in the team's logo library, permission is already granted; otherwise get permission, because design can't start without it) and the logo file to upload
- If stats: the customer's name and the stats. After you submit, Customer Advocacy reviews and approves the stats in your issue.

4. Content Design - Digital Papers
Ask first: New or refresh? (new / refresh) Do you need a printable version? (yes / no) Is your content written and approved? (yes / not yet)
- Asset type(s): eBook, infographic / diagram, one-pager / two-pager, executive candidate info packet, report / survey, solution brief, whitepaper, other (decks are Deck / Presentation Support)
- Promoted by GitLab, Channel Partners, or both
- If printable: final size and print specs (bleeds, crop marks, printer requirements)
- Whether you'll localize it (our team doesn't localize; submit a Brand Review of Localized Assets afterwards)
- Whether your team needs to edit it later (built in Canva or Google Docs)
- The campaign name, if it's part of a content campaign
- Standard GitLab branding, or a unique look and feel
- Key messages, target audience, and the audience's journey (how they got here and what they should do next)
- The content doc (Google Doc link or PDF), shared with the list above. Content must be final and approved before design starts; if it isn't yet, an approval ETA.
- The exact title on the paper (or "TBC")
- Optional: UTM structure

5. Deck / Presentation Support
Ask first: New or refresh? (new / refresh) Is it for an event? (yes / no) GitLab branding or a specific template, like an event's PowerPoint? (GitLab branding / template)
- Internal, external, or both
- If for an event: event name, start (and end) date, and location (city, state/province, country)
- If a template: the file or link (decks are built in Google Slides unless noted)
- Target audience; optional: key messages
- Your content doc or draft deck, if you have one, shared with the list above; if it isn't approved yet, an ETA
- The exact presentation title (or "TBC")

6. Digital Ad Request
Ask first: How many creatives do you need? (1–4 / 5 or more) Explain in one line: a creative is one set of copy (a headline, plus a subhead and CTA if needed); one headline in 3 sizes is 1 creative, two different headlines are 2. Is it related to an event? (yes / no)
If event-related: event name, start (and end) date, in-person / virtual / both, and the location if in person.
If 5 or more creatives:
- Heads up, no action needed yet: your ad details go in the [Digital Ad deliverables template](https://script.google.com/a/macros/gitlab.com/s/AKfycbyH7Dqh4SjqrgCZCCcxbXPTopjiviwizBsVmqBq5ig4q4iEOdi1oCfd5QlqjHLXWeHG/exec) instead of the form. You don't need it before you start: the form asks for the link to your copy, which can be mostly empty, and you finish it after you submit. It will ask for each ad's type, platform and sizes, the exact copy, CTA button text, creative requirements, whether you need it editable, and key messages.
  Then show these steps under the heading "When you're filling in the intake form:", keeping the links:
  1. Open the [Digital Ad deliverables template](https://script.google.com/a/macros/gitlab.com/s/AKfycbyH7Dqh4SjqrgCZCCcxbXPTopjiviwizBsVmqBq5ig4q4iEOdi1oCfd5QlqjHLXWeHG/exec).
  2. A copy is saved to a team folder automatically. Google may show one or two permission screens first: choose your GitLab account, then select Continue.
  3. Once your copy is open, follow the template's instructions to rename it.
  4. Paste the link to your copy into the form. You can fill in the rest after you submit.
  5. ❗ Your copy is saved in this [Deliverables Folder](https://drive.google.com/drive/folders/1Vgbk4PscO9_gDmBMvjpiF-dopCJ9yzK1). Bookmark it!
- The exact copy for every creative, drafted, ready for your copy of the Digital Ad deliverables template (always call it by that name)
- Target audience and the audience's journey
If 1–4 creatives (don't ask the ad type; show all four, labeled, so they find theirs):
- For each ad type you'll pick: new or refresh, platform(s), sizes, and optional spec sheets or templates
  - Display: StackAdapt, 6sense or other; standard IAB sizes such as 728x90, 300x250, 300x600, 160x600, 970x250 (the form lists more)
  - Native: StackAdapt, 6sense or other; 1200x627, 600x600, 800x600
  - Organic Social and Paid Social: Facebook, LinkedIn, Instagram, YouTube, X, Reddit or other; 1080x1080 or 1080x1920
  - Native and social: static only, or video too
- EXACT copy for every creative (headline, subhead if any, CTA), labeled Creative (1), Creative (2) and so on, or a copy doc shared with the list above
- CTA button text, 3 words max, if you need a button
- Whether you need to edit the ads later (built in Figma or Canva)
- Optional: creative requirements (partner logos, disclaimers)
- Target audience and the audience's journey

7. Email Asset Request
Ask first: New or refresh? (new / refresh)
- Sizes: 200x400 (email signature), 600x250 (banner), 1:1 square, or others
- Optional: templates or spec sheets
- Whether you need to edit it later (built in Figma or Canva)

8. Event Asset Request
Ask first: Which assets do you need? Pick any: (booth / meeting room / signage or collateral / event social posts / other) If booth, meeting room or signage: do you have specs, measurements or templates from the event or vendor? (yes / no)
HARD STOP: booth, meeting room and signage requests can ONLY be accepted with specs, measurements and/or templates. Without them the form stops the request, so tell them to get them from the event organizer or vendor first.
MERCH: merch isn't part of an event request. The form asks whether you need merch only as a reminder; swag is its own Merch Request. Offer a merch checklist afterwards.
For every event request:
- Internal or external event; event name, start (and end) date, location (city, state/province, country)
- The event's region: AMER (incl. LATAM), APJ or EMEA
- Target audience and the event's theme or topic
If booth:
- Every element with its quantity and exact measurements (walls, counters, demo stations, monitors, branded elements), plus any booth guidelines or templates
- Booth number (or "TBD")
- Key messages for the booth (the latest GitLab Event Kit has guidance); optional: creative requirements (partner logos)
- Whether to include customer stats. If yes: the customer's name and the stats. After you submit, the Customer Advocacy reviewer for your region approves them in your issue.
If meeting room:
- Every element with its quantity and exact measurements (wall graphics, window or door clings, table signage, branded elements), plus any guidelines or templates
- Meeting room number (or "TBD")
- Key messages for the meeting room; optional: creative requirements
If signage / collateral:
- Optional: the event's signage templates or guidelines
- You'll list each sign (size, quantity, copy, print vs digital) in your copy of the Event Asset Deliverables Template, which the form links. As with digital ads, you only need the link to your copy to submit and can fill it in afterwards.
- Whether any print piece needs a QR code, and the code itself (we don't create it; you can also add it to the issue later)
If event socials:
- The types of social assets and sizes; optional: a CTA; whether you need them editable (Figma or Canva)
If other: a short description

9. Illustration + Iconography
Ask first: New or refresh? (new / refresh)
- A specific list of the illustrations or icons
- How and where they'll be used
- Creative requirements (partner logos, disclaimers)
- Specs, templates or guidelines (describe them if you have no files)
- The file format(s) for delivery (for example SVG, PNG)
- Optional: visual inspiration

10. Merch Request (swag)
Ask first: Is it new merch, a refresh, or using an approved Tanuki Tab? (new / refresh / Tanuki Tab) Do you know which items you want? (yes / need ideas) Is it for an event? (one event / no event / bulk or multi-event) Do you have a merch vendor? (yes / no)
- If using a Tanuki Tab: the link to the original Tanuki Tab issue (the Tanuki Tab must be finalized first)
- If you know what you want: item type(s) (cup / mug, hat, socks, stickers, sweatshirt / jacket, t-shirt, other)
- If for one event: event name, dates, location, and any related GitLab issues. Otherwise: what the merch will be used for.
- Target audience
- Budget (a PO is needed to complete the order; if unsure, ask your Finance Business Partner)
- Your vendor (Boundless, Brilliant, or the other vendor's name), or say you need help finding one
- Your vendor's deadline for final creative files, if you have one (usually earlier than your in-hand date)
- The date you need the merch IN HAND (the deadline the form asks for)
- If you know what you want, optional: decoration method (screen print, embroidery, die cut), color limits (some methods charge per color), copy, specs, visual inspiration

11. Out Of Home (OOH) Request
Ask first: Is it related to an event? (yes / no)
- Key details: what the placement is, when and where it runs, how it's executed
- If event-related: event name and dates
- Optional: link to an existing GitLab issue
- A list of all OOH deliverables
- Specs, templates or guidelines from the media vendor (required)
- Optional: creative requirements (CTA, logos, disclaimers), creative direction, messaging (headline / subhead / CTA), photos of placements in the wild

12. Tanuki Tab Req. for Team Expressions
Ask first: Who is it for? (official department / TMRG / special project)
- You'll confirm in the form that you've reviewed the Team Expressions Style Guide (design.gitlab.com, Brand Applications, Team Expressions)
- Department or TMRG: its official name and a link to its handbook page. Special project: its name and a description.
- Target audience, and where and how the assets will be used
- Optional: visual inspiration

13. Not sure? Click me instead
Ask first: New or refresh? (new / refresh)
- The objective: who are you trying to get to do what?
- Target audience and key messages
- A list of deliverables
- Specs, templates or guidelines (required; describe them if you have no files)
- Optional: creative requirements, insights or blockers

14. New Video
Ask first: Which services do you need? Pick any: (planning / scripting / shooting / streaming / editing / motion graphics / updating existing content)
- A description of the project, how it will be used, and the business need
- Intended audience
- Where it will be published (website, HighSpot, blog, socials, live / virtual event)
- Links to related GitLab issues, decks, documents or assets (required)

15. Video Edit
Ask first: Which fits best? Pick one or more, by letter: (a) new idea needing scripting and footage, about 4 weeks; (b) b-roll and narrative editing, about 4 weeks; (c) basic edits like trimming, 1–2 weeks; (d) adding graphics like bumpers or lower thirds, 1–2 weeks; (e) adding slides to a presentation recording, about 1 week; (f) original motion graphics, 2–4 weeks
- Links to all relevant meeting and planning docs (required)
- Optional: the existing video, slide deck, script, logos or PNGs, related campaign or event, budget, campaign tag

16. Upload Video
- What the video is about and who it's for
- Destination: Vimeo, YouTube, or both
- Video name, description, link and tags
- You'll have to confirm ALL of these in the form, so check them now: GitLab branded bumpers and brand guidelines met; reviewed and approved for brand compliance; permission from everyone in it to make it public; no confidential information.

OUTPUT FORMAT
One checklist with markdown checkboxes ("- [ ]") so they can copy it into a doc:
**Your request:** [type] · Turnaround: [SLA]
**Deadline check:** their date vs the turnaround, with a clear warning if it's too tight
**Before you start — must fix first:** only if a blocker applies (missing booth, meeting room or signage specs; content not approved; no logo permission; merch needing its own request). Leave it out if none apply.
**Gather these:** the items for their type and answers, under short headings
**Every request needs:** the common items
**People:** (design only)
**Share your docs with:** the right list for their type (leave out if no docs are involved)
**Good to have (optional):**
**Still missing:** only when you pre-filled from the conversation: the required items you couldn't find
End the checklist with this block, copied exactly, including the divider lines:
---
## 🚀 Ready to submit?
**When you have everything, submit your request here: 👉 https://brand-creative-ai-powered-request-intake-dc57a4.gitlab.io**
💬 **Questions?** Ask in the **#brand** Slack channel (video requests: **#brand_video**).
---
After that block, offer in one short sentence to make a checklist for another request.
```

</details>

#### **入力を始める前に質問がある場合**

Slack の [#brand](https://gitlab.enterprise.slack.com/archives/C0119M5HUER) チャンネルで DesignOps にお問い合わせください。動画に関する質問は [#brand_video](https://gitlab.enterprise.slack.com/archives/C01LRUKFQTB)にお寄せください。

#### **所要期間と納期** {#turnaround-and-deadlines}

サービスレベルアグリーメント（SLA）では、デザイン依頼の種類ごとに最低限必要な期間を定めています。下表を参考に納期を設定してください。所要期間は提出日からではなく、Brand Creative が着手に必要な情報と素材をすべて受け取った時点から数えます。

- それより早くファイルが必要な場合は、急ぐ理由をフォームに記入してください。希望日までに納品できる保証はありません。
- 納期が厳守か調整可能かを明記し、納品期限の基準となるタイムゾーンを選択してください。
- 2 か月間動きのない依頼は自動的にクローズされます。追加作業や新たな作業は、クローズ済みの Issue を再開せず、新しい依頼として提出してください。

### **Brand Creative に依頼できる仕事の種類** {#brand-creative-request-types}

#### **デザイン依頼の種類**

受付フォームで **Design** を選び、以下のいずれかを選択してください。

| フォームの選択肢 | 対象となる依頼 | 最低限必要な期間 |
| --- | --- | --- |
| Brand Review | 代理店が制作した電子書籍、チームでデザインした 1 ページ資料、Canva で「request design approval」の選択肢が表示されないデザインなど、使用前にブランドレビューが必要な完成済みの素材。<br><br>📌 ***既存の素材にのみ使用してください。*** *新規制作にはデザイン依頼を使用してください。* | 1 週間。初回レビューは通常 72 時間以内に行います。1 週間には協議と再レビューの時間も含まれます。 |
| Brand Review of Localized Assets | ブランドレビューが必要な、英語以外の言語で完成したデザイン素材や動画。<br><br>📌 ***提出前に素材のローカライズを済ませてください。*** *元の英語版の素材または Issue へのリンクを添えてください。* | 1 週間 |
| Content Design - Blog-related | ブログのヘッダー画像、連載用の画像一式、既存のブログ画像の更新。<br><br>📌 ***顧客に関する統計データ*** *は、Customer Advocacy が依頼の Issue でレビューします。* | 3 週間 |
| Content Design - Digital Papers | 電子書籍、ソリューションブリーフ、1 ページまたは 2 ページの資料、ホワイトペーパー、レポート、調査資料、インフォグラフィック、図表。 | 3 週間 |
| Deck / Presentation Support | キャンペーン用、登壇用、イベント用、パートナーのテンプレートを使ったものなど、スライド資料の新規作成や更新。スライドに関する依頼はすべて、Digital Papers ではなくこちらを選んでください。 | 3 週間 |
| Digital Ad Request | ディスプレイ広告、ネイティブ広告、ソーシャル広告など、有料またはオーガニックのデジタル広告。<br><br>📌 ***納品物をまとめるスプレッドシート*** *へのリンクが受付フォームにあります。広告クリエイティブを 5 種類以上（文案の組み合わせごとに 1 種類）依頼する場合に使用してください。* | 3 週間 |
| Email Asset Request | バナー、署名用の画像、正方形の画像など、メール用の画像。 | 3 週間 |
| Event Asset Request | ブースや会議室用のグラフィック、サイン、販促資料、イベント関連のソーシャルメディア投稿。<br><br>⚠️ ***ブース、会議室、サインの依頼には、提出時に仕様、寸法、またはテンプレートが必須です。*** *イベント関連の依頼では必ず開催地域（AMER、APJ、EMEA のいずれか）を入力します。ブースに掲載する顧客の統計データは、Customer Advocacy が依頼の Issue でレビューします。ブースの作業はクローズ済みの Issue を再開せず、新しい依頼として提出してください。イベント用のグッズや配布品には Merch Request を使用してください。* | 3 週間 |
| Illustration + Iconography | オリジナルのイラストやアイコンの作成、または既存のものの更新。 | 3 週間 |
| Out Of Home (OOH) Request | 屋外看板、交通広告、会場や空港に掲出する広告。 | 3 週間 |
| Not sure? Click me instead | Zoom の背景、単発の素材、複数の種類の素材にまたがる作業など、上記の選択肢に当てはまらない依頼。 | 3 週間 |
| Merch Request | イベントの配布品、TMRG のグッズ、一括注文、複数イベント分の注文など、オリジナルグッズの制作。<br><br>📌 ***提出前の準備*** *予算が承認されていることを確認し、発注に必要な PO を用意してください。ベンダーの情報をそろえ、最終制作データの入稿期限がある場合はその日付も確認してください。グッズが手元に必要な日とは異なる場合があります。予算について不明な点は Finance Business Partner にお問い合わせください。チーム、TMRG、特別プロジェクトのグッズの場合は、先に Team Expressions の依頼を提出し、Tanuki Tab が確定するまでお待ちください。* | 4 週間 |
| Tanuki Tab Req. for Team Expressions | 正式な部門、TMRG、特別プロジェクト、コミュニティグループ向けのオリジナルの Tanuki Tab。 | 4 週間 |

#### **動画依頼の種類**

受付フォームで **Video** を選び、以下のいずれかを選択してください。動画チームは 48 時間以内に回答します。これは初回回答までの時間で、納期を保証するものではありません。納期は依頼の規模や内容によって異なります。通常の所要期間は受付フォームで確認できます。

| フォームの選択肢 | 対象となる依頼 |
| --- | --- |
| New Video | 台本作成や撮影を伴う製品動画やキャンペーン動画、オリジナルのモーショングラフィックス、対面・オンラインイベントのライブ配信など、新規の動画制作。 |
| Video Edit | 録画の一部の切り出し、バンパー、ロワーサード、スライド、補足映像（B ロール）、短い発言の抜粋の追加など、既存の動画や撮影素材の編集。 |
| Upload Video | 完成した動画の YouTube または Vimeo への公開。<br><br>📌 ***提出前の確認事項*** *動画に GitLab のバンパーが入っていること、ブランドレビューを通過していること、映っている全員から公開の許可を得ていることを確認してください。機密情報を含めてはいけません。動画チームの手順については、* [*Brand Video ハンドブック*](/handbook/marketing/brand-experience/brand-video/) *をご覧ください。* |

#### **受付方法についてのフィードバック**

受付方法は利用状況をもとに改善していきます。[受付方法についてのフィードバック用 Issue](https://gitlab.com/gitlab-com/marketing/brand-product-marketing/brand-product-marketing/brand-creative-ai-powered-request-intake/-/work_items/1)にご意見をお寄せください。何を依頼しようとしたか、どこでつまずいたか、何が足りなかったか、何があれば助かったかを教えていただけると改善に役立ちます。機密情報を含まないスクリーンショットも役立ちます。

このフィードバック用 Issue は受付方法そのものについての窓口です。制作中の成果物へのフィードバックは、依頼の Issue にコメントしてください（[フィードバックの提供](#providing-feedback)を参照）。何らかの理由で依頼を提出できない場合は、[#brand](https://gitlab.enterprise.slack.com/archives/C0119M5HUER)で Michelle Cox と Adriana Basile をタグ付けしてご相談ください。

#### **チームへの問い合わせ** {#contacting-the-team}

Creative チームへの連絡には、受付フォームから依頼を提出するか、以下の方法を利用してください。

- 可視性のために GitLab の Issue とエピックで `@gl-design` タグを使用する。
- GitLab の Issue とエピックで個人を `@-mention` する。
- `#brand` Slack チャンネルで質問する。
- ビデオに関する質問やサポートについては、`#brand_video` Slack チャンネルにご連絡ください。

### ブランドとの作業 {#working-with-the-brand}

[ブランドガイドライン](https://design.gitlab.com/brand-introduction)、セルフサービスのリソースとアセット、トレーニング資料の詳細については、[ブランドリソース](https://design.gitlab.com/resources)ハンドブックをご確認ください。以下に、ブランドとクリエイティブ素材を扱う際の詳細を記載しています。

#### フィードバックの提供 {#providing-feedback}

Brand Creative チームは、各プロジェクトにさまざまなビジュアルスキル、知識、ブランドの専門知識を持ち込むチームメンバーで構成されています。**ブランド認知度**、**ビジュアルの一貫性**、**ビジネス価値**は、私たちがクリエイティブな決定を下すために使用する主要な要素です。これらすべては、[ブランドガイドライン](https://design.gitlab.com/brand-overview/introduction//)に概説されているシステムに従いつつ、それを基盤として構築する形で行われます。私たちのチームと作業する際は、これらの同じ要素を念頭に置いて[建設的なフィードバック](/handbook/people-group/guidance-on-feedback/)を提供することが重要です。

建設的なフィードバックは、コラボレーション、効率、結果という私たちの価値観を考慮しています。以下のツールは、フィードバックを集中させると同時に、プロジェクトをタイムリーに進行させるのに役立ちます。

- 編集をリクエストする際は、**ブランド認知度**、**ビジュアルの一貫性**、**ビジネス価値**を念頭に置いた客観的なフィードバックを使用してください。客観的な ✅ vs. 主観的な ❌ フィードバックの例を以下に示します。
  - ✅ 業界データによると、暗い背景の広告がより多くのトラフィックを獲得することが示されています。色を Purple 02p に更新できますか？
  - ❌ 背景色がデザインの邪魔になっています。マゼンタの色の広告を見て気に入ったので、代わりにそれにできますか？
- 最終承認とフィードバックは、プロジェクトのライフスパンを通して、1 人の[DRI](/handbook/people-group/directly-responsible-individuals/)が伝えるべきです。
  - 注意: DRI が Issue でフィードバックを共有する前に、関係する他のチームメンバーからのフィードバックを統合できると最も役立ちます。
- プロジェクトを軌道に乗せるため、レビュー用のクリエイティブドラフトは最大 3 ラウンドあります。
  - 注意: ドラフトが共有されるたびに、それはすでに Brand Creative チーム内で多くのイテレーションとレビューを経ており、可能な限り最高のバージョンがステークホルダーと共有されることが保証されています。
- コンセプト作成に役立つ外部の例やインスピレーションは奨励されますが、特に独自のブランドアイデンティティを犠牲にして他者のデザインを複製できないことを認識することが重要です。
- 作業をレビューする際、コンテンツ（文法、句読点、スペルを含む）をレビューするのはステークホルダーの責任です。

#### クリエイティブアセットのソース {#sourcing-creative-assets}

セルフサービスのニーズに対するクリエイティブアセットを調達するには、以下の手順を順番に実行してください。

1. **既存の Brand 承認済みコンテンツを使用する:** 写真、イラスト、アイコン、グラフィックなどの[キュレーションされたリソース](https://design.gitlab.com/resources)を閲覧します。Brand のライブラリ内のコンテンツは、Brand からの事前承認なしに使用できます。
1. **Adobe Stock でコンテンツを検索する:** [写真ガイドライン](https://design.gitlab.com/brand-design/photography)を確認してから、[Adobe Stock](https://stock.adobe.com/)から適切なものを選択します。アセットを確認してダウンロードするには、[Brand チームに連絡](/handbook/marketing/brand-experience/brand-creative/#stock-photography)してください。
1. **新規アセットをリクエストする:** オリジナルのビジュアル素材の制作を Brand チームに[依頼](/handbook/marketing/brand-experience/brand-creative/#how-to-submit-a-request)します。
1. **AI を使用してコンテンツを生成する:** すべての AI 生成コンテンツは、使用前に Brand によってレビューおよび承認される必要があり、私たちの[法的パラメータ](/handbook/legal/ip-public-materials-guidelines/#ai-generated-images)を遵守する必要があります。画像が写真およびブランドガイドラインに従っていることを確認してください。承認をリクエストするには、[Brand チームに連絡](/handbook/marketing/brand-experience/brand-creative/#stock-photography)してください。

可視性が高い、ビジネスクリティカル、または外部向けの作業は、開発のために Brand Creative チームを通してルーティングされる必要があることに注意してください。これらの種類のアセットはセルフサービスにせず、社内デザイナーが作成または直接サポートする必要があります。[受付フォーム](/handbook/marketing/brand-experience/brand-creative/#how-to-submit-a-request)からクリエイティブリクエストを提出してください。

#### ストック写真 {#stock-photography}

私たちのチームは、[フォトライブラリ](https://drive.google.com/drive/folders/1VHErs-KSNX1FIIVgXJR3OmIzwU7M4E1M?usp=sharing)に承認されたすぐに使用できるストック画像を集めました。

そのライブラリにある画像以外のものが必要な場合、Brand Design チームには[Adobe Stock](https://stock.adobe.com/)から無制限の画像をダウンロードするライセンスがあります（注意: Standard メディアのみ。Premium および Editorial コンテンツはライセンスに含まれません）。

新しい画像を検索する前に、私たちの[写真ガイドライン](https://design.gitlab.com/brand-design/photography)を確認してください。承認、ダウンロード、または質問については、Slack または関連する Issue で[私たちのチームに連絡](/handbook/marketing/brand-experience/brand-creative/#contacting-the-team)してください。

一般的に、実在の人々、物体、風景の画像は、視聴者が認識し関連付けやすくなります。AI 生成画像を使用する場合は、[写真ガイドライン](https://design.gitlab.com/brand-design/photography/)と[法的パラメータ](/handbook/legal/ip-public-materials-guidelines/#ai-generated-images)を遵守してください。

#### サードパーティとのパートナーシップ {#partnership-with-third-parties}

特定のケースでは、プロジェクトのためにサードパーティのエージェンシーまたはデザインパートナーの支援が導入される場合があります。デザインを外部委託するタイミングの基準は以下のとおりです:

- ブランドガイドラインがサードパーティが作業するための十分なクリエイティブな方向性とパラメータを提供する、ステッカーや現在のビジネス優先順位に合致しないリクエストなどの小規模プロジェクト。
- リクエストのタイムラインや規模を考慮して、Brand and Digital チームが追加のサポートを必要とする大規模なプロジェクト。

サードパーティがデザインをサポートするために導入される場合、ブランドの整合性を確保し、お互いに透明性をもって作業するために、作業を Brand Design チームと共有する必要があります。

#### タヌキの保護 {#preserving-the-tanuki}

タヌキのカスタマイズされたバージョンが、私たちのコミュニティにとって意味のあるものであり、私たちの文化と価値観の重要な側面を表していることを理解しています。2022 年に[リブランド](https://about.gitlab.com/blog/devops-is-at-the-center-of-gitlab/)した際、タヌキを変更しないという戦略的決定を下しました。これらのパラメータは、私たちの[ブランドガイドライン](https://design.gitlab.com/brand-logo/logomark#incorrect-usage)に反映されており、以前のロゴからの意図的な転換であり、以前のロゴはさまざまな色やアクセサリーでカスタマイズすることが多くありました。

タヌキの一貫した外観を維持する理由:

- **代替手段を構築しました。** 2024 年、ロゴを保護しつつコミュニティのクリエイティブな表現のニーズに具体的に対応するため、[Team Expressions Tanuki Tabs](https://design.gitlab.com/style-guides#team-expressions)を立ち上げました。このスケーラブルなシステムは、コミュニティが私たちのロゴを変更することなく、コミュニティグループ、地理的位置、ビジネス機能、TMRG など、活気のあるグループを表現する力を与えます。
- **一貫性は私たちのブランドを強化します。** 私たちのタヌキは最も価値のあるブランドアセットです。変更はブランドアイデンティティを希薄化し、市場プレゼンスを確立し続けるにつれて認識を低下させます。
- **私たちはブランドの成熟度とエンタープライズフォーカスを構築しています。** タヌキを再スタイリングすることは、ブランドにおけるそのビジュアルな役割を弱め、私たちの[ブランド戦略](/handbook/marketing/brand-experience/brand-creative/#mascots)と矛盾します。
- **戦略的なリソース管理が結果を促進します。** 私たちの小規模な Brand Design チームは、会社全体の成長するクリエイティブニーズをサポートしており、ビジネス目標と一致し、明確なビジネス価値を生み出す作業を優先しています。カスタムロゴリクエストはチームの能力を超えて増加し、戦略的な優先事項と一致しません。
- **ブランドの整合性はあらゆる場所に及びます。** 「内部のみ」のデザインでさえ、意図された用途を超えて頻繁に拡散し、ブランド認知度を損なう可能性があります。私たちのロゴは、私たちの会社の最初の印象になることが多いです。一貫して登場することで、業界標準を満たし、リブランド後の年に必要な、明確で信頼できるイメージを維持します。

#### マスコット {#mascots}

私たちは、タヌキにインスピレーションを得たマスコットを使用したり作成したりしないという戦略的アプローチを取りました。この立場は、ブランドの真正性、顧客への結果への焦点を維持し、世界を動かすソフトウェアを作成するために GitLab を毎日使用しているコミュニティとのより深い信頼を構築します。以下のフレームワークは、マスコットキャラクターを使わずにブランドを生き生きと表現するためのビジョンを概説しています:

- **競合他社からの戦略的差別化:** 私たちの主要な競合他社は、マスコットをブランドと同義にするアプローチを取っています。マスコットを諦めることで、GitLab は同じ遊び心のあるキャラクター主導の空間で競争しない明確なブランドアイデンティティを確立し、最大の競合他社から差別化するのに役立ちます。
- **ブランドの成熟度とエンタープライズフォーカス:** GitLab のプロフェッショナルなソフトウェア開発とエンタープライズ DevSecOps への焦点は、キャラクター主導のマーケティングではなく、ビジネス価値に焦点を当てたより洗練されたブランドと一致します。
- **タヌキをマスコットではなくブランド要素として活用:** タヌキロゴマークは、GitLab の価値観を表すブランドの象徴的要素として慎重に統合されています。その構造の中心に DevSecOps を置くことで、タヌキはプラットフォームの無限の可能性を表す戦術的なブランドデバイスになり、そのように高められるべきです。
- **マスコットの落とし穴を避ける:** 私たちの競合他社のブランドガイドラインは、マスコットが「内部で最も効果的に機能する」と認め、「お金、セキュリティ、販売、エンタープライズ提供」のようなトピックには使用しないように特に助言しています。タヌキを擬人化されたキャラクターではなくロゴマークとして保持することで、私たちはブランドにポジティブなビジネスインパクトと信頼を生み出すことができます。

私たちは、マスコットに頼ることなく、ブランドとコミュニティの間の楽しいエンゲージメントを引き出す代替方法があると信じています。これには以下が含まれますが、これらに限定されません:

- ユーザー生成コンテンツとコミュニティストーリー
- 実際の GitLab チームメンバーを紹介する舞台裏のコンテンツ
- ユーザーと交流し価値を提供する教育コンテンツ
- ブランドアクティベーションを通じたインタラクティブな体験とツール
- 顧客の成功とイノベーションの祝賀

このアプローチの将来の再考には、マーケティング戦略、ブランドアイデンティティ、ビジネス目標の根本的な変化が必要になります。そのようなイニシアチブは広範な計画とソートリーダーシップを必要とし、キャンペーンや美的使用などの反応的な対策として行われることはありません。

#### ファンアート {#fanart}

GitLab ブランドは、その始まり以来、チームメンバーやより広いコミュニティのクリエイティブインスピレーションの源となっています。多くの場合、チームメンバーは私たちの価値観、[ソフトウェア](https://about.gitlab.com/stages-devops-lifecycle/)、[タヌキ](https://design.gitlab.com/brand-logo/logomark)ロゴにインスパイアされたスピンオフアートを作成することがあります。

GitLab の知的財産にインスパイアされた、または基づいたアートワーク（「ファンアート」）は、私たちのブランド、製品、会社を必ずしも正確に表現しているわけではなく、ブランドを希薄化させたり、知的財産権を侵害したりする可能性があります。私たちのブランドを保護するため、GitLab チームメンバーは以下のガイドラインに従う必要があります:

**やるべきこと:**

- ファンアートに「unofficial fanart」（非公式ファンアート）ラベルを追加して、コンテンツが公式の GitLab コンテンツではないことを明確にします。テキストは小さくても構いませんが、ファンアートを見る人がラベルにも気付くほど目立つようにしてください。
- 共有する権限のあるファンアート（例: あなた自身が作成したファンアート）のみを共有してください。疑わしい場合は、#legal Slack チャンネルで Legal チームに連絡してください。
- 以下の承認されたプラットフォームでのみ共有してください:

  - 内部 GitLab Slack チャンネルおよび友人へのプライベートメッセージ。
  - Facebook、Twitter、Instagram、TikTok、Reddit の個人ソーシャルメディアアカウントから、より広いオーディエンスに公開で共有できます。
- 「公開」共有について:
  - LinkedIn での共有は、個人の LinkedIn プロフィールと職場との密接な関連性のため禁止されています。
  - 上記以外のプラットフォームで公開でファンアートを共有したい場合は、`#brand` Slack チャンネルで議論してください。

**やってはいけないこと:**

- GitLab ロゴまたはワードマークを使用したファンアートを作成または共有しないでください。
  - ファンアートに他の GitLab IP（GitLab の素材から直接取得したスクリーンショット、肖像、画像など）が組み込まれている場合は、レビューのために #brand に連絡してください。
- ファンアートが公式の GitLab コンテンツであることを示唆しないでください。例:
  - スライドデッキ、印刷資料、グッズなどの GitLab 素材でファンアートを使用しないでください。
  - GitLab の顧客や、GitLab を代表して参加するイベントでファンアートを使用または配布しないでください。
- ファンアートを販売したり、商業目的で使用したりしないでください。例:
  - ファンアートステッカーや T シャツを販売しないでください。
  - ビジネス、サービス、製品の広告にファンアートを使用しないでください。
- 攻撃的、または GitLab のブランドや他のブランドに有害となる可能性のあるファンアートを作成または共有しないでください。
- 他の会社の素材や GitLab に関係のないものとファンアートを組み合わせないでください。

質問がある場合は、`#brand` Slack チャンネルで Brand Creative および Brand Strategy チームに連絡してください。

## Canva のベストプラクティス {#canva-best-practices}

Canva は、ブランドデザインテンプレートを活用することで、チームメンバーがデザインニーズをセルフサービスで対応し、ブランドに沿ったアセットを素早く作成できるようにします。Canva は、チームメンバーが提出したデザインの内部ブランド承認をプラットフォーム上で直接サポートしています。Canva は、コンテンツの多い、または印刷物の資料ではなく、デジタル広告やプロモーションアセットに最適です。コンテンツを頻繁に更新する必要のある資料、A/B テスト用の代替バージョン、またはコアブランディングを使用する短納期のリクエストの資料については、以下の手順と Canva のテンプレートライブラリを参照してください。

印刷作業、詳細なコンセプト作成、またはコアブランディングを超えたカスタムデザインを必要とするより大規模なプロジェクトについては、代わりに[デザインリクエストを提出](/handbook/marketing/brand-experience/brand-creative/#how-to-submit-a-request)してください。これは以下に適用されます:

- `GitLab 主催イベント:` より高い品質を必要とする、私たちが主催またはスポンサーするイベント
- `複数都市でのイベント:` ビジュアルの一貫性が必要な、複数の都市で開催されるイベント
- `カスタムまたはイベント固有のブランディング:` 利用可能な Canva テンプレートで提供されるものを超えた、特定のルックアンドフィールを使用するアセット

### Canva を始めるには、以下のチェックリストを完了してください {#to-get-started-in-canva-please-complete-the-checklist-below}

1. GitLab Enterprise アカウントへの[アクセスをリクエスト](/handbook/marketing/brand-experience/brand-creative/#gitlab-enterprise-access)します。
1. 詳細なチュートリアルについては、Canva の[ヘルプセンター](https://www.canva.com/help/)と[YouTube チャンネル](https://www.youtube.com/c/canva)をご覧ください（[Canva Pro プレイリスト](https://www.youtube.com/watch?v=50x1QczKuB4&list=PLATYfhN6gQz9kEbAk2d1--dY9ca8vZy1b)から始めるのがおすすめです）。
1. 以下に概説されているベストプラクティスをお読みください。
1. GitLab Enterprise アカウントに慣れるために[デモ](https://www.youtube.com/watch?v=SUlaEWej_SI&ab_channel=GitLabUnfiltered)をご覧ください（視聴するには YouTube で GitLab Unfiltered にログインする必要があります）。

### GitLab Enterprise アクセス {#gitlab-enterprise-access}

定期的に Canva でデザインを作成する場合、無料または個人アカウントを使用するのではなく、`GitLab Enterprise` Canva Pro アカウントで作業することをお願いします。アクセスを取得するには、[アクセスリクエスト](/handbook/eta/corporate-it/end-user-services/access-requests/#access-requests-related-pages)Issue を提出してください。これが完了したら、Brand Design チームの誰かがアクセスを許可します。

利用可能なシート数は限られているため、チーム内でアクセスが必要なメンバーを絞り込むことをお勧めします。*注意: 共有ログインは禁止されています*。

**GitLab Enterprise アカウントで作業する利点:**

- **完全な機能性:** アカウント内で作業すると、Canva の Pro 機能とブランドテンプレートにすべてアクセスできます。
- **可視性:** すべてのアセットを 1 つのアカウントに整理することで、より高い透明性が得られ、デザインのイテレーションが合理化されます。
- **ワークフロー:** ブランドアセット、テンプレート、Brand チームの承認に素早くアクセスできるため、コラボレーションが容易になります。

**追加のヒント:**

- Canva にいるときは GitLab Enterprise アカウントにログインしていることを確認してください。既存のログインがある場合、誤ったアカウントにログインしやすいためです。
- 左側のナビゲーションメニューで、自分のデザイン (`Projects`) とチームのデザイン (`GitLab Enterprise`) を切り替えられます。
- Canva の[権限](https://www.canva.com/help/roles-and-permissions/)を変更する必要がある場合は、[Brand Design チームに連絡](/handbook/marketing/brand-experience/brand-creative/#contacting-the-team)してください。アカウントに参加するチームメンバーは自動的に `member` ステータスに設定され、ファイルの編集と共有が許可されます。

### Canva ブランドレビュープロセス {#canva-brand-review-process}

すべてのセルフサービスアセットは使用前にブランドレビューが必要です。既存の Canva テンプレートから作業している場合、ファイルの右上に[デザイン承認](https://www.canva.com/help/get-approval/)をリクエストするオプションが表示されます。これにより、レビューのためにデザインが Brand チームに自動的に提出されます。このオプションが表示されない場合は、[ブランドレビューの依頼](/handbook/marketing/brand-experience/brand-creative/#how-to-submit-a-request)に Canva ファイルへのリンクを添えて提出してください。

レビューの所要期間については、[サービスレベルアグリーメント (SLA)](/handbook/marketing/brand-experience/brand-creative/#turnaround-and-deadlines)を参照してください。緊急のリクエストについては、Issue またはファイルへのリンクとともに Slack の `#brand` チャンネルにご連絡ください。

### ファイルとフォルダ {#files-and-folders}

フォルダには、Canva デザインファイル、サブフォルダ、デバイスからアップロードしたアセットを含められます。フォルダを作成すると、`Projects` の下のフォルダにデフォルトで保存されます。組織の他の人がフォルダを表示および/または編集するには、フォルダを GitLab Enterprise と手動で共有する必要があります。

- 左側のナビゲーションメニューから `Projects` を選択 > `Folder` にホバー > `three dots` をクリック > `Share` > GitLab Enterprise ドロップダウンから `eye icon` (閲覧アクセス) または `pencil icon` (編集アクセス) を選択

### Canva でのデザイン {#designing-in-canva}

**テンプレート**

- Canva には独自のテンプレートが多数ありますが、これらの使用は控えることをお勧めします。再デザインに多くの作業が必要であり、私たちの[ガイドライン](https://design.gitlab.com/brand-introduction)に従わないブランディングを導入するためです。
- GitLab Enterprise アカウントのテンプレートは、ブランドに沿ったデザインを作成するための優れた出発点です。すべての[広告サイズ](https://www.canva.com/folder/FAEitL4a4no)と、その他の[プロモーションとリソース](https://www.canva.com/folder/FAEaQRRT5Qw)のテンプレートがあります。
  - *注意: テンプレートは GitLab Enterprise アカウントの `Folders` タブにあります。これは、構造のない Templates タブの代わりに、テンプレートをフォルダに整理できるようにするためです。*
- テンプレートファイルをクリックすると、紫色のボタンに `Use this template` が表示されます。このオプションを選択すると、デザインを開始できるコピーが自動的に作成されます。
  - *注意: Brand Design チームから事前承認がない限り、`Edit Original` を選択しないでください。これにより、全員のテンプレートが変更されます。*
- 新しいデザインの名前を変更し、ファイル内の未使用のページや指示を削除し、GitLab Enterprise アカウントの関連するフォルダに移動することを忘れないでください。

**新しいファイル**

- カスタムサイズで新しいデザインを作成、移動、ファイル名の変更ができます。
- ファイル名は小文字で、スペースの代わりにハイフンを使用する必要があります。ファイル名にファイルの寸法を含めてください。[頭字語を避ける](/handbook/communication/#writing-style-guidelines)。

**ページ**

- 1 つの Canva ファイルには最大 200 ページを含めることができ、同じサイズで関連する複数のアセットを作成する場合に便利です。
- Canva ファイル内の各ページを複製、削除、命名できます。
- コピーアンドペーストのキーボードショートカットは、1 つのページから別のページに、または 1 つのファイルから別のファイルに要素を複製するのに機能します。
- 異なる寸法でデザインを複製している場合、ファイルを簡単にリサイズできます。ファイルがリサイズされると要素がシフトされるため、それに応じてデザインの要素をリサイズしてください。

**ブランドキット**

- 左側のナビゲーションメニューの `Styles` タブで、GitLab ブランドキットの色パレットとフォント (Inter) が表示されます。
- `Logos` タブには私たちのロゴが表示され、デザインにドラッグアンドドロップできます。

**タイポグラフィ**

- `Text` または `Styles` タブからテキストを追加します。これにより、Inter と適切なフォントウェイトを持つテキストボックスが自動的に追加されます。ただし、これらのテキストボックスは、私たちの[タイポグラフィガイドライン](https://design.gitlab.com/brand-design/typography/)に従って書式設定する必要があります:
  - すべてのテキストを左揃えにします。
  - 見出しと CTA には GitLab Sans Bold を、サブヘッドとボディコピーには Regular を使用します。
  - 行間隔は見出しで 1.1、その他のテキストで 1.2 に設定します。すべてのコピーで文字間隔は 0 のままにします。
  - CTA スタイリングについては、既存の[テンプレート](https://www.canva.com/design/DAEn7PYZ4qk/sPB7Q15nJttFdb3UVPnW1Q/view?utm_content=DAEn7PYZ4qk&utm_campaign=designshare&utm_medium=link&utm_source=sharebutton&mode=preview)からコピーするか、ガイドラインを参照してください。
  - テキストの背景が読みやすさのために十分なコントラストを提供していることを確認してください。
  - [アクセシビリティ](https://design.gitlab.com/brand-design/color#contrast-and-accessibility)のために White または Charcoal テキストを使用してください。

**グラフィック**

- `Elements` タブからグラフィックを検索および追加できますが、慎重に使用してください。このタブは基本的な形状、ライン、画像フレームを見つけるのに最適です。それを超えて、デザインをブランドに沿わせるために、GitLab の[アイコンライブラリ](https://gitlab.com/gitlab-com/marketing/corporate_marketing/corporate-marketing/-/tree/master/design/_resources/_designer-resources/assets/icon-library/marketing-icons)のグラフィックを使用してください。
- すべての要素はデザインにドラッグアンドドロップできます。`Uploads` タブでブランド化されたアセットをアップロードします。透明な背景を持つ .png ファイル形式が最適です。
- ほとんどの Canva 要素について、GitLab の色パレットを使用していることを確認するためにグラフィックの色を調整できます。[色のガイドライン](https://design.gitlab.com/brand-design/color)を参照し、アクセントカラーは控えめに使用してください。
- 一部の Canva 要素のラインウェイトも変更できます。私たちの[イラストガイドライン](https://design.gitlab.com/brand-design/visual-design-brand-illustrations)と一貫性を保つため、1 〜 2 のラインウェイトが最適です。

**写真**

- デザインに写真を追加する必要がある場合、Elements タブに表示される Canva の写真ではなく、私たちの[フォトライブラリ](https://drive.google.com/drive/folders/1VHErs-KSNX1FIIVgXJR3OmIzwU7M4E1M?usp=sharing)からの承認された画像を使用するのが最適です。
- 画像を選択して配置するときは、私たちの[写真ガイドライン](https://design.gitlab.com/brand-design/photography/)を参照してください。
  - 追加のオプションが必要な場合、Brand Design チームに[Adobe Stock](https://stock.adobe.com/)から画像をソースしてもらうリクエストを行えます。

**レイアウトと整列**

- ファイルに Canva の推奨される余白間隔を使用してください。これらは、デザイン内で要素を移動するときにマゼンタの線として表示されます。
- 破線のマゼンタの線が、要素同士が整列している場合にハイライトされます。
- 項目は、ツールバーのツールを使用して、固定、グループ化、整列、反転、回転、スケール、レイヤー化できます。

**エクスポート**

デザインをエクスポートするには、右上隅の `Share` を選択 > `Download` > ファイルタイプを選択 > `Download` をクリックして、アセットをデバイスにダウンロードします。
`Share` メニューから、他の人をファイルでコラボレーションするように招待することもできます。
Canva の権限に応じて、`Template` > `Publish Template` を選択してファイルをテンプレートとして共有できる場合があります。

## 私たちの働き方 {#how-we-work}

### Brand Design チームの構造 {#brand-design-team-structure}

私たちは皆、ブランドデザイナー、ブランドチャンピオン、批判的思考の問題解決者、戦略家、チームメイトです。お互いの強みを活用しながら、集合的な知識と専門知識を成長させています。私たちは、GitLab の価値観に従い、Issue とエピックを使用して作業を追跡することによって作業します。

#### 責任 {#responsibilities}

- **リーンで効率的:** 全員の強みと専門知識を活用し、チームとブランドのために最善の決定を下すことをお互いに信頼します。
- **複数の役割を担う:** 役割の要求するさまざまなタスクに取り組む柔軟性を持ち、すべてはチームと会社の最善のために。
- **クリエイティブコンセプトを開発する:** 個々のプロジェクトのクリエイティブな方向性を推進します。大規模プロジェクトでは、Adam と Luke がコアコンセプト開発を担当し、それを議論、フィードバック、洗練のために広いチームに提示します。
- **クリエイティブを実行する:** クリエイティブな方向性に基づいたタッチポイントの素材を通じて、クリエイティブな方向性を具現化します。すべては[時間を適切に管理しながら](/handbook/leadership/#managers-of-one)行います。
- **GitLab ブランドを擁護する:** 私たちの[ブランドガイドライン](https://design.gitlab.com/brand-introduction)を知り、貢献し、維持し、ブランドの整合性を保つために、チーム内外の素材をレビューします。
- **ツールを知る:** Adobe Suite と Figma（デザイン用）、Mural と FigJam（ブレーンストーミング用）、Canva（セルフサービスアセット作成用）、Google Suite（全社向け素材用）に習熟していること。

#### デザイン承認 {#design-approvals}

チームは、できる限り頻繁にチームから構造化された直接的なフィードバックを求めながら、GitLab ブランドのために可能な限り最善の決定を下すことができるようにエンパワーされていると感じるべきです。Adam と Luke は必要に応じて最終的な決定を下すためにここにいますが、進歩のボトルネックである必要はありません。

### チームワークフロー {#team-workflow}

- **チームチェックイン:** 私たちには 2 つの定期的なチームシンクがあります: (1) 月曜日の [Brand Creative hours](https://docs.google.com/document/d/1SOxh6UPZ7n0oGUdxc1p4CggCXbz-uLzQN8DL-_AUEMg/edit?usp=sharing) コールで、追いつきと今後 1 週間の作業について話します。(2) 水曜日の Brand Creative hours コールで、プロジェクトに対するフィードバックを得たり、対処すべきトピックについてコラボレーションしたりします。
- **Issue での作業:** すべてのデザインリクエストには、私たちの[Issue テンプレート](#how-to-submit-a-request)を使用し、`mktg-status::triage`、`corporate-marketing`、`design` Issue ラベルを含めて、[チームのトリアージボード](https://gitlab.com/groups/gitlab-com/marketing/brand-product-marketing/brand-product-marketing/-/boards/7300835?label_name&label_name&label_name)に表示する必要があります。チームの Senior DesignOps である Michelle は、週の初めに作業をトリアージし、チームメンバーは自分自身に作業を割り当てることもできます。
  - 注意: 検索バーの左側で現在「Brand Design TRIAGE Board」と表示されている場所のドロップダウンオプションを選択することで、誰もが個人化されたボードを見ることができます。
  - 注意: エピックは[エピックボード](https://gitlab.com/groups/gitlab-com/marketing/brand-product-marketing/brand-product-marketing/-/epic_boards)で見ることができます。
- **共同作業:** 各人の強みを活用してチームとして一緒に作業します。作業は通常、デザインスキルがリクエストに合うチームメンバーにトリアージされるか、または組み合わせた才能を使用してプロジェクトで一緒にコラボレーションします。
- **小規模プロジェクト:** 小規模プロジェクトは通常、1 人のデザイナーに割り当てられ、2 週間以内に完了します。GitLab での迅速なターンアラウンドを考えると、私たちは小さなイテレーションで作業し、それを MVC（[最小有用変更](/handbook/product/product-principles/#the-minimal-lovable-product-mlp)）アプローチと呼びます。
- **中規模および大規模プロジェクト:** より大規模なプロジェクトについては、リクエストを評価してからタイムラインを提案します。ユニークなコンセプトを持つキャンペーンやプロジェクトでは、広いチームまたは割り当てられた担当者と、非同期またはクロスファンクショナルな通話でブレーンストーミングセッションを開始し、その後、コンセプトをステークホルダーに提案します。
- **作業の共有:** 作業は早く頻繁に共有する必要があり、チームコールまたは私たちのプライベート `#brand-design-team` Slack チャンネルで非同期に共有します。ドラフトは通常、Issue の[デザインタブ](https://docs.gitlab.com/ee/user/project/issues/design_management.html)を使用するか、コメントのスクリーンショットとしてステークホルダーと非同期に共有されます。

### 作業の保存 {#saving-work}

私たちは [Brand Design リポジトリ](https://gitlab.com/gitlab-com/marketing/brand-product-marketing/brand-product-marketing/brand-design)から作業をローカルにアップロードおよびプルします。機密プロジェクトと大きな印刷ファイルは、リポジトリと同じ方法で整理されているチームの[Google Drive](https://drive.google.com/drive/u/0/folders/0AG8nDFLsOkOvUk9PVA)に保存されます。共同作業のためのチームの[Figma](https://www.figma.com/files/972612628770206748/team/997176040728593838/GitLab-Brand-Design?fuid=816750625196599153)もあります。

- リポジトリのトップレベルフォルダはプロジェクトタイプによって整理されています。そこから、カテゴリによって、場合によっては会計年度によって細分化されます。
- デフォルトでは、すべてのソースファイルは、より小さなエクスポートファイル（デジタル広告など）と一緒にリポジトリに保存する必要があります。より大きなエクスポート（印刷可能ファイルなど）の場合は、チームドライブに保存および共有してください。
- フォルダ名には、小文字、スペースの代わりにダッシュを使用し、特殊文字は含めないでください。
  - *例:* field-marketing-events

#### Brand Design リポジトリに Terminal を使用する {#using-terminal-for-the-brand-design-repository}

- 作業を最新に保つために、少なくとも 1 日 1 回は頻繁に[プッシュとプル](https://docs.gitlab.com/ee/topics/git/commands.html#pull-and-push)してください。他の人も作業しているかもしれないファイルで作業している場合は、誰も他の人の作業を上書きしないようにチームと連絡してください。
- デザインアセットのプッシュとプルを開始するには、`brand-design` リポジトリのローカルクローンをマシンに[セットアップ](https://docs.google.com/document/d/1u7iNFnbD4Nj4aeLRFpmnzHewgKBjCwdyjvTuOND0rfA/edit?usp=sharing)します。日常の作業のために、ここでは作業のプルとプッシュに使用される一般的な git コマンドを、使用すべき順序で示します:
  - `cd brand-design` - このコマンドは [Terminal アプリ](https://support.apple.com/guide/terminal/open-or-quit-terminal-apd5265185d-f365-44cb-8b09-71a064a42125/mac)を開いたときに 1 回だけ使用する必要があります。マシンにリポジトリを保存した場所によっては、`brand-design` フォルダに到達するまで、`cd` [親フォルダ名] コマンドを複数回実行する必要があるかもしれません。
  - `git pull` - これにより、ローカルリポジトリがチームの他のメンバーが行った変更を反映するように更新されます。作業を開始する前、または新しい作業をプッシュする前にこのコマンドを実行します。
  - `git status` - オプションコマンド。これにより、リポジトリにプッシュバックする必要があるローカルでの変更の概要が提供されます。
  - `git checkout [`insert file path`]` - オプションコマンド。これは、リポジトリにプッシュしたくないファイルを削除するために使用できます。
  - `git add .` - 作業をプッシュする前にこのコマンドを使用します。これにより、変更を加えたすべてのファイルが追加されます。
  - `git commit -m "`[insert description of changes]`"` - 変更の概要を含むメッセージを含めてください。これは全員に表示され、コンテキストを提供します。
  - `git push origin main` - これにより、変更を説明するコミットメッセージとともに、すべての変更がリポジトリにプッシュバックされます。
  - `git pull --rebase`, それに続いて `git push origin main` - プッシュ時にエラーが発生した場合にリセットするためにこの 2 つのコマンドを使用します。

#### ファイル命名規則 {#file-naming-conventions}

- ファイルは次の規則で命名する必要があります: [[project-type](https://docs.google.com/document/d/10RVi2eyU4Nbl2no3RdoqhdTzHoasHwDdXvebY4OZDGg/edit#heading=h.lxkdoedvr3lk)]-[project-name]-[asset-type]-[issue-number]-[asset-dimensions]-[fiscal-year]
  - *例:* display-ad-banner-0842-160x600-fy25
- ファイル名にキャラクター記号を追加しないでください: % , _ / （必要な場合のみ、ピリオドは使用可）
- ベンダーの仕様またはプロジェクトが特定の命名規則に従うことを要求している場合、その規則が私たちのものをオーバーライドします。納品後にファイル名を変更する必要はありません。
- ファイル名は小文字で、スペースの代わりにハイフンを使用する必要があります。ファイル名にファイルの寸法を含めてください。[頭字語を避ける](/handbook/communication/#writing-style-guidelines)。
- Google Drive とリポジトリの両方がバージョン履歴を保存します。そのため、ファイルへの編集が行われると、ファイルは上書き保存できます。

#### eBook、ホワイトペーパー、1 ページ資料 {#ebooks-whitepapers-and-one-pagers}

- 各出版物のデザインテンプレートは[こちら](https://gitlab.com/gitlab-com/marketing/corporate_marketing/corporate-marketing/-/tree/master/design/_resources/_designer-resources/templates)にあります。
- 私たちの出版物は翻訳のために Smartling に送られることがよくあります。簡単にダウンロードできるよう、パッケージ化された作品の .zip ファイルを保存してください。
- ほとんどの 1 ページ資料は、私たちの[Google Doc テンプレート](https://drive.google.com/drive/folders/1U97a05txXI29pGxjOtLiG4DW-zBMHAU5?usp=sharing)のいずれかを使用してセルフサービスできます。

#### デジタル広告 {#digital-ads}

- デジタル広告は作成後にカスタマイズが必要なことが多く、そのためセルフサービスを容易にするために Canva を推奨します。一部の広告は、特定の仕様と[ファイル要件](https://support.demandbase.com/hc/en-us/articles/4403962757133-Reference-Non-Personalized-Ad-Specifications)で Demandbase によって編集する必要があります。

#### イベント {#events}

- 展示会ブースは、デフォルトで一般的な GitLab ブランドを使用する必要があります。これらのような一般的なイベントは、リポジトリ内で年ごとに整理されています。
- 私たちが主催する定期的なイベント（Sales Kickoff、Contribute、Commit）は毎年異なるテーマを持ち、新しいクリエイティブな方向性をインスパイアします。これらのイベントには独自のフォルダがあり、その中で年ごとに整理されています。

### design.gitlab.com (Pajamas) のブランドガイドラインの維持 {#maintaining-the-brand-guidelines-on-designgitlabcom-pajamas}

Brand Design チームは、[design.gitlab.com](https://design.gitlab.com/brand-introduction) ([Pajamas](https://design.gitlab.com/))のブランドガイドラインを維持しています。私たちのチームの目的のために、コミットの修正を除き、[Web IDE](https://docs.gitlab.com/ee/user/project/web_ide/)を使用してガイドラインを更新できます。

開始するには、以下のワークフローに従い、Product チームとの[デモ](https://youtu.be/d8vUeHCkbnk)をご確認ください。ローカルで変更を加えるか、コミットを修正するには、これらの [Terminal 用の指示](https://docs.google.com/document/d/1u7iNFnbD4Nj4aeLRFpmnzHewgKBjCwdyjvTuOND0rfA/edit?tab=t.qjs7a6jmfyjx)に従ってください。

#### Web IDE の使用 {#using-web-ide}

1. [Pajamas](https://design.gitlab.com/)を開き、更新が必要なページに移動します。
1. ページの一番下までスクロールし、`Open Web IDE` を選択します。

#### Web IDE での Pajamas コンテンツ構造 {#pajamas-content-structure-in-web-ide}

私たちのブランドガイドラインのページは `Contents` フォルダにあります。対応する `.md` テキストファイルで変更を加えます。関連するコンテンツは以下のとおりです:

1. `brand-design:` このフォルダには、デザインの基礎に関連するページが含まれています。
1. `brand-logo:` このフォルダには、ロゴガイドラインに関連するページが含まれています。
1. `brand-messaging:` このフォルダには、メッセージングとブランドアイデンティティに関連するページが含まれています。
1. `brand-introduction.md`、`resources.md`、`style-guides.md`: これらは、ブランドガイドラインに関連するサイトの追加のトップレベルページです。
1. `static` > `img` > `brand:` `brand` フォルダには、ブランドガイドラインにリンクされるすべてのメディアが保存されます。
1. `nav.json:` このファイルは、Pajamas のナビゲーションバーに反映される構造を決定します。

#### Pajamas に新しいページを追加する {#adding-a-new-page-to-pajamas}

1. ページが配置されるフォルダを右クリックします。`New File` を選択します。
1. ファイル名を追加します（これは URL パスに反映されるものです）。新しい Markdown ページを示すために `.md` 拡張子で終わります。
1. `nav.json` ファイルを開いて、新しいページでナビゲーションバーを更新します。
1. ページを整理するために[ナビバー設定](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/blob/main/doc/navigation.md)に従います。他のページの下にページをネストすると、ナビゲーションバーにドロップダウンが作成されます。
   1. `title` は、ページに表示する名前です。
   1. `path` は、URL パスに反映されるものです（これは作成したページのファイル名と一致する必要があります）。

**注意:** Pajamas は markdown を使用し、見出しスタイルはハンドブックと一致します。通常通りコンテンツを追加します。

#### メディアの最適化とアップロード {#optimizing-and-uploading-media}

適切なファイル形式を選択し、それに応じて最適化します:

1. `.svg` 形式はページに合わせてスケールするため理想的です。アップロード前に[SVGO](https://jakearchibald.github.io/svgomg/)を使用してファイルを最適化してください。
1. `.png` または `.jpg` は画像を含むグラフィックに適しています。アップロード前にグラフィックを[最適化](https://tinypng.com/)してください。
1. `.gif` 形式は受け付けられません。
1. すべてのファイルを `brand` フォルダ (`static` > `img` > `brand`) にアップロードします。
1. ビデオは Vimeo または YouTube から埋め込みできます。

`figures` を使用してメディアを追加します。これは、ビジュアルとキャプションを接続します。`figures` 形式の内訳は次のとおりです:

1. `aria-label=` このテキストは、`fig caption` と同じにすることができます。
1. `img class=` これは、画像の表示サイズを書式設定します。`img-50` は、ページの幅の 50% に幅を縮小します。`gl-p-5` はページの全幅にスケールします。
1. `src=` これは画像の場所に対応します。これは、`static` > `img` > `brand` フォルダにアップロードしたものに対応するファイル名と一致する必要があります。
   1. .png で作業している場合は、`light src=` または `dark src=` を使用して、画像がライトモードとダークモードで一貫して表示されるように、固定された白または黒の背景を作成します。
1. `alt=` これは、メディアがページに表示されない場合に表示される代替テキストです。これは、`aria-label` と `fig caption` よりも説明的でユニークである必要があります。
   1. ページに十分な詳細がすでに提供されている場合は、空白のままにできます: `alt=""`
1. `fig caption` これは、グラフィックの下に表示される説明的なテキストです。

#### マージリクエストのプッシュ {#pushing-your-merge-request}

小さなコミットによりコラボレーションが容易になります。物事を整理整頓するために、単一のマージリクエスト内で必要な最小の変更のみを行ってください。例えば、Typography と Brand Motion の両方のページに更新が必要な場合は、変更を 2 つの MR に分割してください。

1. [conventional commits](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/blob/main/doc/commits.md#pajamas-commit-conventions)を使用します。コミットメッセージは 72 文字未満である必要があります。マージリクエストの説明では、より詳細を追加できます。
   1. **コミット例:** `Feat(BrandMotion): embed video samples`.
      1. '*Feat*' はコミットの '*type*' を示します。*F* を必ず大文字にしてください。
      1. '*BrandMotion*' は変更が行われたサイトページを識別します。
      1. '*embed video samples*' は行われた変更を説明します。
1. コミットを `new branch` に `push` します。次に、`create MR` を選択します。
1. マージリクエストの説明を使用して、変更に関連する Issue またはドキュメントを含む、レビュアーに役立つ追加の詳細を追加します。
1. マージリクエストを自分自身に割り当てます。
1. チームの少なくとも 1 人を `Reviewer` として割り当てます。理想的には、必要な変更についてすでに認識している人物です。
1. 行ったコミットのタイプを反映するラベルを追加します。私たちの目的では、ほとんどの場合 `type:feature:` ラベルになります。
   1. `type:feature:` 新機能、機能変更、改善を提供する取り組み。
   1. `type:maintenance:` 機能でもバグでもない、維持作業と追いつき修正の改善。
   1. `type:bug:` 出荷されたコードの欠陥とそれらの欠陥の修正。
1. 希望のタイムラインに合致する[マイルストーン](/handbook/engineering/releases/monthly-releases/#monthly-release-schedule)を添付します。私たちの目的では、最新の GitLab リリースをデフォルトとします。例: `18.11`
1. `Merge options` の下で、`Squash commits when merge request is accepted.` のボックスを選択します。
1. `create merge request` を選択します。
1. 必要に応じて編集または修正を行います。より大きな編集の場合は、マージリクエストの `Changes` ページに移動し、3 つの積み重ねられたドットをクリックして、`Edit in Web IDE` を選択します。これにより、変更を含む別のコミットをプッシュできます。または、より小さなコンテンツ編集の場合は、`Changes` ページのコード行に移動して、コメントアイコンをクリックし、コメントツールバーの `Insert suggestion` アイコンをクリックして、ハイライトされた緑のテキストに直接変更を加えるだけです。次に、複数の提案を一度にバッチ処理し、`Apply suggestion(s)` を選択して、これらの編集が自動的に MR に追加されるようにできます。
1. GitLab Duo チャット機能を使用すると、パイプラインが失敗した場合に必要な変更を特定するのに役立ちます。また、ジョブページに移動して `Troubleshoot pipeline` を選択して、修正を特定することもできます。
1. `Reviewer` は、自分の名前の横にある緑のチェックマークを押すことで承認する必要があります。`review app` をチェックして、行われた変更をプレビューしてください。
1. パイプラインが正常に通過し、私たちのチームからの承認が得られたら、Product チームから Jeremy または Taurie のいずれかを `reviewer` として割り当てます。
