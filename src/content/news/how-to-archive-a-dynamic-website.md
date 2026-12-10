---
title: How to archive a dynamic website as evidence
description: Screenshots and saved HTML miss most of what makes a dynamic website work. It's browser-based capture you need – it preserves scripts, feeds and logged-in pages.
author: Evidx Team
date: 2026-12-08
---

**TL;DR: To archive a dynamic website, it's best to record the conversation between your browser and the website.** Where a screenshot keeps only a snapshot of it, and a flat HTML file a skeleton view, a "proper" web archive preserves the scripts, data and media that build the page, so it can be replayed and checked later.

---

## What makes a website dynamic?

Let's get a few definitions out of the way first.

A _static_ website sends every visitor the same finished files, and a _dynamic_ one builds each page when it's requested (by you!). That generation happens in your browser, from scripts and data the website provides on first load. It can also happen on the server, for whoever is asking. **What you see depends on when you visit, where from and as whom.**

Most of the sites we'd interact with as investigators work this way:

- There's **content that JavaScript builds after the page loads**: for example social media feeds, infinite scroll, comment threads, embedded video and maps.
- There are then **pages that change depending on the visitor**: the classic example being logged-in views, personalised feeds, and regional versions of websites.
- And we should mention **ephemeral pages that overwrite themselves**: live blogs, tickers, webcams. Example: [a pilot project with Airwars](https://russia-eu-cars.airwars.org/) recrawled a Belarus–Lithuania border webcam for six weeks, about 3,800 photographs, and turned a self-overwriting page into a time series. [See this project's case study.](https://dispatch.starlinglab.org/p/pilot-project-on-making-web-preservation)


## How screenshots, saved HTML and public archives miss this kind of content

- **Simple screenshots,** while familiar and portable, keep but one frame, with no code behind it, and are easy to dispute. See [Your screenshot won't survive a legal challenge](/news/beyond-screenshots).
- **Save as HTML, `wget`, SingleFile, etc.** all keep the skeleton, with scripts still calling a live server... that may no longer answer. See [What is a WACZ file?](/news/what-is-a-wacz-file)
- **The Wayback Machine and Archive.today** send their own crawler to fetch the content, so logged-in content is out of reach and not personal to you. Also, the archived copy they produce belongs to someone else in the end. See [what the Archive.today ban means for your sources](/news/archive-dot-today-removed-from-wikipedia).


## How a browser-based capture preserves a dynamic page

That's the route we've chosen with evidx, as we have the luxury of focusing on a specific audience: open-source material investigators. With a browser-based capture:

- The browser records _every_ request and response while the page loads: HTML, scripts, data calls, images, video, etc.
- Packaged as a WACZ file, the archive can be replayed offline without going back to the live site, for example in [ReplayWeb.page](https://replayweb.page).

This allows us **to move from simple captures to evidence-grade preservation**, as the [Berkeley Protocol on Digital Open Source Investigations](https://www.ohchr.org/sites/default/files/documents/publications/OHCHR_BerkeleyProtocol.pdf) defines it. The Protocol asks that _"a digital item remains unchanged from when it was collected"_: hashes and a signature prove the file hasn't changed since it was captured. The Protocol also recommends to keep a documented chain of custody – to this effect, evidx signs and timestamps each capture, and keeps a (signed) log of what happens to it afterwards. 


### Step by step 

1. **Open a fresh browser through evidx.** Click **Capture Page** in the sidebar, and evidx launches an [empty browser window](/news/why-fresh-browser-window-investigation-practice): no logins, no tabs from this morning, but also no cookie pollution.
2. **Go to the page, and sign in if you need to.** Your login will be valid into the capture.
3. **Capture.** Switch back to evidx and click **Capture Page** again. evidx loads the page fresh in the background, scrolls it and plays its media to pull in what loads on demand, and records everything that comes back. Once it's done, the signed capture lands in your collection (on your hard drive for now), with the capture time and your name attached.
4. **Replay and check.** Open the capture to replay the page offline, with its screenshot, DOM snapshot, metadata and audit log alongside. It stays on your machine unless you choose to publish it as a capsule.

Collections, tags and annotations are in the [full guide](/news/how-to-use-evidx).

To see what you get, open the capture from [the Telegram walkthrough](/news/how-to-preserve-a-telegram-channel-message), published as a capsule, and replay it for yourself: **[Inspect the capsule →](https://public.evidx.de/41rry9q7p6js7934wbjnga6ymb)**

