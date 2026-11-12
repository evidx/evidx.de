---
title: "Webarchive als Beweismittel vor deutschen Gerichten: Der rechtliche Rahmen"
description: "Wie deutsche Gerichte Webarchive als Beweismittel bewerten: § 371a ZPO, qualifizierte elektronische Signaturen, die Wayback Machine in der Rechtsprechung und die fünfstufige Hierarchie von der notariellen Beglaubigung bis zum Screenshot."
author: Basile Simon
date: 2026-07-24
lang: de
translation: web-archives-german-courts-legal-framework
---

_This analysis is also available [in English](/news/web-archives-german-courts-legal-framework)._

Im vergangenen November haben wir eine rechtliche Analyse zur Behandlung von Webarchiven durch deutsche Gerichte angekündigt — damals nur auf Anfrage erhältlich. Sie wurde inzwischen von einer Studentin des Programms für kritische Rechtsausbildung des European Center for Constitutional and Human Rights überprüft, und wir veröffentlichen ihren Inhalt nun offen. Das vollständige Memorandum mit rund 75 Fußnoten bleibt per E-Mail erhältlich: <hi@evidx.de>.

## Das Wichtigste in Kürze

Das deutsche Recht kennt keinen besonderen Beweisstatus für Webarchive. Sie werden als gewöhnliche Augenscheinsobjekte behandelt und unterliegen der freien richterlichen Beweiswürdigung[^1] — es sei denn, sie werden durch qualifizierte elektronische Signaturen (QES) oder Zeitstempel nach eIDAS-Standard aufgewertet. Paradoxerweise stellt der Zivilprozess strengere Authentifizierungsanforderungen als der Strafprozess: § 371a ZPO schafft für QES-signierte Dokumente eine gesetzliche Echtheitsvermutung, die nur durch „ernstliche Zweifel" erschüttert werden kann und die Beweislast auf die bestreitende Partei verlagert — während das Strafverfahren vollständig auf richterliches Ermessen nach § 261 StPO setzt.

Die Botschaft für die Praxis ist eindeutig: Authentifizierung durch qualifizierte Signaturen, zertifizierte Zeitstempel und eine sorgfältig dokumentierte Beweismittelkette ist nicht optional, sondern unverzichtbar — zumal die verpflichtende elektronische Einreichung über das beA[^2] digitale Beweiskompetenz zur Haftungsfrage macht.

## Was die Gerichte entschieden haben

Die Wayback Machine nimmt eine komplexe Stellung ein. Das Bundespatentgericht billigte sie für den Nachweis des Standes der Technik und verwies auf die ausdrückliche Empfehlung des EUIPN, Archivierungsdienste statt Suchmaschinen-Screenshots zu verwenden[^7]. LG Karlsruhe und OLG Nürnberg lehnten sie dagegen für den Nachweis geschäftlicher Handlungen und Vertragsverstöße ab — archivierte Inhalte liegen außerhalb der Kontrolle der Beklagten, und die Plattform „scheide als Ort werblicher Maßnahmen in aller Regel aus"[^8]. Die entstehende Doktrin: Unabhängige Drittarchive schlagen selbst erstellte Screenshots bei historischen und technischen Tatsachen — aber die Quelle muss zum Beweiszweck passen.

## Die fünfstufige Hierarchie

| Stufe | Methode | Rechtlicher Status | Beweiswert |
| --- | --- | --- | --- |
| **1 — Spitze** | Notarielle Aufnahmen (z. B. online.notar.de) | Öffentliche Urkunde, § 371a Abs. 3 ZPO | **Höchster**: Echtheitsvermutung; Beweislastumkehr |
| **2 — Hoch** | Qualifizierte elektronische Signaturen (QES) | Privates elektronisches Dokument, § 371a Abs. 1 ZPO | **Stark**: Anscheinsbeweis, nur durch „ernstliche Zweifel" erschütterbar |
| **3 — Mittel** | Archivierungsdienste (z. B. NetzBeweis, Renick.io) | Augenscheinsobjekt | **Mittel bis hoch**: AES und qualifizierte Zeitstempel |
| **4 — Spezialisiert** | Forensische IT-Sicherungen | Augenscheinsobjekt | **Technisch**: hohe Glaubwürdigkeit mit Sachverständigenaussage |
| **5 — Unterste** | Einfache Screenshots | Augenscheinsobjekt | **Schwach**: freie Beweiswürdigung; leicht angreifbar |

Notarielle Aufnahmen haben das höchste Gewicht, bleiben aber wegen der Kosten selten. QES-signierte Dokumente sind die praktikabelste hochwertige Option: Rechtswirkung wie handschriftliche Unterschriften, ausgestellt nach eIDAS von Vertrauensdiensteanbietern unter Aufsicht der Bundesnetzagentur. Forensische Sicherungen gewinnen Glaubwürdigkeit durch die Standards des BSI-Leitfadens IT-Forensik — Hash-Verifizierung, WARC-Archivierung, 4-Augen-Prinzip, vollständige Beweismittelkette[^9]. Einfache Screenshots stehen ganz unten: „Bereits ein Smartphone mit Bildbearbeitungsfunktion kann zur Manipulation eingesetzt werden", heißt es in der Literatur[^10].

Seit Januar 2022 verlangt § 130d ZPO von Anwältinnen und Anwälten die ausschließlich elektronische Einreichung über das beA — Papiereinreichungen sind unwirksam. Web-Beweise müssen als elektronische Anlagen übermittelt werden; qualifizierte Zeitstempel nach Artikel 41 eIDAS belegen, _wann_ Inhalte existierten, QES belegen, _wer_ sie gesichert hat.

## Zu dieser Analyse

Diese Analyse betrifft deutsches Recht und EU-Verordnungen mit Stand Februar 2026; das EU-e-Evidence-Paket (erwartet August 2026) kann diese Anforderungen verändern. Sie befindet sich in der Begutachtung, stellt keine Rechtsberatung dar und begründet kein Mandatsverhältnis. Das vollständige Memorandum mit sämtlichen Fundstellen ist auf Anfrage erhältlich: <hi@evidx.de>.

[^1]: § 286 ZPO (freie Beweiswürdigung).

[^2]: Das besondere elektronische Anwaltspostfach, verpflichtend seit Januar 2022 nach § 130d ZPO.

[^3]: LG Hamburg, 14. März 2008 (Az. 308 O 76/07), BeckRS 2008, 5929.

[^4]: OLG Jena, 28. November 2018 (Az. 2 U 524/17), GRUR-RR 2019, 238.

[^5]: BGH, 1. Juli 2021 (Az. 3 StR 518/19), NStZ 2022, 354.

[^6]: BGH, 10. Oktober 2023 (Az. XI ZB 123).

[^7]: BPatG, 18. Februar 2021 (Az. 30 W (pat) 807/18), GRUR-RS 2021, 19296.

[^8]: LG Karlsruhe, 16. Februar 2023 (Az. 13 O 2/23 KfH), GRUR-RS 2023, 2296; OLG Nürnberg, 19. Februar 2024 (Az. 3 U 2291/23), GRUR-RS 2024, 3515.

[^9]: Bundesamt für Sicherheit in der Informationstechnik (BSI), „Leitfaden IT-Forensik", 2011.

[^10]: Möllers, Salemi & Schliwinski, „Digitale Beweise im Straf- und Zivilprozess", IRIS 2022 Proceedings, S. 169–178 (174).
