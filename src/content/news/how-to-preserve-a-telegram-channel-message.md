---
title: How to preserve a Telegram channel message, with proof
description: A step-by-step guide to capturing a public Telegram channel post as a signed, tamper-evident web archive, and sharing a capsule anyone can verify.
author: Basile Simon
date: 2026-11-12
---

Telegram is where a lot of the stories investigators care about first surface: war reporting, leaked documents, extremist networks, official statements that never make it to a website. It is also where posts get edited, deleted, or vanish along with the channel that carried them.

Volumes are lower than on X, but the audience that needs a solid record is exactly the one reading this. So here is how to preserve a single Telegram channel message so that you can stand behind it later: what it said, when you captured it, and that nobody has changed it since.

I'll use a real post from [The Kyiv Independent](https://t.me/KyivIndependent_official)'s public channel, captured with [evidx](https://evidx.de).

---

**Step 1: Find the message and copy its link**

Open the channel in the Telegram app, right-click the message (or long-press on mobile) and choose **Copy Message Link**.

![Telegram's context menu on a channel post, with "Copy Message Link" highlighted.](/images/telegram/copy-message-link.png)

You get a permanent address for that one post, in the form `t.me/channelname/56797`: the channel, then the message number.

While you're here, take note of what the app shows that the web version won't: the reactions, the view count, the subscriber count.

![The same post in the Telegram desktop app, showing reactions, a view count and the channel's 44,294 subscribers.](/images/telegram/telegram-app-message.png)

If those numbers matter to your story, write them down in your notes now, with the time. As we'll see, the capture records the post itself, not the app around it.

---

**Step 2: Open the link in a fresh browser**

Paste the link into a browser. Telegram serves public posts as a plain web page at that address, with the text, the media and a button to view the post in the channel.

Use a [fresh, empty browser window](/news/why-fresh-browser-window-investigation-practice): no logins, no tabs from this morning. It keeps your own session out of the capture and your own identity out of the target's logs.

Then click **Capture Page** in the evidx extension.

![The public Telegram page for the post, open in a browser, with the evidx "Capture Page" button at the bottom right.](/images/telegram/tme-page-capture.png)

![The evidx Capture Page button, close up.](/images/telegram/capture-button.png)

That's the whole of the capturing. What happens next is the point.

---

**Step 3: What you get back**

evidx records the page as a signed web archive: not a picture of it, but the page itself, with its text, its image, its structure and the exchange with Telegram's servers. The format is called WACZ, and I wrote about [why it holds up where a screenshot doesn't](/news/beyond-screenshots).

The capture lands in your collection, with the capture time, the file size and **Signed by** your name attached.

![The capture in evidx's replay view: the Kyiv Independent post rebuilt from the archive, with tabs for Screenshot, DOM Snapshot, WACZ Metadata, Capture Meta and Audit Log.](/images/telegram/capture-replay.png)

What you're looking at is a replay, not a screenshot. The archive is being played back. The tabs along the top open the other layers of the record: a screenshot, the DOM snapshot, the archive's metadata, the capture's own metadata, and the audit log, the signed ledger of everything that has happened to this capture since ([why that matters](/news/byline-for-evidence)).

One thing to be aware of: the web version of a post doesn't carry the reactions or view counts that you saw in the app. That's a limit of what Telegram shows publicly at that address, not of the capture. It's the reason for the note-taking in step 1.

---

**Step 4: Organise it**

Captures go into collections: one per investigation, per client, per channel, however you work. Back in the collection you'll see the post alongside everything else you've gathered, searchable by title, keyword and tag.

![evidx's Default Collection in gallery view, showing the Telegram capture next to other captures, with recent activity on the right.](/images/telegram/collection-gallery.png)

If you're capturing a channel rather than a single post, repeat the steps for each message. Capture the posts around it too: a deletion later is far easier to prove when you have what came before and after. Our [step-by-step guide](/news/how-to-use-evidx) shows how to tag, comment and annotate as you go.

---

**Step 5: Share a capsule, if you need to**

Captures stay on your machine by default. When you need someone else to check one, an editor, a lawyer, a reader, you publish it, deliberately, and evidx gives you a public link.

![The "Capture Published" dialog in evidx, showing the public address of the capture.](/images/telegram/capture-published.png)

Anyone with that link can open the capture and inspect it, rather than take your word for it.

---

**A few honest limits**

- **Public channels only, via this route.** A link to a public post opens for anyone. Private channels and groups need you to be a member, and their messages aren't served as a public web page, so this method won't reach them.
- **Capture early.** A capture proves what the post said when you captured it. It can't recover a post that was already deleted.
- **A capture records what Telegram showed publicly.** Treat the app's own numbers, such as reactions and views, as notes to keep alongside it, not as part of it.

---

**See it for yourself**

This is the capture from the screenshots above, published as a capsule. Open it, replay the post, and check the record.

**[Inspect the capsule →](https://public.evidx.de/bzkqravxq2gpgadj8s5asmexx3)**
