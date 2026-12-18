export const ADVERTISING_OBJECTIVES = [
  {
    title: 'Brand Awareness',
    description:
      'Develop visual communication intended to introduce a brand to relevant audiences.',
  },
  {
    title: 'Website Traffic',
    description:
      'Present advertising concepts designed around encouraging visitors to explore relevant website content.',
  },
  {
    title: 'Lead Generation',
    description:
      'Explore campaigns focused on relevant enquiries and customer interest.',
  },
  {
    title: 'Product Promotion',
    description:
      'Develop advertising creative concepts around product information, launches and offers.',
  },
  {
    title: 'Customer Engagement',
    description:
      'Explore content and campaign concepts intended to support meaningful audience interaction.',
  },
  {
    title: 'Retargeting',
    description:
      'Present strategies for communicating with eligible audiences who have previously interacted with relevant content, subject to privacy and platform requirements.',
  },
];

// Internally consistent fictional dataset:
// Spend = ₹25,000 | Impressions = 250,000 | Clicks = 5,000 | CTR = 2.00%
// CPC = ₹5.00 | Leads = 250 | CPL = ₹100 | Click-to-Lead = 5.00%
export const ILLUSTRATIVE_CAMPAIGN_METRICS = [
  { label: 'Advertising Spend', value: '₹25,000', note: 'Illustrative budget allocation' },
  { label: 'Impressions', value: '250,000', note: 'Total ad deliveries' },
  { label: 'Link Clicks', value: '5,000', note: '2.00% of impressions' },
  { label: 'Link CTR', value: '2.00%', note: 'Clicks ÷ Impressions' },
  { label: 'Cost Per Link Click', value: '₹5.00', note: 'Spend ÷ Link Clicks' },
  { label: 'Demonstration Leads', value: '250', note: '5.00% of link clicks' },
  { label: 'Cost Per Lead', value: '₹100', note: 'Spend ÷ Leads' },
  { label: 'Click-to-Lead Rate', value: '5.00%', note: 'Leads ÷ Link Clicks' },
];

export const SEVEN_DAY_TREND_DATA = [
  { day: 'Day 1', impressions: 31000, clicks: 590, leads: 28 },
  { day: 'Day 2', impressions: 34500, clicks: 670, leads: 32 },
  { day: 'Day 3', impressions: 36000, clicks: 710, leads: 35 },
  { day: 'Day 4', impressions: 35200, clicks: 720, leads: 36 },
  { day: 'Day 5', impressions: 38800, clicks: 790, leads: 41 },
  { day: 'Day 6', impressions: 37500, clicks: 760, leads: 39 },
  { day: 'Day 7', impressions: 37000, clicks: 760, leads: 39 },
];

export const CHANNEL_COMPARISON_DATA = [
  {
    channel: 'Social Feed & Reels Ads (Demo)',
    spend: '₹15,000',
    impressions: '175,000',
    clicks: '3,500',
    leads: 175,
    cpl: '₹85.71',
    sharePercent: 60,
  },
  {
    channel: 'Search & Display Ads (Demo)',
    spend: '₹10,000',
    impressions: '75,000',
    clicks: '1,500',
    leads: 75,
    cpl: '₹133.33',
    sharePercent: 40,
  },
];

export const CREATIVE_PERFORMANCE_COMPARISON = [
  {
    variant: 'Concept A — Editorial Product Headline',
    format: '4:5 Static Poster',
    ctr: '2.24%',
    share: 58,
  },
  {
    variant: 'Concept B — Founder Story Cut',
    format: '9:16 Short Reel',
    ctr: '1.86%',
    share: 42,
  },
];

export const AUDIENCE_SEGMENTS_ILLUSTRATION = [
  { segment: 'City Homeowners & Decision-Makers (Demo)', share: '45%' },
  { segment: 'Category Researchers & Repeat Visitors (Demo)', share: '35%' },
  { segment: 'Broad Regional Discovery Audience (Demo)', share: '20%' },
];

export const METRIC_EXPLANATIONS = [
  {
    term: 'Impressions',
    explanation: 'The total number of times an advertisement is displayed on screen.',
  },
  {
    term: 'Reach',
    explanation: 'The estimated count of distinct accounts or devices shown a campaign.',
  },
  {
    term: 'Click-Through Rate (CTR)',
    explanation: 'The percentage of impressions that resulted in a link click.',
  },
  {
    term: 'Cost Per Click (CPC)',
    explanation: 'Total campaign spend divided by the number of clicks recorded.',
  },
  {
    term: 'Cost Per Lead (CPL)',
    explanation: 'Total campaign spend divided by the number of qualifying enquiry actions.',
  },
  {
    term: 'Conversion Rate',
    explanation: 'The proportion of visitors or clicks that complete a defined website action.',
  },
  {
    term: 'Return on Ad Spend (ROAS)',
    explanation: 'Attributed revenue compared against advertising spend, subject to tracking limits.',
  },
];
