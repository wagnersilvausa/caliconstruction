export const siteConfig = {
	name: 'Cali Construction & Remodeling',
	shortName: 'Cali',
	url: import.meta.env.PUBLIC_SITE_URL || 'https://caliconstructionremodeling.com',
	description:
		'Reliable construction and remodeling services for homeowners in the Bay Area, Georgia, Florida, and Greater Boston, with quality craftsmanship and clear communication from start to finish.',
	contact: {
		email: import.meta.env.PUBLIC_CONTACT_EMAIL || 'Sibersiberiano@gmail.com',
		formRecipientEmail: import.meta.env.PUBLIC_FORM_RECIPIENT_EMAIL || 'Sibersiberiano@gmail.com',
		phones: [
			{
				name: 'Tiago Silva',
				number: import.meta.env.PUBLIC_CONTACT_PHONE_TIAGO || '+1 (857) 504-5261',
				href: '18575045261',
			},
			{
				name: 'Alexandre Borges',
				number: import.meta.env.PUBLIC_CONTACT_PHONE_ALEXANDRE || '+1 (470) 233-1574',
				href: '14702331574',
			},
		],
		serviceArea: import.meta.env.PUBLIC_SERVICE_AREA || 'Bay Area, Georgia, Florida, and Greater Boston',
		serviceAreas: ['Bay Area', 'Georgia', 'Florida', 'Greater Boston'],
	},
	social: [
		{ label: 'Instagram', href: 'https://www.instagram.com/calipaint_construction?igsh=NTc4MTIwNjQ2YQ==', icon: 'brand-instagram' },
		{ label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61591872841831&mibextid=wwXIfr', icon: 'brand-facebook' },
		{ label: 'Yelp', href: '', icon: 'star' },
	],
} as const;

export const primaryNavigation = [
	{ label: 'Home', href: '/' },
	{ label: 'Services', href: '/services/' },
	{ label: 'Projects', href: '/projects/' },
	{ label: 'About', href: '/about/' },
	{ label: 'Contact', href: '/contact/' },
] as const;

export type IconName =
	| 'building'
	| 'kitchen'
	| 'bath'
	| 'building-plus'
	| 'floor'
	| 'paint'
	| 'fence'
	| 'tool'
	| 'shield-check'
	| 'users'
	| 'map-pin'
	| 'player-play'
	| 'message'
	| 'clock'
	| 'home-check'
	| 'clipboard-check'
	| 'ruler'
	| 'helmet'
	| 'check'
	| 'menu'
	| 'close'
	| 'chevron-down'
	| 'arrow-right'
	| 'photo'
	| 'mail'
	| 'phone'
	| 'quote'
	| 'star'
	| 'hammer'
	| 'file-pencil'
	| 'bulb'
	| 'droplet'
	| 'bolt'
	| 'sun'
	| 'stack'
	| 'brush'
	| 'tree'
	| 'calendar-check'
	| 'walk'
	| 'send'
	| 'info'
	| 'circle-check'
	| 'settings'
	| 'home-plus'
	| 'brand-instagram'
	| 'brand-facebook';
