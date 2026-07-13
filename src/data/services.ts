import type { IconName } from './site';

export interface ServiceStep {
	title: string;
	description: string;
}

export interface ServiceFaq {
	question: string;
	answer: string;
}

export interface Service {
	slug: string;
	name: string;
	shortName: string;
	icon: IconName;
	featured: boolean;
	cardDescription: string;
	metaTitle: string;
	metaDescription: string;
	heroTitle: string;
	heroIntro: string;
	visualLabel: string;
	overviewTitle: string;
	overview: string[];
	highlights: Array<{ icon: IconName; title: string; description: string }>;
	scope: Array<{ title: string; description: string }>;
	steps: ServiceStep[];
	faqs: ServiceFaq[];
	related: string[];
}

export const services: Service[] = [
	{
		slug: 'kitchen-remodeling',
		name: 'Kitchen Remodeling',
		shortName: 'Kitchens',
		icon: 'kitchen',
		featured: true,
		cardDescription: 'Custom kitchens designed around the way you cook, gather, and live every day.',
		metaTitle: 'Kitchen Remodeling | Cali Construction & Remodeling',
		metaDescription:
			'Plan a kitchen remodel with a clear approach to layout, utilities, cabinetry, surfaces, and finishes. Request a free estimate today.',
		heroTitle: 'A Better Kitchen, Built Around Your Life',
		heroIntro:
			'We coordinate layout, utilities, surfaces, and finishes to create a kitchen that feels natural to use and built to last.',
		visualLabel: 'Completed kitchen remodeling project',
		overviewTitle: 'A Kitchen That Works as Well as It Looks',
		overview: [
			'A successful kitchen remodel starts with your routine. We look at how you cook, where you store everyday items, how people move through the room, and which parts of the current layout slow you down.',
			'Once the scope is clear, we coordinate demolition, rough work, surfaces, fixtures, and finishing details in a practical sequence. Each decision supports a kitchen that is easier to use, clean, and enjoy.',
		],
		highlights: [
			{ icon: 'ruler', title: 'Functional Layout', description: 'Work zones and clearances planned for comfortable daily use.' },
			{ icon: 'bolt', title: 'Coordinated Utilities', description: 'Electrical, plumbing, lighting, and appliances aligned before finishes begin.' },
			{ icon: 'home-check', title: 'Connected Finishes', description: 'Cabinets, counters, flooring, tile, and paint selected as one complete room.' },
			{ icon: 'message', title: 'Clear Decisions', description: 'You know what is being built, what comes next, and when choices are needed.' },
		],
		scope: [
			{ title: 'Site Protection and Demolition', description: 'Protect nearby areas, remove approved items, and prepare the room for construction.' },
			{ title: 'Plumbing and Electrical Coordination', description: 'Adjust service locations to support the approved layout, fixtures, lighting, and appliances.' },
			{ title: 'Surfaces and Finish Work', description: 'Coordinate wall preparation, flooring, tile, trim, paint, and related finish details.' },
			{ title: 'Final Review', description: 'Inspect completed work, review key details, and leave the project area ready for the next step.' },
		],
		steps: [
			{ title: 'Understand Your Routine', description: 'We map your priorities, appliances, storage needs, and current pain points.' },
			{ title: 'Approve the Scope', description: 'We confirm layout, selections, responsibilities, and the sequence of work.' },
			{ title: 'Build in Order', description: 'We coordinate each phase and keep you informed as the kitchen takes shape.' },
			{ title: 'Walk Through the Kitchen', description: 'We review function and finishing details with you before completion.' },
		],
		faqs: [
			{ question: 'Can I remodel my kitchen without changing the entire layout?', answer: 'Yes. Keeping plumbing and appliance locations can simplify the project when the existing layout already supports your goals. We can focus the scope on the changes that add the most value.' },
			{ question: 'When should appliances and fixtures be selected?', answer: 'Major appliances, sinks, faucets, and lighting should be selected before related rough work and measurements. Their specifications affect clearances, utilities, and surrounding finishes.' },
			{ question: 'Can materials be selected after construction begins?', answer: 'Some decorative items can wait, but anything that affects dimensions, utilities, lead times, or installation order should be approved during planning.' },
		],
		related: ['flooring', 'painting', 'bathroom-renovation'],
	},
	{
		slug: 'bathroom-renovation',
		name: 'Bathroom Renovation',
		shortName: 'Bathrooms',
		icon: 'bath',
		featured: true,
		cardDescription: 'Comfortable, functional bathrooms finished with careful attention to wet areas.',
		metaTitle: 'Bathroom Renovation | Cali Construction & Remodeling',
		metaDescription:
			'Renovate your bathroom with coordinated plumbing, waterproofing, tile, fixtures, ventilation, and finishes. Request a free estimate.',
		heroTitle: 'A Bathroom Designed for Everyday Comfort',
		heroIntro:
			'We bring together moisture control, plumbing, surfaces, storage, and lighting for a room that performs as beautifully as it looks.',
		visualLabel: 'Finished bathroom renovation',
		overviewTitle: 'The Details Behind a Lasting Bathroom',
		overview: [
			'Bathrooms place water, ventilation, electrical work, and finish materials in a compact space. A reliable renovation depends on coordinating those systems before tile and fixtures conceal the work behind them.',
			'We plan the room around comfort, cleaning, storage, and safe movement. Careful preparation at transitions, corners, penetrations, and wet areas supports a clean finish and dependable daily use.',
		],
		highlights: [
			{ icon: 'droplet', title: 'Wet-Area Planning', description: 'Shower assemblies, edges, and penetrations considered before tile installation.' },
			{ icon: 'ruler', title: 'Efficient Layout', description: 'Fixtures and clearances organized to make the room easier to use.' },
			{ icon: 'sun', title: 'Lighting and Ventilation', description: 'Comfort, task lighting, and moisture management included in the plan.' },
			{ icon: 'home-check', title: 'Careful Finish Work', description: 'Tile lines, trim, fixtures, and sealant reviewed as one complete space.' },
		],
		scope: [
			{ title: 'Removal and Assessment', description: 'Remove approved finishes and inspect accessible conditions before rebuilding.' },
			{ title: 'Rough Plumbing and Electrical', description: 'Coordinate fixture, outlet, switch, lighting, and ventilation locations for the approved plan.' },
			{ title: 'Wet-Area Preparation', description: 'Prepare shower and tub areas for the selected waterproofing and finish systems.' },
			{ title: 'Tile, Fixtures, and Finishes', description: 'Install approved surfaces, fixtures, trim, paint, and final sealant details.' },
		],
		steps: [
			{ title: 'Review the Existing Room', description: 'We discuss concerns, access, storage needs, and the fixtures you want to change.' },
			{ title: 'Coordinate the Details', description: 'We align layout, product specifications, wet areas, and finish transitions.' },
			{ title: 'Rebuild in Sequence', description: 'We complete rough work and preparation before installing visible finishes.' },
			{ title: 'Complete the Walkthrough', description: 'We inspect fixtures, surfaces, sealant, and the details included in the scope.' },
		],
		faqs: [
			{ question: 'Can the bathroom layout stay the same?', answer: 'Yes. Keeping fixture locations can reduce the amount of rough plumbing work when the current arrangement is comfortable and practical.' },
			{ question: 'Why does waterproofing need to be planned before tile?', answer: 'Tile is a finish surface, not the complete water-management system. The assembly beneath it must be selected and installed before the visible finish goes on.' },
			{ question: 'Do I need to choose every fixture before work starts?', answer: 'Key fixtures should be selected early because dimensions and installation requirements can affect framing, plumbing, electrical work, and tile layout.' },
		],
		related: ['flooring', 'painting', 'general-repairs'],
	},
	{
		slug: 'room-additions',
		name: 'Room Additions',
		shortName: 'Additions',
		icon: 'building-plus',
		featured: false,
		cardDescription: 'New living space planned to connect with the flow, systems, and character of your home.',
		metaTitle: 'Room Additions | Cali Construction & Remodeling',
		metaDescription:
			'Explore a room addition with coordinated planning for access, structure, utilities, finishes, and the connection to your existing home.',
		heroTitle: 'More Space That Feels Like It Has Always Belonged',
		heroIntro:
			'We help turn an approved addition plan into new living space that connects naturally with your existing home.',
		visualLabel: 'Home with a completed room addition',
		overviewTitle: 'An Addition Should Connect, Not Just Attach',
		overview: [
			'New square footage changes circulation, utilities, exterior transitions, and the way existing rooms are used. Those connections deserve the same attention as the new room itself.',
			'Room additions also require project documents and approvals that vary by location and scope. We work from the approved plan and coordinate the defined construction phases so responsibilities and next steps remain visible.',
		],
		highlights: [
			{ icon: 'home-plus', title: 'Natural Connection', description: 'Access, floor levels, openings, and finish transitions considered together.' },
			{ icon: 'ruler', title: 'Defined Scope', description: 'Interfaces and construction responsibilities clarified before work begins.' },
			{ icon: 'bolt', title: 'Planned Infrastructure', description: 'Power, lighting, plumbing, and comfort needs coordinated with the new use.' },
			{ icon: 'calendar-check', title: 'Ordered Construction', description: 'Phases sequenced to reduce conflicts between trades and finish work.' },
		],
		scope: [
			{ title: 'Existing-Home Review', description: 'Confirm access points, elevations, visible conditions, and planned connections to the addition.' },
			{ title: 'Plan Coordination', description: 'Review the approved scope, relevant specifications, selections, and trade interfaces.' },
			{ title: 'Phased Construction', description: 'Organize the work in the sequence required by the project documents and site conditions.' },
			{ title: 'Final Integration', description: 'Complete included transitions and review the connection between new and existing areas.' },
		],
		steps: [
			{ title: 'Define the New Space', description: 'We confirm how the addition should support your home and daily routine.' },
			{ title: 'Review the Approved Plan', description: 'We align the construction scope, selections, interfaces, and project requirements.' },
			{ title: 'Build by Phase', description: 'We coordinate the approved work in a clear, practical order.' },
			{ title: 'Connect the Finishes', description: 'We review transitions and complete the included final details.' },
		],
		faqs: [
			{ question: 'Does a room addition require plans and permits?', answer: 'Requirements depend on the property, location, and scope. The necessary design documents, approvals, and professional responsibilities should be confirmed before construction.' },
			{ question: 'Can the addition match my existing home?', answer: 'That is the goal. Available materials, existing conditions, and approved details determine how closely exterior and interior finishes can be matched.' },
			{ question: 'Can I stay in my home during construction?', answer: 'It depends on access, utility interruptions, safety separation, and where the new space connects. Those constraints should be reviewed before the schedule is finalized.' },
		],
		related: ['painting', 'flooring', 'decks-outdoor-spaces'],
	},
	{
		slug: 'flooring',
		name: 'Flooring',
		shortName: 'Flooring',
		icon: 'floor',
		featured: true,
		cardDescription: 'Hardwood, LVP, tile, and other flooring installed with careful preparation and clean transitions.',
		metaTitle: 'Flooring Installation | Cali Construction & Remodeling',
		metaDescription:
			'Upgrade flooring in your home with careful substrate preparation, layout, installation, transitions, and finish details. Request an estimate.',
		heroTitle: 'Flooring That Brings the Whole Room Together',
		heroIntro:
			'We give the subfloor, layout, cuts, and transitions the same attention as the flooring you selected.',
		visualLabel: 'Finished flooring installation in a home',
		overviewTitle: 'A Clean Finish Starts Below the Surface',
		overview: [
			'Flooring performs best over a surface that is sound, clean, and compatible with the selected product. Before installation, accessible conditions and elevation changes need to be understood.',
			'A planned layout helps balance boards or tile, control visible cuts, and resolve transitions between rooms. This preparation creates a more intentional result than starting installation at the first open wall.',
		],
		highlights: [
			{ icon: 'ruler', title: 'Substrate Review', description: 'Accessible surfaces and level changes checked before installation.' },
			{ icon: 'floor', title: 'Planned Layout', description: 'Direction, starting points, and visible cuts considered for the room.' },
			{ icon: 'stack', title: 'Resolved Transitions', description: 'Doorways and changes between materials addressed before finish work.' },
			{ icon: 'home-check', title: 'Detailed Review', description: 'Edges, joints, trim, and completed surfaces checked before handoff.' },
		],
		scope: [
			{ title: 'Removal and Preparation', description: 'Remove included materials and complete the agreed preparation for the installation surface.' },
			{ title: 'Layout Planning', description: 'Establish direction, reference lines, cuts, and important transitions.' },
			{ title: 'Flooring Installation', description: 'Install the selected flooring according to its system and the approved room layout.' },
			{ title: 'Trim and Transitions', description: 'Complete included base details, thresholds, and transitions between adjacent surfaces.' },
		],
		steps: [
			{ title: 'Assess the Surface', description: 'We review accessible conditions, elevations, and the existing floor.' },
			{ title: 'Plan the Layout', description: 'We establish direction, starting points, and key transitions.' },
			{ title: 'Install with Control', description: 'We follow the product requirements and approved room layout.' },
			{ title: 'Review the Details', description: 'We check transitions, edges, trim, and the completed surface.' },
		],
		faqs: [
			{ question: 'Can new flooring be installed over an existing floor?', answer: 'Sometimes. The decision depends on stability, flatness, moisture conditions, final elevation, door clearances, and the requirements of the new flooring system.' },
			{ question: 'Why does the layout need to be planned first?', answer: 'Planning helps avoid narrow cuts, awkward transitions, and a pattern that drifts out of alignment in the most visible parts of the room.' },
			{ question: 'How soon can the new floor be used?', answer: 'That depends on the material, adhesive, finish system, and site conditions. Product instructions and project-specific guidance should be followed.' },
		],
		related: ['kitchen-remodeling', 'bathroom-renovation', 'painting'],
	},
	{
		slug: 'painting',
		name: 'Painting',
		shortName: 'Painting',
		icon: 'paint',
		featured: true,
		cardDescription: 'Interior and exterior painting with careful protection, surface preparation, and clean finish lines.',
		metaTitle: 'Residential Painting | Cali Construction & Remodeling',
		metaDescription:
			'Refresh your home with interior or exterior painting that includes protection, surface preparation, clean application, and final review.',
		heroTitle: 'A Fresh Finish Starts with Proper Preparation',
		heroIntro:
			'We protect the surrounding area, address the agreed surface preparation, and apply a clean interior or exterior finish.',
		visualLabel: 'Freshly painted interior in a home',
		overviewTitle: 'The Final Color Reveals the Work Beneath It',
		overview: [
			'Peeling, staining, and surface damage should be understood before a new coat is applied. Painting over a visible symptom without addressing the source can allow the problem to return.',
			'Our process centers on protection, agreed repairs, compatible preparation, organized application, and a final review. The goal is even coverage, clean lines, and a space you can put back to use with confidence.',
		],
		highlights: [
			{ icon: 'settings', title: 'Surface Preparation', description: 'Cleaning, patching, sanding, and priming matched to visible conditions.' },
			{ icon: 'shield-check', title: 'Protected Surroundings', description: 'Floors, furniture, fixtures, and nearby finishes covered during the work.' },
			{ icon: 'brush', title: 'Consistent Application', description: 'Coats and cut lines completed according to the selected paint system.' },
			{ icon: 'sun', title: 'Interior and Exterior', description: 'Products and preparation chosen for the exposure and use of each surface.' },
		],
		scope: [
			{ title: 'Surface Review', description: 'Identify visible peeling, stains, cracks, adhesion concerns, and agreed repair areas.' },
			{ title: 'Protection and Setup', description: 'Cover and isolate nearby areas that are not included in the painting scope.' },
			{ title: 'Preparation', description: 'Complete included cleaning, patching, sanding, caulking, and primer work.' },
			{ title: 'Paint and Final Review', description: 'Apply the selected coating and review coverage, cut lines, touchups, and cleanup.' },
		],
		steps: [
			{ title: 'Review the Surfaces', description: 'We identify visible conditions and confirm the preparation included in the scope.' },
			{ title: 'Protect the Space', description: 'We organize and cover the work area before preparation begins.' },
			{ title: 'Prepare and Paint', description: 'We complete the approved steps and apply the selected coating system.' },
			{ title: 'Inspect the Finish', description: 'We review coverage, details, touchups, and the condition of the work area.' },
		],
		faqs: [
			{ question: 'Will painting fix a water leak or moisture problem?', answer: 'No. The source of active moisture should be identified and corrected before affected surfaces are prepared and painted.' },
			{ question: 'Do all furnishings need to be removed?', answer: 'Not always. The setup plan determines what should leave the room and what can be moved, grouped, and fully protected.' },
			{ question: 'Do new walls and previously painted walls need the same preparation?', answer: 'No. Surface material, condition, sheen, repairs, and compatibility determine the cleaning, primer, and preparation required.' },
		],
		related: ['general-repairs', 'decks-outdoor-spaces', 'flooring'],
	},
	{
		slug: 'decks-outdoor-spaces',
		name: 'Decks & Outdoor Spaces',
		shortName: 'Outdoor Spaces',
		icon: 'fence',
		featured: true,
		cardDescription: 'Decks and outdoor living areas planned for local weather, everyday use, and ongoing care.',
		metaTitle: 'Decks & Outdoor Spaces | Cali Construction & Remodeling',
		metaDescription:
			'Create a deck or outdoor living space with thoughtful planning for access, drainage, materials, exposure, and finish details.',
		heroTitle: 'Outdoor Spaces Made for California Living',
		heroIntro:
			'We plan access, structure, drainage, materials, and finish details for outdoor areas built around the way you relax and gather.',
		visualLabel: 'Completed deck and outdoor living area',
		overviewTitle: 'Outdoor Projects Need an Outdoor Plan',
		overview: [
			'Sun, rain, changing temperatures, soil contact, and daily traffic place different demands on exterior work. The plan should account for water movement, maintenance access, and how selected materials behave outside.',
			'Before construction, we review the connection to doors, walkways, yards, and existing elevations. The finished space should feel comfortable to use and realistic to maintain over time.',
		],
		highlights: [
			{ icon: 'sun', title: 'Exposure Considered', description: 'Material choices and details reviewed for the conditions around the space.' },
			{ icon: 'droplet', title: 'Water Management', description: 'Drainage paths and elevations considered before finish installation.' },
			{ icon: 'ruler', title: 'Aligned Construction', description: 'Base conditions, layout, and transitions checked as the work progresses.' },
			{ icon: 'tree', title: 'Connected to the Yard', description: 'Circulation, landscaping edges, and gathering areas planned together.' },
		],
		scope: [
			{ title: 'Site Review', description: 'Review access, exposure, visible drainage, elevations, and nearby project interfaces.' },
			{ title: 'Base and Support Work', description: 'Complete the approved preparation and support work for the selected outdoor system.' },
			{ title: 'Installation and Finishes', description: 'Build the included elements according to the approved material layout and details.' },
			{ title: 'Care Guidance', description: 'Review relevant cleaning, inspection, and maintenance considerations after completion.' },
		],
		steps: [
			{ title: 'Understand the Outdoor Space', description: 'We discuss use, access, exposure, drainage, and how the area connects to your home.' },
			{ title: 'Approve the Solution', description: 'We align the scope, materials, layout, details, and maintenance expectations.' },
			{ title: 'Build the Space', description: 'We complete the approved work in an organized construction sequence.' },
			{ title: 'Review and Maintain', description: 'We walk through the result and discuss the care relevant to selected materials.' },
		],
		faqs: [
			{ question: 'How should I choose materials for an outdoor space?', answer: 'Consider exposure, foot traffic, desired maintenance, available support conditions, appearance, and the product requirements for your specific site.' },
			{ question: 'Is drainage part of the planning process?', answer: 'Yes. Visible water paths and elevations should be reviewed before construction details and finish materials are finalized.' },
			{ question: 'Do decks require maintenance?', answer: 'Every exterior material needs some care. The type and frequency depend on the selected system, exposure, finish, and manufacturer guidance.' },
		],
		related: ['painting', 'general-repairs', 'room-additions'],
	},
	{
		slug: 'general-repairs',
		name: 'General Repairs',
		shortName: 'Repairs',
		icon: 'tool',
		featured: true,
		cardDescription: 'Thoughtful home repairs with a clear diagnosis, defined scope, and careful finish work.',
		metaTitle: 'General Home Repairs | Cali Construction & Remodeling',
		metaDescription:
			'Address wear, damage, and small home projects with a clear repair scope, organized work, and honest guidance on next steps.',
		heroTitle: 'Home Repairs Handled with Care',
		heroIntro:
			'We look beyond the visible symptom, define the repair, and complete the agreed work without unnecessary guesswork.',
		visualLabel: 'Completed residential repair in a home',
		overviewTitle: 'A Reliable Repair Starts with the Right Question',
		overview: [
			'A visible crack, loose component, or damaged finish may not reveal the full cause. Before covering or replacing it, the surrounding conditions should be reviewed and the limits of the repair should be explained.',
			'When several small items can be grouped, we organize them in a practical sequence. If the condition requires a different specialist, design professional, or investigation outside our scope, we make that clear before work proceeds.',
		],
		highlights: [
			{ icon: 'bulb', title: 'Cause Considered', description: 'The repair starts with the condition behind the visible symptom.' },
			{ icon: 'clipboard-check', title: 'Defined Scope', description: 'Included work and known limits are clarified before the repair begins.' },
			{ icon: 'hammer', title: 'Organized Work', description: 'Materials, access, protection, and steps planned for the approved items.' },
			{ icon: 'message', title: 'Straight Answers', description: 'You are told when another specialist or a broader evaluation is appropriate.' },
		],
		scope: [
			{ title: 'Problem Review', description: 'Discuss the history, visible signs, access, and nearby conditions related to the repair.' },
			{ title: 'Priority and Scope', description: 'Separate urgent, preventive, functional, and cosmetic items within the requested work.' },
			{ title: 'Repair Work', description: 'Complete the approved items while protecting nearby areas included in the setup plan.' },
			{ title: 'Final Check', description: 'Review the repaired area and discuss relevant follow-up or maintenance considerations.' },
		],
		steps: [
			{ title: 'Show Us the Problem', description: 'You share what you see, when it started, and any related history.' },
			{ title: 'Review the Cause', description: 'We assess what can be reasonably evaluated within the requested service.' },
			{ title: 'Confirm the Repair', description: 'We define the work, materials, access needs, and known limits.' },
			{ title: 'Complete and Review', description: 'We perform the approved repair and inspect the treated area with you.' },
		],
		faqs: [
			{ question: 'Can I combine several small repairs in one visit?', answer: 'Often, yes. Share the full list in advance so access, materials, priorities, and expected time can be reviewed together.' },
			{ question: 'Do you handle every type of home repair?', answer: 'No single contractor covers every condition. The initial review helps confirm whether the requested work fits our scope or needs another specialty.' },
			{ question: 'Can you provide an estimate from photos alone?', answer: 'Photos are useful for an initial conversation, but some repairs require an on-site review to understand the cause, access, extent, and surrounding conditions.' },
		],
		related: ['painting', 'bathroom-renovation', 'flooring'],
	},
];

export const featuredServices = services.filter((service) => service.featured);

export function getService(slug: string) {
	return services.find((service) => service.slug === slug);
}

export function getRelatedServices(service: Service) {
	return service.related
		.map((slug) => getService(slug))
		.filter((item): item is Service => Boolean(item));
}
