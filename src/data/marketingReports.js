// Distinct fictional monthly report dataset (separate from the Performance Marketing section dataset)
export const MONTHLY_REPORT_SUMMARY = [
  { channel: 'Meta Ads (Demo)', spend: '₹15,000', leads: 150, cpl: '₹100' },
  { channel: 'Google Ads (Demo)', spend: '₹10,000', leads: 50, cpl: '₹200' },
  { channel: 'Total (Illustrative)', spend: '₹25,000', leads: 200, cpl: '₹125', isTotal: true },
];

export const REPORT_TABS = [
  {
    id: 'overview',
    label: 'Campaign Overview',
    headline: 'Monthly Integrated Allocation & Enquiry Summary (Fictional Dataset)',
    summary:
      'Illustrates how blended paid social and search advertising budgets can be reviewed side by side in a transparent monthly agency summary.',
    kpis: [
      { label: 'Combined Demo Spend', value: '₹25,000' },
      { label: 'Combined Demo Leads', value: '200' },
      { label: 'Blended Cost Per Lead', value: '₹125' },
      { label: 'Active Creative Sets', value: '06 Concepts' },
    ],
    trafficSources: [
      { source: 'Paid Social Discovery (Demo)', percent: 44 },
      { source: 'Organic Search & Maps (Demo)', percent: 26 },
      { source: 'Search Advertising (Demo)', percent: 18 },
      { source: 'Direct & Referral Visits (Demo)', percent: 12 },
    ],
    recommendation:
      'Review enquiry quality alongside cost per lead: search enquiries often carry higher explicit purchase intent even at a higher CPL.',
  },
  {
    id: 'social-media',
    label: 'Social Media',
    headline: 'Organic Social Content Cadence & Audience Interaction (Fictional)',
    summary:
      'Tracks illustrative content mix performance across educational carousels, short-form reels and product spotlights.',
    kpis: [
      { label: 'Planned Monthly Posts', value: '24 Pieces' },
      { label: 'Short-Form Reel Cuts', value: '06 Reels' },
      { label: 'Illustrative Saves', value: '1,420' },
      { label: 'Profile Visit Rate', value: '3.40%' },
    ],
    trafficSources: [
      { source: 'Educational Carousels (Demo)', percent: 38 },
      { source: 'Short-Form Story Reels (Demo)', percent: 34 },
      { source: 'Product Spotlights (Demo)', percent: 18 },
      { source: 'Community Q&A Prompts (Demo)', percent: 10 },
    ],
    recommendation:
      'Educational carousels generated higher saves per impression; repurpose top questions into short-form vertical video scripts.',
  },
  {
    id: 'paid-advertising',
    label: 'Paid Advertising',
    headline: 'Channel-Split Spend Efficiency & Creative Testing (Fictional)',
    summary:
      'Separates awareness-led social discovery from intent-driven search campaigns to evaluate channel roles cleanly.',
    kpis: [
      { label: 'Meta Ads Demo Spend', value: '₹15,000' },
      { label: 'Meta Demo Leads / CPL', value: '150 / ₹100' },
      { label: 'Google Ads Demo Spend', value: '₹10,000' },
      { label: 'Google Demo Leads / CPL', value: '50 / ₹200' },
    ],
    trafficSources: [
      { source: 'Meta Feed & Stories (Demo)', percent: 60 },
      { source: 'Google Search High-Intent (Demo)', percent: 40 },
    ],
    recommendation:
      'Rotate fresh static headlines every 14–21 days to reduce creative fatigue and evaluate form-fill completion on mobile viewports.',
  },
  {
    id: 'seo',
    label: 'SEO',
    headline: 'Organic Search Structure & Local Discovery Indicators (Fictional)',
    summary:
      'Monitors crawl cleanliness, intent-matched service pages and local discovery impressions without promising guaranteed positions.',
    kpis: [
      { label: 'Service Pages Audited', value: '12 Pages' },
      { label: 'Illustrative Search Clicks', value: '1,840' },
      { label: 'Local Map Actions (Demo)', value: '310' },
      { label: 'Core Layout Stability', value: 'Clean' },
    ],
    trafficSources: [
      { source: 'Local Service Queries (Demo)', percent: 48 },
      { source: 'Educational Guide Articles (Demo)', percent: 32 },
      { source: 'Brand Name Searches (Demo)', percent: 20 },
    ],
    recommendation:
      'Expand city-specific project descriptions and FAQ schema-free editorial answers to address pre-enquiry visitor questions.',
  },
  {
    id: 'creative-performance',
    label: 'Creative Performance',
    headline: 'Art Direction & Messaging Format Comparison (Fictional)',
    summary:
      'Demonstrates how editorial copy hooks and visual framing formats are compared before scaling media budgets.',
    kpis: [
      { label: 'Top Hook Format', value: 'Problem-Led' },
      { label: 'Best Aspect Ratio', value: '4:5 Feed' },
      { label: 'Avg. Watch Hold (Demo)', value: '34%' },
      { label: 'Creative Variants Tested', value: '06 Cuts' },
    ],
    trafficSources: [
      { source: '4:5 Editorial Static Posters', percent: 42 },
      { source: '9:16 Vertical Product Reels', percent: 35 },
      { source: '1:1 Carousel Explainers', percent: 23 },
    ],
    recommendation:
      'Lead the opening 2 seconds of vertical video with the core customer context rather than a long logo reveal.',
  },
];
