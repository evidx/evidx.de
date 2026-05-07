---
title: Every investigation should start with an empty browser
description: A small ritual borrowed from the Berkeley Protocol — and what it really protects. A note on hygiene before evidence.
author: Basile Simon
date: 2026-05-07
---



Something I've been asked a few times recently by colleagues trying out [evidx](https://evidx.de) is _why does our workflow always begins by opening a fresh, empty browser window_. No tabs from this morning. No history. No logged-in accounts. Nothing.

It's one of those things that feels finicky – but it's about protecting the people doing the work.

---

![](/images/open-browser.png)

If you're researching a far-right network from your normal browser, you are now in their advertising audience. If you're poking at a company's site while logged into your work Gmail, you may be telling that company who is looking. If you click a tracking link from a hostile source while your session carries any identifying signal, you've handed them a thread to pull on. Investigators and sources get burned this way. Nothing dramatic: just a slow leak of who-you-are into places where who-you-are matters.

Starting from an empty browser, ideally one that lives only for the duration of a research session, makes that leak much smaller. It's hygiene in the medical sense: not glamorous, mostly invisible when it works, but very obvious when it doesn't.

---

There's a second ritual I ask people to do, which sounds even more old-fashioned. Before you open the browser, write down what you're about to do, in a captain's log of sorts.

Not a long thing. A few lines in a notebook, or a Google Doc doc, or whatever you use. Just the intent of the session, what you're trying to find out, what you expect to see and what you'd consider a finding. Sometimes the date and time.

This comes from the [Berkeley Protocol on Digital Open Source Investigations](https://www.ohchr.org/sites/default/files/2022-04/OHCHR_BerkeleyProtocol.pdf), which formalises a lot of practices that good investigators already do informally. The Protocol calls for pre-investigative planning: clear research questions, documented scope, an honest attempt to anticipate where bias might creep in. Lawyers do a version of this all the time; it's part of their covering their own back and talk to their objectivity and bias in discovery of evidence.

The captain's log serves a few purposes at once. It slows you down enough to think before you click, which is probably worth it by itself. It creates a record of why you went looking, which matters when someone later asks whether you were fishing or following a lead.

---

Both of these — the empty browser, the captain's log — are pre-capture practices. They happen before any of the cryptographic, chain-of-custody machinery I usually write about kicks in. Signed archives and certified timestamps are part of what makes a capture defensible after the fact. But they can only preserve the conditions you bring to the page: In other words, if you arrive at the page already contaminated — by your session, by your assumptions, by a vague sense of what you're hoping to find — no amount of downstream cryptography fixes that.

Provenance starts earlier than most people think. It starts at the moment you decide to look.
