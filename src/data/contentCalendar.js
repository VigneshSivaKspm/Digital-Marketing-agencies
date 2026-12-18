import urbanCoffeeImg from '../assets/campaigns/urban-coffee.jpg';
import modeAvenueImg from '../assets/campaigns/mode-avenue.jpg';
import elevateSpacesImg from '../assets/campaigns/elevate-spaces.jpg';
import horizonTrailsImg from '../assets/campaigns/horizon-trails.jpg';
import pureFormImg from '../assets/campaigns/pureform-product.jpg';
import fitForgeImg from '../assets/campaigns/fitforge-wellness.jpg';
import restaurantImg from '../assets/industries/restaurant-table.jpg';

export const SOCIAL_CONTENT_PILLARS = [
  {
    title: 'Brand Awareness',
    description: 'Introduce the business, its personality and its unique value.',
  },
  {
    title: 'Product and Service Education',
    description: 'Explain relevant products, services and customer benefits.',
  },
  {
    title: 'Customer Questions',
    description: 'Create content addressing frequently asked customer questions.',
  },
  {
    title: 'Promotional Campaigns',
    description: 'Present offers and seasonal campaigns with accurate supporting information.',
  },
  {
    title: 'Behind the Scenes',
    description: 'Show illustrative business processes, product development and creative activities.',
  },
  {
    title: 'Community and Engagement',
    description: 'Develop relevant conversation-oriented content.',
  },
  {
    title: 'Brand Storytelling',
    description: 'Communicate the values, purpose and character behind a business.',
  },
  {
    title: 'Seasonal Content',
    description: 'Present culturally appropriate festival and special-occasion campaign concepts.',
  },
];

export const SEVEN_DAY_CONTENT_PLAN = [
  {
    day: 'Monday',
    shortDay: 'MON',
    morning: 'Brand introduction',
    evening: 'Product spotlight',
    creativeTitle: 'Who We Are & Why Craft Matters',
    creativeFormat: '4:5 Editorial Carousel',
    brandExample: 'Urban Coffee Co.',
    bgStyle: 'bg-[#171717] text-[#F7F4ED]',
    accent: '#EF3F32',
    image: urbanCoffeeImg,
    caption:
      'Every morning ritual starts long before the first pour. Explore the origin behind our small-batch roasts.',
  },
  {
    day: 'Tuesday',
    shortDay: 'TUE',
    morning: 'Educational carousel',
    evening: 'Customer FAQ',
    creativeTitle: '5 Material Questions Answered Clearly',
    creativeFormat: '1:1 Educational Grid',
    brandExample: 'PureForm',
    bgStyle: 'bg-[#FFE5DB] text-[#171717]',
    accent: '#C52B20',
    image: pureFormImg,
    caption:
      'Choosing gentle daily essentials should feel simple. Swipe through how our packaging and refills work.',
  },
  {
    day: 'Wednesday',
    shortDay: 'WED',
    morning: 'Service feature',
    evening: 'Behind-the-scenes concept',
    creativeTitle: 'From Studio Sketch to Concrete Facade',
    creativeFormat: '9:16 Studio Reel Frame',
    brandExample: 'Elevate Spaces',
    bgStyle: 'bg-[#E8EEFF] text-[#171717]',
    accent: '#2455E6',
    image: elevateSpacesImg,
    caption:
      'Natural daylight studies on site — how orientation and timber louvers keep interiors calm.',
  },
  {
    day: 'Thursday',
    shortDay: 'THU',
    morning: 'Industry insight',
    evening: 'Promotional campaign',
    creativeTitle: 'Autumn Tailoring Edit — Capsule Drop',
    creativeFormat: '4:5 Campaign Poster',
    brandExample: 'Mode Avenue',
    bgStyle: 'bg-[#EAE4D8] text-[#171717]',
    accent: '#171717',
    image: modeAvenueImg,
    caption:
      'Clean silhouettes in breathable wool blends designed for effortless weekday transitions.',
  },
  {
    day: 'Friday',
    shortDay: 'FRI',
    morning: 'Product benefits',
    evening: 'Short-form video concept',
    creativeTitle: '30-Second Strength Technique Breakdown',
    creativeFormat: '9:16 Vertical Motion',
    brandExample: 'FitForge',
    bgStyle: 'bg-[#232323] text-[#F7F4ED]',
    accent: '#EF3F32',
    image: fitForgeImg,
    caption:
      'Form before speed. A quick three-cue checklist our coaching team shares before every kettlebell session.',
  },
  {
    day: 'Saturday',
    shortDay: 'SAT',
    morning: 'Lifestyle content',
    evening: 'Community engagement',
    creativeTitle: 'Weekend Table & Seasonal Tasting Menu',
    creativeFormat: '1:1 Overhead Visual',
    brandExample: 'Saffron & Stone (Demo)',
    bgStyle: 'bg-[#C52B20] text-[#F7F4ED]',
    accent: '#F7F4ED',
    image: restaurantImg,
    caption:
      'Which seasonal dish would you share first this weekend? Tell us your favourite coastal spice pairing below.',
  },
  {
    day: 'Sunday',
    shortDay: 'SUN',
    morning: 'Weekly highlight',
    evening: 'Upcoming-week teaser',
    creativeTitle: 'Next Week’s Coastal Route Preview',
    creativeFormat: '9:16 Story Teaser',
    brandExample: 'Horizon Trails',
    bgStyle: 'bg-[#F7F4ED] text-[#171717] border border-[#D9D3C8]',
    accent: '#2455E6',
    image: horizonTrailsImg,
    caption:
      'Slowing down before Monday begins. Tomorrow we reveal three quieter coastal roads worth adding to your itinerary.',
  },
];
