---
title: "Web Archives in German Courts: A Legal Framework"
description: "How German courts weigh web archives as evidence: § 371a ZPO, qualified electronic signatures, the Wayback Machine in case law, and the five-tier hierarchy from notarised captures to screenshots."
author: Basile Simon
date: 2026-07-24
lang: en
translation: webarchive-als-beweismittel-vor-deutschen-gerichten
---

_Diese Analyse ist auch [auf Deutsch verfügbar](/news/webarchive-als-beweismittel-vor-deutschen-gerichten)._

Last November we announced a legal analysis of how German courts treat web archives, available on request only. It has since been fact-checked by a student from the critical law training programme at the European Center for Constitutional and Human Rights, and we are now publishing its substance openly. The full memorandum, with its complete apparatus of some 75 footnotes, remains available by email at <hi@evidx.de>.

## The short version

German law provides no special evidentiary status for web archives. They are treated as ordinary "objects for visual inspection" (_Augenscheinsobjekte_) subject to free judicial evaluation[^1] — unless enhanced through qualified electronic signatures (QES) or timestamps meeting eIDAS standards. Perhaps paradoxically, civil proceedings impose stricter authentication requirements than criminal proceedings: § 371a ZPO creates a statutory presumption of authenticity for QES-signed documents, rebuttable only by "serious doubts" and shifting the burden of proof to the challenging party, while criminal procedure relies entirely on judicial discretion under § 261 StPO.

Authentication through qualified signatures, certified timestamps, and meticulous chain of custody documentation is thus not optional but essential for web evidence to carry meaningful weight — especially since mandatory electronic filing via beA[^2] means digital evidence competence now determines malpractice exposure.

## What the courts have said

The Wayback Machine occupies a complex position. The _Bundespatentgericht_ endorsed it for proving patent prior art, citing the EUIPN's explicit recommendation of web archiving services over search engine screenshots[^7]. But both LG Karlsruhe and OLG Nürnberg rejected it for proving commercial activity and contract violations, noting that archived content lies outside defendants' control and "is generally excluded as a location for advertising measures"[^8]. The emerging doctrine is that independent third-party archives beat self-created screenshots for historical and technical facts, but source must match purpose.

## The five-tier hierarchy

Let's simplify: 

| Tier | Methodology | Statutory status | Probative weight |
| --- | --- | --- | --- |
| **1 — Apex** | Notarised captures (e.g. online.notar.de) | Public document, § 371a para. 3 ZPO | **Highest**: presumption of authenticity; reverses burden of proof |
| **2 — High** | Qualified electronic signatures (QES) | Private electronic document, § 371a para. 1 ZPO | **Strong**: prima facie proof, rebutted only by "serious doubts" |
| **3 — Middle** | Archiving services (e.g. NetzBeweis, Renick.io) | Object for visual inspection | **Moderate–high**: AES and qualified timestamps |
| **4 — Specialist** | Forensic IT captures | Object for visual inspection | **Technical**: high credibility with expert testimony |
| **5 — Lowest** | Simple screenshots | Object for visual inspection | **Weak**: free judicial evaluation; highly vulnerable |

Notarised captures carry the highest weight but remain rare due to cost. QES-signed documents are the most practical high-value option: legal effect equal to handwritten signatures, issued under eIDAS by trust service providers supervised by the Bundesnetzagentur. Forensic captures earn credibility through BSI IT-forensics standards — hash verification, WARC preservation, four-eyes principle, full chain of custody[^9]. Simple screenshots sit at the bottom: as the scholarship puts it, "even a smartphone with image editing functions can be used for manipulation"[^10].

Since January 2022, § 130d ZPO requires lawyers to file exclusively electronically via beA — paper submissions are invalid. Web evidence must be submitted as electronic attachments, with qualified timestamps under Article 41 eIDAS proving _when_ content existed and QES proving _who_ captured it.


## About this analysis

This analysis covers German law and EU regulations as of February 2026; the EU e-Evidence Package (anticipated August 2026) may alter these requirements. It is undergoing peer review, and should not be relied upon as legal advice. The full memorandum with complete citations is available on request: <hi@evidx.de>.

[^1]: § 286 ZPO (_freie Beweiswürdigung_).

[^2]: The "special electronic attorney mailbox" (_besonderes elektronisches Anwaltspostfach_), mandatory since January 2022 under § 130d ZPO.

[^3]: LG Hamburg, March 14, 2008 (file no. 308 O 76/07), BeckRS 2008, 5929.

[^4]: OLG Jena, November 28, 2018 (file no. 2 U 524/17), GRUR-RR 2019, 238.

[^5]: BGH, July 1, 2021 (file no. 3 StR 518/19), NStZ 2022, 354.

[^6]: BGH, October 10, 2023 (file no. XI ZB 123).

[^7]: BPatG, February 18, 2021 (file no. 30 W (pat) 807/18), GRUR-RS 2021, 19296.

[^8]: LG Karlsruhe, February 16, 2023 (file no. 13 O 2/23 KfH), GRUR-RS 2023, 2296; OLG Nürnberg, February 19, 2024 (file no. 3 U 2291/23), GRUR-RS 2024, 3515.

[^9]: Federal Office for Information Security (BSI), "Guideline IT-Forensics", 2011.

[^10]: Möllers, Salemi & Schliwinski, "Digitale Beweise im Straf- und Zivilprozess", IRIS 2022 proceedings, pp. 169–178 (174).
