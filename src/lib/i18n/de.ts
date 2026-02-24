import type { TranslationSchema } from './types';
import { PRODUCT_NAME } from './types';

export const de: TranslationSchema = {
	meta: {
		title: `${PRODUCT_NAME} — Webinhalte kryptografisch gesichert bewahren`,
		description:
			'Webinhalte erfassen, signieren und als manipulationssichere Archive bewahren. Entwickelt für investigative Journalist:innen und Redaktionen.',
	},

	header: {
		howItWorks: 'So funktioniert\u2019s',
		features: 'Funktionen',
		partners: 'Partner',
		talkToUs: 'Kontakt',
	},

	hero: {
		tagline: 'Für investigative Redaktionen',
		headlinePre: 'Ihre Journalist:innen finden die\u00a0',
		evidence: 'Beweise',
		opinion: 'Meinung',
		headlinePost: 'Wir sorgen dafür, dass sie standhalten.',
		description:
			'Erfassen, kryptografisch signieren und sichern Sie Webinhalte — als manipulationssichere Archive, die jeder Prüfung standhalten. Auf Ihrer Infrastruktur, unter Ihrer Kontrolle.',
		ctaPrimary: 'Kontakt aufnehmen',
		ctaSecondary: 'So funktioniert\u2019s',
		screenshotAlt: `${PRODUCT_NAME} Desktop-Anwendung`,
	},

	partners: {
		supportedBy: 'Unterstützt von',
	},

	problem: {
		label: 'Das Problem',
		headline: 'Ein Minister löscht einen Tweet.',
		description:
			'Ein Unternehmen schreibt eine Pressemitteilung stillschweigend um. Ein Produkteintrag ändert sich über Nacht. Die Beweise, die Ihr Team heute Morgen gefunden hat, können am Nachmittag verschwunden sein — und ein Screenshot hält vor Gericht nicht stand.',
		deletedTitle: 'Gelöscht',
		deletedDesc:
			'Seiten verschwinden. Tweets werden gelöscht. Fehlermeldungen ersetzen Beweise.',
		alteredTitle: 'Verändert',
		alteredDesc:
			'Pressemitteilungen umgeschrieben. Produktseiten stillschweigend aktualisiert. Keine Spur.',
		unverifiableTitle: 'Nicht verifizierbar',
		unverifiableDesc:
			'Screenshots können gefälscht werden. Archive.org kann langsam, unvollständig oder gesperrt sein.',
	},

	howItWorks: {
		label: 'So funktioniert\u2019s',
		headline: 'Erfassen. Verifizieren. Teilen.',
		captureTitle: 'Erfassen',
		captureDesc:
			'Sichern Sie Online-Quellen als vollständige Webarchive — direkt aus Ihrem Browser. Funktioniert auch mit Bezahlinhalten und authentifizierten Sitzungen.',
		verifyTitle: 'Verifizieren',
		verifyDesc:
			'Jedes Archiv wird kryptografisch per C2PA signiert — dem gleichen Standard, den große internationale Redaktionen nutzen. Manipulationssicher ab dem Moment der Erfassung.',
		shareTitle: 'Teilen',
		shareDesc:
			'Veröffentlichen Sie authentifizierte, interaktive Kapseln in Ihrer Story. Jeder kann verifizieren — ohne spezielle Software.',
		c2paValid: 'C2PA-Signatur gültig',
		timestampVerified: 'Zeitstempel verifiziert',
		chainIntact: 'Beweiskette intakt',
		contentUnmodified: 'Inhalt unverändert',
		verifiableByAnyone: 'Für jeden verifizierbar',
	},

	features: {
		label: 'Funktionen',
		headline: 'Alles, was Sie zur Beweissicherung brauchen',
		categories: [
			{
				name: 'Erfassen',
				items: [
					{
						title: 'Ein-Klick-Erfassung im Browser',
						description:
							'Erfassen Sie direkt aus Ihrer Browser-Sitzung — auch Bezahlinhalte und authentifizierte Seiten.',
					},
					{
						title: 'Vollständiges WACZ-Archiv',
						description:
							'Seite, Assets, DOM-Snapshot, Screenshot und Video via yt-dlp — alles gesichert.',
					},
					{
						title: 'Manipulationssicher ab Erfassung',
						description:
							'Die Integrität wird im Moment der Erfassung hergestellt, nicht nachträglich.',
					},
				],
			},
			{
				name: 'Signieren',
				items: [
					{
						title: 'C2PA-kryptografische Signatur',
						description:
							'Der gleiche offene Standard, den große internationale Redaktionen und Medienorganisationen nutzen.',
					},
					{
						title: 'Server-bezeugte Zeitstempel',
						description:
							'Zeitstempel an Ihre Domain gebunden — unabhängiger Nachweis, wann Inhalte archiviert wurden.',
					},
					{
						title: 'Verifizierbare Beweiskette',
						description:
							'Von der Erfassung bis zur Veröffentlichung — jeder Schritt ist nachprüfbar und transparent.',
					},
				],
			},
			{
				name: 'Kontrolle',
				items: [
					{
						title: 'Privat als Standard',
						description:
							'Nichts verlässt Ihren Rechner, wenn Sie es nicht wollen. Ihre Archive, Ihre Infrastruktur.',
					},
					{
						title: 'Team-Arbeitsbereich',
						description:
							'Teilen und verwalten Sie Archive innerhalb Ihrer Redaktion mit rollenbasierter Zugriffskontrolle.',
					},
					{
						title: 'Interaktive Wiedergabe',
						description:
							'Teilen Sie eine live, erkundbare Version der archivierten Seite — vollständig verifizierbar.',
					},
				],
			},
		],
	},

	trust: {
		label: 'Vertrauen & Compliance',
		headline: 'Ihre Daten berühren nie unsere Server',
		description:
			'On-Premises-Bereitstellung bedeutet: Ihre Beweise bleiben auf Ihrer Infrastruktur. Immer.',
		cards: [
			{
				title: 'DSGVO-konform',
				description:
					'In Deutschland entwickelt, von Anfang an für europäische Datenschutzstandards konzipiert.',
			},
			{
				title: 'eIDAS-konform',
				description:
					'Kryptografische Signaturen gemäß europäischer Standards für elektronische Identifizierung.',
			},
			{
				title: 'On-Premises',
				description:
					'Betrieb auf Ihrer eigenen Infrastruktur. Keine Cloud-Abhängigkeit, kein Datenzugriff Dritter.',
			},
			{
				title: 'Offene Standards',
				description:
					'Basiert auf WACZ und C2PA — offene Formate, die Vendor-Lock-in verhindern.',
			},
		],
	},

	process: {
		label: 'Wie wir arbeiten',
		headline: 'Vom Scoping bis zum Produktivbetrieb',
		description:
			'Wir arbeiten mit Ihrer Redaktion, um Beweissicherung in bestehende Workflows zu integrieren.',
		steps: [
			{
				number: '01',
				title: 'Scoping',
				description:
					'Verstehen Ihres investigativen Workflows, der technischen Umgebung und Compliance-Anforderungen. Definition von Integrationspunkten und Erfolgskriterien.',
			},
			{
				number: '02',
				title: 'Integration',
				description:
					`Bereitstellung von ${PRODUCT_NAME} auf Ihrer Infrastruktur, Konfiguration der Signierung und Anbindung an bestehende Redaktionssysteme. Schulung für Ihr Team inklusive.`,
			},
			{
				number: '03',
				title: 'Laufende Unterstützung',
				description:
					'Kontinuierliche Updates, Sicherheitspatches und Weiterentwicklung. Dedizierter Support für die wachsenden Anforderungen Ihrer Redaktion.',
			},
		],
	},

	caseStudies: {
		label: 'Fallstudien',
		headline: `Wie Redaktionen ${PRODUCT_NAME} nutzen`,
		readCaseStudy: 'Fallstudie lesen',
		studies: [
			{
				slug: 'investigative-newsroom',
				title: 'Nationale investigative Redaktion',
				subtitle:
					'Wie eine führende Redaktion kritische Beweise für eine Story zur politischen Rechenschaftspflicht gesichert hat',
				tags: ['Investigativ', 'Politische Berichterstattung', 'On-Premises'],
				quote:
					'\u201EWir brauchten Beweise, die standhalten — nicht nur für unsere Redakteur:innen, sondern vor Gericht.\u201C',
			},
			{
				slug: 'regional-broadcaster',
				title: 'Regionaler öffentlich-rechtlicher Sender',
				subtitle:
					'Integration der Beweissicherung in tägliche redaktionelle Workflows über mehrere Ressorts',
				tags: ['Rundfunk', 'Team-Workflows', 'DSGVO-konform'],
				quote:
					`\u201E${PRODUCT_NAME} hat verändert, wie unsere Teams über die Quellenarbeit mit Online-Inhalten denken.\u201C`,
			},
		],
	},

	team: {
		label: 'Team',
		headline: 'Gebaut von Investigativen, für Investigative',
		members: [
			{
				name: 'Basile Simon',
				role: 'Strategy & Outreach Lead, Entwickler',
				bio: 'Basile ist ein Forscher an der Schnittstelle von Technik, Recht und Journalismus. Er leitet das Rechtsprogramm des Starling Lab for Data Integrity an Stanford und USC und arbeitet als Resident bei der Anwaltskanzlei ECCHR in der NGO-übergreifenden Investigativgruppe Investigative Commons. Er gründete 2014 Airwars, eine Watchdog-Organisation für zivile Schäden, und entwickelt seitdem Archivierungs- und Verifikations-Workflows.',
				photo: '/team/basile.png',
			},
			{
				name: 'Niko Para',
				role: 'Technical Lead, Entwickler',
				bio: 'Niko gründete 2014 das Syrian Archive und arbeitete seitdem in Berlin und New York City mit diversen NGOs, Medienorganisationen und Unternehmen sowohl im öffentlichen als auch im privaten Sektor, darunter Security Force Monitor am Human Rights Institute der Columbia University Law School. Er ist 2024 Mitgründer von DOT • STUDIO – eine Entwicklungsagentur für Projekte mit sozialem Impact.',
				photo: '/team/niko.png',
			},
			{
				name: 'Tilman Miraß',
				role: 'Project Lead, Entwickler',
				bio: 'Tilman arbeitet an der Schnittstelle von Technologie, Politik und Journalismus. Als Entwickler für die Deutsche Welle entwickelte er KI-gestützte Tools für investigativen Journalismus und ist 2024 Mitgründer von DOT • STUDIO. Zuvor war er Teil des Peng Collective und schuf taktische Medieninterventionen.',
				photo: '/team/tilman.png',
			},
		],
	},

	closingCta: {
		headline: 'Lassen Sie uns über Ihre Redaktion sprechen.',
		description:
			'Wir helfen investigativen Teams, die Beweise zu sichern, die zählen. Erzählen Sie uns von Ihrem Workflow.',
		cta: 'Kontakt aufnehmen',
	},

	footer: {
		tagline: 'Webinhalte bewahren, kryptografisch signiert.',
		imprint: 'Impressum',
		privacy: 'Datenschutz',
		contact: 'Kontakt',
		allRightsReserved: 'Alle Rechte vorbehalten.',
	},

	imprintPage: {
		title: 'Impressum',
		subtitle: 'Angaben gemäß § 5 TMG',
		responsibleLabel: 'Verantwortlich',
		responsibleContent:
			`${PRODUCT_NAME}\n[Ihr Name / Firmenname]\n[Straße]\n[PLZ, Ort]\nDeutschland`,
		contactLabel: 'Kontakt',
		representedByLabel: 'Vertreten durch',
		representedByContent: '[Ihr Name], Geschäftsführer',
		vatLabel: 'Umsatzsteuer-ID',
		vatContent: 'USt-IdNr.: [DE XXXXXXXXX]',
		contentResponsibleLabel:
			'Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV)',
		contentResponsibleContent: '[Ihr Name]\n[Adresse wie oben]',
		disputeLabel: 'Streitschlichtung',
		disputeContent:
			'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit.',
		disputeNote:
			'Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
	},

	privacyPage: {
		title: 'Datenschutzerklärung',
		subtitle: 'Privacy Policy',
		overviewTitle: '1. Überblick',
		overviewContent:
			'Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Diese Datenschutzerklärung informiert Sie darüber, wie wir mit Ihren Daten umgehen, wenn Sie unsere Website besuchen. Personenbezogene Daten werden auf dieser Website nur im technisch notwendigen Umfang erhoben. Die erhobenen Daten werden unter keinen Umständen verkauft oder anderweitig an Dritte weitergegeben.',
		responsibleTitle: '2. Verantwortliche Stelle',
		responsibleIntro:
			'Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:',
		responsibleContent:
			`${PRODUCT_NAME}\n[Ihr Name / Firmenname]\n[Straße]\n[PLZ, Ort]\nDeutschland`,
		dataCollectionTitle: '3. Datenerfassung auf dieser Website',
		serverLogsTitle: 'Server-Logdateien',
		serverLogsIntro:
			'Der Websiteanbieter erhebt und speichert automatisch Informationen in Server-Logdateien, die Ihr Browser automatisch übermittelt:',
		serverLogsList: [
			'Browsertyp und -version',
			'Betriebssystem',
			'Referrer-URL',
			'Hostname des zugreifenden Rechners',
			'Zeitpunkt der Serveranfrage',
			'IP-Adresse',
		],
		serverLogsNote:
			'Diese Daten sind keinen bestimmten Personen zuordenbar. Eine Zusammenführung mit anderen Datenquellen erfolgt nicht. Grundlage der Datenverarbeitung ist Art. 6 Abs. 1 lit. f DSGVO, der die Verarbeitung zur Erfüllung eines Vertrags oder vorvertraglicher Maßnahmen gestattet.',
		cookiesTitle: 'Cookies',
		cookiesContent:
			'Diese Website verwendet keine Cookies zu Tracking- oder Analysezwecken. Es werden keine Drittanbieter-Cookies gesetzt.',
		emailContactTitle: 'Kontakt per E-Mail',
		emailContactContent:
			'Wenn Sie uns per E-Mail kontaktieren, werden Ihre Anfrage einschließlich aller daraus resultierenden personenbezogenen Daten (Name, E-Mail, Inhalt) zum Zwecke der Bearbeitung Ihres Anliegens gespeichert und verarbeitet. Wir geben diese Daten nicht ohne Ihre Einwilligung weiter. Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt, oder auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO bei berechtigtem Interesse.',
		hostingTitle: '4. Hosting',
		hostingContent:
			'Diese Website wird von Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA gehostet. Die auf dieser Website erhobenen personenbezogenen Daten werden auf Servern von Vercel gespeichert. Dies können IP-Adressen, Kontaktanfragen, Meta- und Kommunikationsdaten, Vertragsdaten, Kontaktdaten, Namen, Websitezugriffe und sonstige über eine Website generierte Daten umfassen. Vercel kann Daten in den USA verarbeiten. Die Datenübermittlung in die USA wird durch die Teilnahme von Vercel am EU-US Data Privacy Framework abgedeckt.',
		hostingNote:
			'Das externe Hosting erfolgt zum Zwecke der Vertragserfüllung gegenüber potenziellen und bestehenden Kunden (Art. 6 Abs. 1 lit. b DSGVO) und im Interesse einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots durch einen professionellen Anbieter (Art. 6 Abs. 1 lit. f DSGVO).',
		rightsTitle: '5. Ihre Rechte',
		rightsIntro: 'Sie haben das Recht auf:',
		rightsList: [
			'Auskunft über Ihre gespeicherten personenbezogenen Daten (Art. 15 DSGVO)',
			'Berichtigung unrichtiger Daten (Art. 16 DSGVO)',
			'Löschung Ihrer Daten (Art. 17 DSGVO)',
			'Einschränkung der Datenverarbeitung (Art. 18 DSGVO)',
			'Widerspruch gegen die Datenverarbeitung (Art. 21 DSGVO)',
			'Datenübertragbarkeit (Art. 20 DSGVO)',
		],
		rightsNote:
			'Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt, haben Sie das Recht, sich bei einer Aufsichtsbehörde zu beschweren.',
		thirdPartyTitle: '6. Dienste Dritter',
		googleFontsTitle: 'Google Fonts',
		googleFontsContent:
			'Diese Website nutzt Google Fonts für eine einheitliche Schriftdarstellung. Beim Aufruf einer Seite lädt Ihr Browser die benötigten Schriftarten in den Browser-Cache. Dabei stellt Ihr Browser eine Verbindung zu den Servern von Google her. Google erlangt dadurch Kenntnis darüber, dass unsere Website über Ihre IP-Adresse aufgerufen wurde. Die Nutzung von Google Fonts erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.',
		lastUpdated: 'Zuletzt aktualisiert: Februar 2026',
	},

	caseStudyPage: {
		backToHomepage: 'Zurück zur Startseite',
		theChallenge: 'Die Herausforderung',
		theSolution: 'Die Lösung',
		keyResults: 'Ergebnisse',
		whatsNext: 'Ausblick',
		readyHeadline: 'Bereit, die Beweise Ihrer Redaktion zu sichern?',
		getInTouch: 'Kontakt aufnehmen',
	},

	caseStudyNewsroom: {
		title: 'Nationale investigative Redaktion',
		metaTitle: `Fallstudie: Nationale investigative Redaktion — ${PRODUCT_NAME}`,
		subtitle:
			'Wie eine führende Redaktion kritische Beweise für eine Story zur politischen Rechenschaftspflicht gesichert hat.',
		tags: ['Investigativ', 'Politische Berichterstattung', 'On-Premises'],
		challenge:
			'Eine nationale Redaktion arbeitete an einer langfristigen Recherche zum Social-Media-Verhalten von Amtsträger:innen. Zentrale Beweise — Tweets, öffentliche Stellungnahmen und Grundsatzdokumente — wurden schneller gelöscht oder verändert, als das Team sie dokumentieren konnte. Herkömmliche Screenshots galten als unzureichend, und die manuelle Archivierung fraß wertvolle Recherchezeit.',
		solution:
			`Die Redaktion setzte ${PRODUCT_NAME} auf der eigenen Infrastruktur ein und gab dem Investigativteam ein Ein-Klick-Werkzeug, um Webinhalte direkt aus authentifizierten Sitzungen kryptografisch zu signieren und zu erfassen. Jedes Archiv wurde mit Zeitstempel versehen, per C2PA signiert und On-Premises gespeichert — vollständig unter Kontrolle der Redaktion.`,
		results: [
			{ value: '200+', label: 'Seiten archiviert' },
			{ value: '100%', label: 'On-Premises' },
			{ value: '0', label: 'Daten extern geteilt' },
		],
		quote:
			`\u201EWir brauchten Beweise, die standhalten — nicht nur für unsere Redakteur:innen, sondern vor Gericht. ${PRODUCT_NAME} hat uns genau das gegeben, ohne den Quellenschutz zu gefährden.\u201C`,
		next: 'Die Redaktion erweitert die Bereitstellung auf weitere Investigativ-Ressorts und prüft die Integration in ihr redaktionelles CMS zur direkten Einbettung verifizierter Archive in veröffentlichte Artikel.',
		readyDescription:
			'Sprechen Sie mit uns über Ihre investigativen Workflows.',
	},

	caseStudyBroadcaster: {
		title: 'Regionaler öffentlich-rechtlicher Sender',
		metaTitle:
			`Fallstudie: Regionaler öffentlich-rechtlicher Sender — ${PRODUCT_NAME}`,
		subtitle:
			'Integration der Beweissicherung in tägliche redaktionelle Workflows über mehrere Ressorts.',
		tags: ['Rundfunk', 'Team-Workflows', 'DSGVO-konform'],
		challenge:
			'Ein regionaler öffentlich-rechtlicher Sender mit mehreren Fachredaktionen — Politik, Wirtschaft und Kultur — brauchte eine einheitliche Methode zur Dokumentation von Online-Quellen. Journalist:innen aus verschiedenen Teams nutzten unterschiedliche Methoden: manche machten Screenshots, andere speicherten PDFs, einige verließen sich auf ihr Gedächtnis. Wenn Beiträge rechtlich angefochten wurden, war die Dokumentation oft unzureichend.',
		solution:
			`${PRODUCT_NAME} wurde als gemeinsamer Arbeitsbereich über alle Fachredaktionen hinweg bereitgestellt. Jede:r Journalist:in erfasst und signiert Webinhalte über den eigenen Browser. Archive fließen in einen gemeinsamen, durchsuchbaren Arbeitsbereich, in dem Redakteur:innen verifizierte Inhalte prüfen, annotieren und veröffentlichen können. DSGVO-Konformität wurde durch die ausschließliche Datenhaltung auf der Infrastruktur des Senders sichergestellt.`,
		results: [
			{ value: '4', label: 'Fachredaktionen' },
			{ value: '30+', label: 'Aktive Journalist:innen' },
			{ value: '3 Wochen', label: 'Bis zur vollen Bereitstellung' },
		],
		quote:
			`\u201E${PRODUCT_NAME} hat verändert, wie unsere Teams über die Quellenarbeit mit Online-Inhalten denken. Es ist Teil des täglichen Workflows geworden — so selbstverständlich wie das Öffnen des Browsers.\u201C`,
		next: 'Der Sender testet eine Integration mit seinem Broadcast-Produktionssystem, um verifizierte Webarchive direkt in Sendebeiträgen und Faktencheck-Segmenten referenzieren zu können.',
		readyDescription:
			'Sprechen Sie mit uns über Ihre redaktionellen Workflows.',
	},
};
