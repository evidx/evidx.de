---
title: What is a WACZ file? A plain-language guide to web archives that can prove themselves
description: WACZ is the file format behind verifiable web captures. What's inside one, how it builds on WARC, how signing works, and why journalists and investigators should care.
author: Basile Simon
date: 2026-11-12
---

If you've read anything we've published about [evidx](https://evidx.de), you've seen the word WACZ. We use it a lot, and we've never stopped to explain it. This is that explanation — and the page the rest of our writing now points back to.

**The short version: a WACZ is a web page, saved whole, in a single file that carries its own table of contents and can carry its own proof.** You can open it, replay the page as it looked, and, if it was signed, check that nobody has touched it since.

It's pronounced "wacks," as far as anyone agrees, and it stands for _Web Archive Collection Zipped_.

---

**Why not just save the page?**

Saving a page as a PDF or a screenshot gives you a picture of it. Saving it as HTML gives you a skeleton with the images and styles left behind, still pointing at a server that may no longer answer.

A web archive does something different: it records the conversation between your browser and the website. Every request, every response, the headers, the HTML, the images, the scripts. Later, a viewer can replay that conversation and rebuild the page, links and all, without going back to the live site.

That fidelity is what makes it evidence. I wrote about [why screenshots fall short](/news/beyond-screenshots); a web archive is the answer to that problem.

---

**A short primer on WARC**

WACZ doesn't replace the older format underneath it. It wraps it.

**WARC** (Web ARChive) is the standard container for recorded web traffic. It's been around since the early 2000s, it became an international standard ([ISO 28500](https://www.iso.org/standard/68004.html)), and it's what the Internet Archive and national libraries use to preserve the web at scale.

A WARC file is, roughly, a long list of records stacked one after another: _here is the request we made, here is the response we got, here is when, and here is where it came from_. Each record carries a few headers of its own: the target URL, the date, a digest of the content.

WARC is excellent at one thing: preserving. It was designed for archivists crawling billions of pages, and it does that job very well. What it was not designed for is _using_ a single capture afterwards:

- A WARC has no index. To find one URL, a viewer has to read through the file.
- A WARC has no overall description of what's in it, or who made it.
- A WARC has no built-in way to prove that it's unchanged.

Those gaps are exactly what WACZ fills.

---

**What's inside a WACZ**

A WACZ is a ZIP file with a fixed layout. Rename one to `.zip` and you can open it and look around. This is the structure, which Starling Lab's diagram below shows nicely:

![A WACZ container holds an archive folder, an indexes folder and a pages folder. Each is hashed into datapackage.json, whose own hash is signed by an authentication service and returned as datapackage-digest.json. Diagram courtesy of Starling Lab.](/images/wacz-container-diagram.png)

_Diagram courtesy of [Starling Lab](https://www.starlinglab.org)._

- **`archive/`** holds the WARC file or files: the recorded traffic, the actual content of the capture.
- **`indexes/`** holds an index of every URL in the archive and where to find it, so a viewer can jump straight to what it needs.
- **`pages/`** lists the pages that were captured on purpose, as opposed to the images and scripts loaded along the way, with their titles and timestamps.
- **`datapackage.json`** is the manifest. It lists every file in the container along with its cryptographic hash, a fingerprint that changes if even one byte does.
- **`datapackage-digest.json`** is where the proof lives. It stores a hash of the manifest and, when the archive is signed, the signature.

Two things follow from that design.

**It's portable.** One file, no server to run. You can email it, store it in your newsroom's drive, put it on a USB stick for a lawyer.

**It's fast.** Because of the indexes, a viewer such as [ReplayWeb.page](https://replayweb.page) doesn't need to unpack the whole archive; it reads only the pieces required to show the page you asked for. A capture of a heavy page with video can open in seconds.

---

**How a WACZ proves itself**

This is the part that matters most for evidence, and it's built from simple pieces chained together.

1. Every folder's contents are hashed, and those hashes are written into `datapackage.json`.
2. That manifest is then hashed too. Change any file in the archive and its hash no longer matches the manifest; change the manifest to hide it, and the manifest's own hash no longer matches.
3. The manifest's hash is sent to a signing service, which signs it with a private key and sends back the signature. That signature goes into `datapackage-digest.json`.
4. The signing service's identity is itself vouched for, in the setup shown above by a certificate issued to a domain by Let's Encrypt, so a verifier can tell _who_ signed, and _when_.

The result is a chain: the content is pinned by hashes, the hashes are pinned by the manifest, and the manifest is pinned by a signature from a party that isn't you. Anyone with the file can run the check. They don't need to trust you, or us.

A caveat worth saying plainly: signing proves the file hasn't changed since it was signed, and that a particular party signed it at a particular time. It doesn't, on its own, prove that the page was telling the truth, or that it was captured in a clean environment. That's why the habits around the capture matter too: see [why every investigation should start with an empty browser](/news/why-fresh-browser-window-investigation-practice).

---

**The same idea, from a colleague**

If you'd like a second take, my Starling Lab colleague Lindsay's write up [Authenticated Web Archives: WACZ Files](https://dispatch.starlinglab.org/p/authenticated-web-archives-wacz-files?utm_source=publication-search) covers the format and how archives move through Starling Lab's authentication pipeline, where captures are signed once by the capture tool and again by Starling Lab. It's where the diagram above comes from.

---

**Where you'll meet WACZ files**

- **[Browsertrix](https://browsertrix.com)** and **[ArchiveWeb.page](https://archiveweb.page)**, from Webrecorder, are the tools that created the format and still define it. One crawls sites in the cloud, the other captures from your own browser.
- **[evidx](https://evidx.de)** captures every page as a signed WACZ, adds a certified timestamp, and keeps a signed [chain-of-custody log](/news/byline-for-evidence) of everything that happens to it afterwards. Our [step-by-step guide](/news/how-to-use-evidx) shows the workflow.
- **Libraries, archives and research groups** increasingly store web collections as WACZ because it's so easy to host and replay.

If you only remember one thing: **a WARC remembers, a WACZ remembers and can be checked.**

---

**WACZ resources**

The specifications and tools, in the order I'd read them:

- [WACZ specification](https://specs.webrecorder.net/wacz/latest/), by Webrecorder. The definitive reference for the structure described above.
- [Authenticated Web Archives: WACZ Files](https://dispatch.starlinglab.org/p/authenticated-web-archives-wacz-files?utm_source=publication-search), by Lindsay Walker and Starling Lab. A readable introduction to signing and verification.
- [ReplayWeb.page](https://replayweb.page). Drop a WACZ file into your browser and watch the page come back. Nothing is uploaded.
- [WARC format specification](https://iipc.github.io/warc-specifications/), maintained by the International Internet Preservation Consortium. The layer underneath.
- [Webrecorder](https://webrecorder.net), the project behind WACZ, Browsertrix and ArchiveWeb.page.
- [py-wacz](https://github.com/webrecorder/py-wacz), a command-line tool to create and validate WACZ files.
- [Starling Lab on GitHub](https://github.com/starlinglab), with examples of embedding and authenticating archives.
- [Starling Lab](https://www.starlinglab.org), whose Integrity Pipeline signs and registers web archives.

And for why any of this matters in a newsroom or a courtroom, start with [Your screenshot won't survive a legal challenge](/news/beyond-screenshots).
