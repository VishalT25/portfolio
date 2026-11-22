export interface Role {
	company: string;
	role: string;
	location: string;
	logo: string;
	website: string;
	period: string;
	current?: boolean;
	bullets: string[];
	tags: string[];
}

export const experience: Role[] = [
	{
		company: 'Saku’s Kitchen',
		logo: '/images/companies/sakus-kitchen.png',
		website: 'https://sakuskitchen.ca',
		role: 'Co-founder & Technical Lead',
		location: 'Toronto, ON',
		period: 'May 2026 – Present',
		current: true,
		bullets: [
			'Architected a full-stack booking system (Google Sheets, Apps Script API, React/Tailwind) to replace a manual booking process. It now runs end-to-end operations and processed 40+ bookings and $10K+ in season one.',
			'Automated invoice generation and calendar scheduling, replacing a paper-based process and eliminating double-booking errors.',
			'Built a KPI dashboard tracking revenue, order volume and margins, used to justify a $10K+ equipment purchase that raised bookings by 37%.'
		],
		tags: ['React', 'Tailwind', 'Apps Script', 'Google Sheets']
	},
	{
		company: 'LUCA Theory',
		logo: '/images/companies/luca-theory.png',
		website: 'https://lucatheory.com',
		role: 'Software Engineering Intern',
		location: 'Toronto, ON',
		period: 'May 2026 – Aug. 2026',
		bullets: [
			'Led backend development of a multi-model LLM routing layer (Gemini, Claude, GPT, DeepSeek, Morpheus) on BigQuery and Airflow to power the World Cup 2026 product, working with the intern cohort and senior developers.',
			'Engineered an odds-ingestion system with dynamic line selection for BTTS and corners markets, plus a player name-matching layer across several APIs and data providers.',
			'Led an architecture and open-source strategy review, delivering a technical direction memo, decision tree and matrix, and proof-of-concept scope that informed the founder’s decisions on the company’s future.'
		],
		tags: ['BigQuery', 'Airflow', 'Python', 'LLMs']
	},
	{
		company: 'Upper Beaches Bourbon House',
		logo: '/images/companies/upper-beaches-bourbon-house.png',
		website: 'https://upperbeachesbourbonhouse.com',
		role: 'Marketing Coordinator & Server',
		location: 'Toronto, ON',
		period: 'Dec. 2022 – Aug. 2024 · May – Aug. 2025',
		bullets: [
			'Developed and ran campaigns with the owner for the 2024/2025 Summerlicious promotion, driving an 81% sales increase ($16,057 to $29,085) over the campaign window.',
			'Built the restaurant’s website and managed social and delivery platforms, doubling the social following in 12 months and generating $172K+ in additional online revenue.',
			'Introduced a guest-recognition routine as a server, learning regulars’ names and orders, raising Google reviews from 4.5 to 4.7 stars across 500+ reviews.'
		],
		tags: ['Marketing', 'Web', 'Social', 'Hospitality']
	}
];

export const leadership: { title: string; body: string }[] = [
	{
		title: 'HackHarvard 2025',
		body: 'Built DuckSpeak, a real-time ASL translator, with a teammate in 36 hours for the InfoSys track at Harvard University.'
	},
	{
		title: 'Community',
		body: 'Coordinated heritage events serving 200+ attendees for a local Tamil organization. Habitat for Humanity volunteer (Oshawa builds and retail ReStore).'
	},
	{
		title: 'Clubs',
		body: 'Member of the Computer Science Undergraduate Society and the Ivey FinTech Club. Concert band musician for 8 years in high school.'
	}
];
