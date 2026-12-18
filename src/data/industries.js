import restaurantImg from '../assets/industries/restaurant-table.jpg';
import pureFormImg from '../assets/campaigns/pureform-product.jpg';
import elevateSpacesImg from '../assets/campaigns/elevate-spaces.jpg';
import bloomCareImg from '../assets/campaigns/bloomcare-health.jpg';
import nextStepImg from '../assets/campaigns/nextstep-edu.jpg';
import horizonTrailsImg from '../assets/campaigns/horizon-trails.jpg';
import fitForgeImg from '../assets/campaigns/fitforge-wellness.jpg';
import techWorkspaceImg from '../assets/industries/tech-workspace.jpg';
import localTnStoreImg from '../assets/industries/local-tn-store.jpg';
import urbanCoffeeImg from '../assets/campaigns/urban-coffee.jpg';

export const INDUSTRIES = [
  {
    id: 'restaurants',
    number: '01',
    name: 'Restaurants and Food Businesses',
    headline: 'Turn Everyday Menus Into Craveable Brand Stories.',
    description:
      'Showcase culinary craft, dining ambience and seasonal dining offers through rich food visuals and hyper-local audience communication.',
    services: [
      'Food photography',
      'Menu promotional campaigns',
      'Seasonal creatives',
      'Local audience awareness',
      'Restaurant social media content',
      'Promotional video concepts',
    ],
    image: restaurantImg,
    alt: 'Overhead editorial restaurant culinary campaign visual',
    campaignConcept: 'Saffron & Stone — Weekend Tasting Edit (Demo)',
    cta: 'Plan a Food & Hospitality Concept',
  },
  {
    id: 'retail-ecommerce',
    number: '02',
    name: 'Retail and E-Commerce',
    headline: 'Make Every Product Launch Feel Like an Editorial Drop.',
    description:
      'Present physical products with disciplined studio aesthetics, clear feature communication and cohesive digital storefront journeys.',
    services: [
      'Product campaigns',
      'Collection launches',
      'E-commerce advertisements',
      'Promotional social content',
      'Product storytelling',
      'Digital storefront creative concepts',
    ],
    image: pureFormImg,
    alt: 'Minimalist retail product campaign photography',
    campaignConcept: 'PureForm — Collection Launch Concept (Demo)',
    cta: 'Explore Retail & E-Commerce Strategy',
  },
  {
    id: 'real-estate',
    number: '03',
    name: 'Real Estate',
    headline: 'Present Architectural Developments With Clarity and Trust.',
    description:
      'Communicate spatial quality, neighbourhood context and project highlights through structured landing pages and property showcase visuals.',
    services: [
      'Property showcase campaigns',
      'Project presentation creatives',
      'Lead generation concepts',
      'Architectural content',
      'Landing page strategies',
    ],
    image: elevateSpacesImg,
    alt: 'Contemporary architectural residence campaign visual',
    campaignConcept: 'Elevate Spaces — Residential Launch (Demo)',
    cta: 'Explore Real Estate Communication',
  },
  {
    id: 'construction-interiors',
    number: '04',
    name: 'Construction and Interior Design',
    headline: 'Let Craftsmanship and Material Detail Speak Clearly.',
    description:
      'Translate finished sites, architectural materials and design process stories into credible portfolio showcases for homeowners and commercial buyers.',
    services: [
      'Project portfolio presentation',
      'Before-and-after illustrative concepts',
      'Service awareness',
      'Local business advertising',
      'Professional brand communication',
    ],
    image: urbanCoffeeImg,
    alt: 'Interior materiality and travertine craftsmanship still life',
    campaignConcept: 'Atelier Timber & Stone — Portfolio Series (Demo)',
    cta: 'Explore Construction & Interior Concepts',
  },
  {
    id: 'healthcare',
    number: '05',
    name: 'Healthcare',
    headline: 'Communicate Clinical Care With Calm, Responsible Clarity.',
    description:
      'Build patient confidence through accessible service explanations, thoughtful educational posts and clean, welcoming clinic presentation without exaggerated claims.',
    services: [
      'Healthcare awareness content',
      'Clinic service information',
      'Responsible educational creatives',
      'Professional digital presence',
      'Accessible website communication',
    ],
    integrityNote:
      'Responsible communication concept: avoids unsupported medical claims, outcome guarantees or fabricated patient reviews.',
    image: bloomCareImg,
    alt: 'Calm sunlit healthcare wellness reception lounge',
    campaignConcept: 'BloomCare — Patient Education Series (Demo)',
    cta: 'Explore Healthcare Communication',
  },
  {
    id: 'education',
    number: '06',
    name: 'Education',
    headline: 'Connect Programmes With Aspirations Through Authentic Storytelling.',
    description:
      'Highlight campus culture, faculty perspectives, curriculum clarity and seasonal admissions information for prospective learners and parents.',
    services: [
      'Admissions campaign concepts',
      'Educational awareness content',
      'Programme presentations',
      'Institutional branding',
      'Student activity content',
    ],
    image: nextStepImg,
    alt: 'Architectural university design studio workspace',
    campaignConcept: 'NextStep Academy — Studio Admissions (Demo)',
    cta: 'Explore Education Marketing',
  },
  {
    id: 'travel-transport',
    number: '07',
    name: 'Travel and Transportation',
    headline: 'Inspire Journeys Before the Itinerary Even Begins.',
    description:
      'Pair atmospheric destination visuals with clear seasonal package storytelling, route highlights and short-form travel video concepts.',
    services: [
      'Destination campaigns',
      'Tour package artwork',
      'Vehicle service promotion',
      'Seasonal travel concepts',
      'Transportation brand communication',
      'Short-form video concepts',
    ],
    image: horizonTrailsImg,
    alt: 'Scenic coastal travel route campaign visual',
    campaignConcept: 'Horizon Trails — Seasonal Route Guide (Demo)',
    cta: 'Explore Travel & Mobility Concepts',
  },
  {
    id: 'fitness-wellness',
    number: '08',
    name: 'Fitness and Wellness',
    headline: 'Encourage Consistency Through Empowering, Grounded Visuals.',
    description:
      'Spotlight coaching philosophy, studio community and sustainable movement habits with supportive, non-shaming creative direction.',
    services: [
      'Fitness service awareness',
      'Brand storytelling',
      'Membership campaign concepts',
      'Educational content',
      'Creative video production',
    ],
    integrityNote:
      'Responsible wellness positioning: avoids body-shaming messaging, unsafe claims or unrealistic transformation promises.',
    image: fitForgeImg,
    alt: 'Sunlit athletic studio training campaign photography',
    campaignConcept: 'FitForge — Community Strength Series (Demo)',
    cta: 'Explore Wellness Storytelling',
  },
  {
    id: 'technology',
    number: '09',
    name: 'Technology Companies',
    headline: 'Translate Complex Software Into Sharp Market Positioning.',
    description:
      'Help technology and B2B teams articulate product value clearly through thought leadership, product launch visuals and structured LinkedIn communication.',
    services: [
      'Software product positioning',
      'B2B content marketing',
      'Technology service campaigns',
      'Product launch creatives',
      'Professional social media communication',
    ],
    image: techWorkspaceImg,
    alt: 'Minimalist B2B technology product still life on travertine surface',
    campaignConcept: 'MetricGrid Cloud — B2B Launch Narrative (Demo)',
    cta: 'Explore B2B Tech Positioning',
  },
  {
    id: 'local-services',
    number: '10',
    name: 'Local Service Businesses',
    headline: 'Make Neighbourhood Businesses Easy to Find and Remember.',
    description:
      'Equip regional showrooms, salons, clinics and service providers with consistent bilingual or regional-language creatives and local search clarity.',
    services: [
      'Local audience campaigns',
      'Regional language creatives',
      'Business awareness',
      'Professional social media maintenance',
      'Search visibility concepts',
    ],
    image: localTnStoreImg,
    alt: 'Contemporary heritage storefront and coffee bar in Tamil Nadu',
    campaignConcept: 'Kaveri Heritage Craft — Tamil Nadu Local Concept (Demo)',
    cta: 'Explore Local Business Growth',
  },
];
