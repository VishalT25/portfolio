export interface Project {
	slug: string;
	title: string;
	timeline: string;
	type: string;
	stack: string[];
	summary: string;
	description: string[];
	/** What I learned: 1-2 short first-person takeaways. */
	insights: string[];
	github?: string;
	live?: string;
	/** Thumbnail shown on the grid and detail page hero. Falls back to a generated gradient. */
	image?: string;
	/** Scale applied to the thumbnail image, e.g. 1.1 for 10% zoom. */
	zoom?: number;
	/** Extra screenshots for the detail page. */
	gallery?: string[];
	/** Small logo/icon, used when there is no screenshot. */
	logo?: string;
}

export const projects: Project[] = [
	{
		slug: 'stuco',
		title: 'StuCo',
		timeline: 'Apr. 2025 – Present',
		type: 'Consumer app',
		stack: ['Swift', 'iOS', 'Supabase', 'AI'],
		image: '/images/projects/stuco.jpg',
		summary:
			'An iOS app that turns syllabi and other messy academic documents into calendar events, so students never enter a deadline by hand.',
		description: [
			'StuCo replaces scattered calendars, notes and spreadsheets with one app for classes, grades and assignments. The core feature uses AI to read syllabi and other unstructured documents and convert them into structured calendar events.',
			'Tested with 10+ beta users, with 95%+ parsing accuracy across 100+ documents.',
			'Built offline-first on Supabase so it stays reliable on flaky campus connectivity, with subscription feature gating (planned at $6.99/month) and secure authentication.'
		],
		insights: [
			"Parsing accuracy came from testing on real syllabi, not from tuning prompts. The 100+ documents showed me formats I would never have invented myself.",
			"Offline-first means deciding up front which copy of the data wins when a sync conflict happens, before writing any sync code."
		],
		github: 'https://github.com/VishalT25/StuCo',
		live: 'https://www.stuco.app',
		logo: '/images/stuco-logo.svg'
	},
	{
		slug: 'stbx',
		title: 'STBX',
		timeline: 'Dec. 2026',
		type: 'Open source · Desktop app',
		stack: ['Tauri v2', 'TypeScript', 'Hls.js', 'WebKit', 'WebView2'],
		image: '/images/projects/stbx.jpg',
		summary:
			'A free, native Stalker and Ministra IPTV player for macOS, Windows and Linux, with 4K playback, search, EPG and AirPlay.',
		description: [
			'STBX is an IPTV player without the clutter. It emulates a virtual Infomir MAG250/254 set-top box (MAC authentication, token negotiation, instant stream resolution) so it works with Stalker and Ministra portals, with no ads, paywalls or accounts.',
			'Built on Tauri v2 using each platform’s own web engine instead of bundling Electron: WebKit on macOS with AirPlay, WebView2 with Hls.js on Windows, and WebKitGTK with GStreamer on Linux. Hardware-accelerated HEVC/H.264 playback handles up to 4K.',
			'Press / anywhere to search live channels, movies and multi-season series. Also includes an interactive program guide, subtitles, Ambilight backlighting and keyboard-first control. Packaged as a DMG, MSI/EXE, AppImage and DEB through GitHub Releases under the MIT license.'
		],
		insights: [
			"Using each OS's native web engine kept the app small, but it meant playback had to be handled differently on every platform, from AirPlay on macOS to Hls.js on Windows and GStreamer on Linux.",
			"A player gets used from the couch, so keyboard-first control and instant search mattered more than extra features."
		],
		github: 'https://github.com/VishalT25/STBX',
		live: 'https://stbx.vercel.app'
	},
	{
		slug: 'propscope',
		title: 'Propscope',
		timeline: 'Nov. 2026',
		type: 'Open source · Web app',
		stack: ['Ruby on Rails', 'Hotwire', 'PostgreSQL', 'Docker', 'Python'],
		summary:
			'An open-source research tool for NBA player props: hit rates, best prices across books, EV and slips. Runs on your own machine.',
		description: [
			'Every night there are hundreds of player props on the board. Propscope answers one question: which of these have real history on their side, at the best price available?',
			'The props explorer shows the best price across your chosen books, implied probability, opponent matchup and heat-tinted hit rates over several windows (L5, L10, L20, vs. opponent, this and last season), with live filters, saved views and shareable URLs.',
			'Prop detail pages overlay each game against the line, plus defence vs. position and line movement. Self-hosted with your own API keys, so nothing about how you use it leaves your computer. It is a research tool: it never takes bets or touches a sportsbook account.'
		],
		insights: [
			"One hit-rate number hides too much. Showing several windows side by side (last 5, last 10, last 20, this season) lets the reader see a streak versus a long-run edge.",
			"Self-hosting changes the design: setup has to work from one Docker command, or nobody will run it."
		],
		github: 'https://github.com/VishalT25/propscope',
		image: '/images/projects/propscope.jpg',
		gallery: ['/images/projects/propscope-ev.jpg', '/images/projects/propscope-detail.jpg']
	},
	{
		slug: 'knock',
		title: 'Knock',
		timeline: 'Nov. 2026',
		type: 'Open source · PWA',
		stack: ['Next.js', 'TypeScript', 'Telnyx', 'Vercel', 'Postgres'],
		summary:
			'A free, self-hosted apartment buzzer app. When a visitor buzzes, every roommate’s phone rings and the first tap unlocks the door.',
		description: [
			'When a visitor enters your unit code, the building intercom dials a Telnyx number. Knock answers, holds the line and notifies everyone in the household. The first person to tap Open Door wins: Knock sends the unlock tone and hangs up, and everyone else sees who opened it.',
			'Built as an installable PWA with web push, a setup wizard, a local mock mode with an embedded Postgres so you can try it without a Telnyx account, and tests for call routing, claim-once and webhook signatures.',
			'Open source under the MIT license, with clear safety guidance since it can unlock a real building entrance.'
		],
		insights: [
			"When software can unlock a real door, safety is a feature. Claim-once routing, time-limited auto-open and clear warnings took as much thought as the call handling.",
			"A mock mode with a fake Telnyx and embedded Postgres made the whole flow testable without a real intercom."
		],
		github: 'https://github.com/VishalT25/knock',
		live: 'https://knockbuzzer.app',
		image: '/images/projects/knock.jpg'
	},
	{
		slug: 'parlaybud',
		title: 'ParlayBud',
		timeline: 'Dec. 2025 – Mar. 2026',
		type: 'Machine learning · Course project',
		stack: ['Python', 'XGBoost', 'SvelteKit', 'SQLite', 'Vercel'],
		image: '/images/projects/parlaybud.jpg',
		summary:
			'An end-to-end NBA prop prediction pipeline that blends XGBoost with projections and market odds, shown in a SvelteKit dashboard.',
		description: [
			'Built for my Machine Learning course at Western, following the CRISP-DM framework. One XGBoost classifier per stat (points, rebounds, assists) is trained on 34K+ game logs with 132 engineered features: rolling averages, volatility, trend, opponent defence, pace and usage interactions, rest and home/away.',
			'Validated out-of-time on the 2025-26 season, with no random splits: picks at ≥65% model confidence hit 70%+ across points, rebounds and assists, and calibration held up at higher confidence levels.',
			'The engine blends four probability sources, applies safety filters calibrated from tracked results, and outputs locks and parlays to a dashboard on Vercel.'
		],
		insights: [
			"Validating out-of-time on the 2025-26 season, with no random split, is what made the 70%+ hit rate believable. A random split would have flattered the model.",
			"Steals and blocks were too random to predict, so I dropped them. Leaving out a model you can't trust is part of the result."
		],
		github: 'https://github.com/VishalT25/ParlayBudV4',
		live: 'https://pbud.vercel.app'
	},
	{
		slug: 'tales-of-artemis',
		title: 'Tales of Artemis',
		timeline: 'Mar. 2026 \u2013 Apr. 2026',
		type: 'Team project \u00B7 CS2212 Software Engineering',
		stack: ['Java', 'Swing', 'Maven', 'JUnit', 'Gson', 'GitLab'],
		image: '/images/projects/tales-of-artemis.jpg',
		summary:
			'A typing game built by a team of six for Western\u2019s software engineering course, where the process mattered as much as the game.',
		description: [
			'Tales of Artemis is a typing-based educational game: enemies carry words, and you defeat them by typing the word correctly. Difficulty rises across three levels with faster enemies and longer words. It has player accounts, a leaderboard, parental controls, powerups, and data saved to JSON.',
			'The course was about building software as a team, so we worked the way a real team does. Requirements were broken into numbered GitLab issues, each built on its own feature branch and merged into main through a merge request. About 5,000 lines of Java are covered by unit tests for the core classes, built and documented with Maven and Javadoc.',
			'My part was the gameplay core: the easy, medium and hard level configurations, the keyboard listener, enemy movement and spawning, the powerups, and the HUD with scoring and words-per-minute.'
		],
		insights: [
			"Splitting work by issue and branch let six people build in parallel, but it only worked because we agreed on the shared model classes first. When I moved Level.java into its own package, the merge conflicts were a reminder to announce structural changes before making them.",
			"Writing the unit tests alongside the features, not after, caught bugs while the code was still fresh, and the README and Javadoc meant a teammate could run the project without asking me."
		]
	},
	{
		slug: 'duckspeak',
		title: 'DuckSpeak',
		timeline: 'Oct. 2025',
		type: 'Hackathon · HackHarvard 2025',
		stack: ['Python', 'React', 'Computer Vision', 'ML'],
		image: '/images/projects/duckspeak.jpg',
		summary:
			'A real-time accessibility prototype that translates live ASL gestures into caption text, built in 36 hours at HackHarvard.',
		description: [
			'Built with a teammate in 36 hours at HackHarvard 2025 for the InfoSys track, translating live ASL gestures to captions to improve communication for Deaf and hard-of-hearing users.',
			'Evaluated the recognition pipeline on 2,000+ samples, reaching >90% gesture stability with inference latency under 30ms.',
			'Turned technical constraints (latency, stability) into product decisions to improve readability and reduce caption flicker during continuous signing.'
		],
		insights: [
			"Latency and flicker are product problems, not just model problems. Smoothing the output so captions stayed readable mattered more than squeezing out another point of accuracy.",
			"In a 36-hour hackathon, agreeing on the interface between the vision pipeline and the front end early saved the most time."
		],
		github: 'https://github.com/CSUWO/DuckSpeak',
		live: 'https://duckspeak.netlify.app',
		logo: '/images/duckspeak-logo.svg'
	},
	{
		slug: 'quickocr',
		title: 'QuickOCR',
		timeline: 'Jun. 2026',
		type: 'Open source · macOS app',
		stack: ['Swift', 'Apple Vision', 'macOS'],
		summary:
			'A menu bar app: press a shortcut, drag a region, and the text is on your clipboard. Everything runs on-device.',
		description: [
			'Press ⌘⇧1, drag over any part of your screen and the recognized text is copied to your clipboard, with a toast to confirm. OCR runs entirely on-device using Apple’s Vision framework, and screenshots are deleted immediately after recognition.',
			'Includes a searchable capture history, a customizable global shortcut, launch at login, and update notices. Version 1.1 fixed the shortcut and a recognition hang on macOS 27, and no longer needs Accessibility permission.',
			'Distributed as a DMG through GitHub Releases under the MIT license.'
		],
		insights: [
			"Depending on system APIs means retesting on every OS release. Vision's accurate mode hung on macOS 27, so v1.1 switched to fast recognition.",
			"Using a system hotkey instead of a global key monitor removed the Accessibility permission and made the app survive updates."
		],
		github: 'https://github.com/VishalT25/QuickOCR',
		live: 'https://github.com/VishalT25/QuickOCR/releases/latest',
		image: '/images/projects/quickocr.png',
		zoom: 1.1
	},
	{
		slug: 'housing-burden',
		title: 'Housing Burden Analysis',
		timeline: 'Mar. 2026',
		type: 'Data science · Course project',
		stack: ['Python', 'Jupyter', 'Pandas'],
		summary:
			'A DS3000B group analysis of housing burden, built as a reproducible notebook pipeline.',
		description: [
			'Group project for Western’s DS3000B. The repo holds the analysis notebooks, reusable Python modules and the report materials, with the confidential dataset kept strictly local and out of version control.',
			'Notebooks are designed to run in order, with generated figures, tables and model outputs written to a separate outputs folder.'
		],
		insights: [
			"With a confidential dataset, the repo structure is part of the work: data stays local and out of git, and notebooks run in order so every teammate gets the same results.",
			"Reusable Python modules kept the notebooks short and the analysis consistent across the group."
		],
		image: '/images/projects/housing-burden.png',
		github: 'https://github.com/adi-btw/ds3000b-housing-burden-project'
	}
];

export function getProject(slug: string): Project | undefined {
	return projects.find((p) => p.slug === slug);
}
