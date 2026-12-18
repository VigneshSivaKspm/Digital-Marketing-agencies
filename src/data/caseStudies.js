import restaurantImg from '../assets/industries/restaurant-table.jpg';
import modeAvenueImg from '../assets/campaigns/mode-avenue.jpg';
import elevateSpacesImg from '../assets/campaigns/elevate-spaces.jpg';
import localTnStoreImg from '../assets/industries/local-tn-store.jpg';

export const CASE_STUDIES = [
  {
    id: 'cs-restaurant',
    number: '01',
    title: 'Local Restaurant Awareness',
    industry: 'Food & Hospitality (Fictional)',
    challenge:
      'A fictional restaurant needs a consistent digital presence and improved customer awareness.',
    strategy: [
      'Establish a clear visual identity',
      'Create food-focused social media content',
      'Present seasonal promotional campaigns',
      'Develop location-focused advertising concepts',
    ],
    creativeDirection:
      'Warm candlelit stoneware photography paired with clean serif-and-grotesque menu typography and Friday tasting-table reels.',
    deliverables: [
      '30 social media creatives',
      '4 promotional reel concepts',
      '1 monthly content calendar',
      '2 advertising campaign concepts',
    ],
    dataset: null,
    image: restaurantImg,
    alt: 'Fictional restaurant awareness case study culinary visual',
  },
  {
    id: 'cs-fashion',
    number: '02',
    title: 'Fashion Product Collection Launch',
    industry: 'Apparel & Lifestyle (Fictional)',
    challenge: 'A fictional fashion business is preparing to introduce a new collection.',
    strategy: [
      'Create a unified campaign identity',
      'Produce editorial product artwork',
      'Develop collection-specific advertising',
      'Present a conversion-focused landing page concept',
    ],
    creativeDirection:
      'High-contrast studio portraits combined with warm ivory framing, lookbook story sequences and direct collection navigation.',
    deliverables: [
      '12 product campaign artworks',
      '6 story concepts',
      '3 video storyboards',
      '1 collection landing page concept',
    ],
    dataset: null,
    image: modeAvenueImg,
    alt: 'Fictional fashion collection launch editorial portrait',
  },
  {
    id: 'cs-realestate',
    number: '03',
    title: 'Real Estate Enquiry Campaign',
    industry: 'Real Estate & Architecture (Fictional)',
    challenge:
      'A fictional property business needs to communicate project information clearly and attract relevant customer interest.',
    strategy: [
      'Create project-led advertising artwork',
      'Present relevant property information',
      'Design an enquiry-focused digital experience',
      'Develop a fictional reporting framework',
    ],
    creativeDirection:
      'Dusk architectural hero elevations, transparent floor-plan summaries and distraction-free enquiry preview panels.',
    deliverables: [
      'Project showcase creatives',
      'Architectural brochure layout',
      'Enquiry landing page concept',
      'Illustrative campaign report structure',
    ],
    dataset: {
      label: 'Illustrative Campaign Dataset (Non-Verified Example)',
      metrics: [
        { name: 'Sample Advertising Spend', value: '₹20,000' },
        { name: 'Sample Leads', value: '100' },
        { name: 'Sample Cost Per Lead', value: '₹200' },
      ],
      note: 'Fictional figures used solely to illustrate enquiry cost tracking — not a real outcome or promise of similar results.',
    },
    image: elevateSpacesImg,
    alt: 'Fictional real estate enquiry campaign architectural elevation',
  },
  {
    id: 'cs-local-service',
    number: '04',
    title: 'Local Service Business Digital Presence',
    industry: 'Local Services · Tamil Nadu (Fictional)',
    challenge: 'A fictional service business has inconsistent online communication.',
    strategy: [
      'Define a consistent brand voice',
      'Establish a monthly content plan',
      'Create educational and service-focused artwork',
      'Present local SEO improvement concepts',
    ],
    creativeDirection:
      'Warm regional storefront storytelling, structured bilingual caption templates and clear service FAQ carousels.',
    deliverables: [
      '60 social media creatives',
      'Monthly caption plan',
      'Social media calendar',
      'Local marketing strategy concept',
    ],
    dataset: null,
    image: localTnStoreImg,
    alt: 'Fictional Tamil Nadu local business storefront visual',
  },
];
