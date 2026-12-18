import urbanCoffeeImg from '../assets/campaigns/urban-coffee.jpg';
import elevateSpacesImg from '../assets/campaigns/elevate-spaces.jpg';
import horizonTrailsImg from '../assets/campaigns/horizon-trails.jpg';
import pureFormImg from '../assets/campaigns/pureform-product.jpg';

export const VIDEO_PRODUCTION_CATEGORIES = [
  'Product advertisements',
  'Brand introduction videos',
  'Social media reels',
  'Commercial storytelling',
  'Promotional videos',
  'Corporate video concepts',
  'Motion graphics',
  'Event promotional content',
  'Product demonstrations',
  'Educational videos',
  'Short-form storytelling',
  'Creative animation concepts',
];

export const VIDEO_CONCEPTS = [
  {
    id: 'morning-ritual',
    number: '01',
    title: 'The Morning Ritual',
    brand: 'Urban Coffee Co. (Demo)',
    format: '9:16 vertical reel concept',
    aspectClass: 'aspect-[9/14]',
    duration: '00:24 (Illustrative)',
    description:
      'A cinematic coffee product advertisement built around an everyday morning experience.',
    image: urbanCoffeeImg,
    alt: 'The Morning Ritual coffee film storyboard frame showing stoneware cup and sunlit pour-over',
    storyboardFrames: [
      {
        scene: 'Frame 01 · 00:00–00:06',
        shot: 'Tight macro on steam rising from freshly ground espresso beans as morning light cuts across travertine stone.',
        audio: 'Ambient porcelain clink & soft kettle pour — no heavy voiceover.',
        onScreenText: 'BEFORE THE CITY WAKES.',
      },
      {
        scene: 'Frame 02 · 00:06–00:15',
        shot: 'Slow-motion bloom pour into glass carafe; warm cream-and-espresso colour grading.',
        audio: 'Warm acoustic rhythm builds subtly.',
        onScreenText: 'SINGLE-ORIGIN. ROASTED SMALL.',
      },
      {
        scene: 'Frame 03 · 00:15–00:24',
        shot: 'Clean overhead pull-back on stoneware cup resting beside open notebook; brand end-card lockup.',
        audio: 'Crisp studio resolve.',
        onScreenText: 'MAKE YOUR MORNING MATTER.',
      },
    ],
  },
  {
    id: 'designed-around-you',
    number: '02',
    title: 'Designed Around You',
    brand: 'Elevate Spaces (Demo)',
    format: '16:9 commercial concept',
    aspectClass: 'aspect-video',
    duration: '00:45 (Illustrative)',
    description:
      'A premium residential interior advertisement showcasing architecture and thoughtful details.',
    image: elevateSpacesImg,
    alt: 'Designed Around You architectural commercial frame showing concrete and warm timber residence',
    storyboardFrames: [
      {
        scene: 'Frame 01 · 00:00–00:14',
        shot: 'Slow architectural dolly glide along board-formed concrete and teak louvers at golden hour.',
        audio: 'Calm architectural soundscape & subtle breeze.',
        onScreenText: 'LIGHT SHAPES HOW WE LIVE.',
      },
      {
        scene: 'Frame 02 · 00:14–00:30',
        shot: 'Cutaways of natural stone textures, recessed warm lighting and floor-to-ceiling courtyard views.',
        audio: 'Measured narrative voiceover introducing spatial craft.',
        onScreenText: 'BUILT FOR QUIET LONGEVITY.',
      },
      {
        scene: 'Frame 03 · 00:30–00:45',
        shot: 'Wide dusk elevation with interior warm glow; minimal title card.',
        audio: 'Soft piano sustain.',
        onScreenText: 'SPACES THAT SHAPE TOMORROW.',
      },
    ],
  },
  {
    id: 'next-destination',
    number: '03',
    title: 'The Next Destination',
    brand: 'Horizon Trails (Demo)',
    format: '9:16 social media video concept',
    aspectClass: 'aspect-[9/14]',
    duration: '00:20 (Illustrative)',
    description:
      'An energetic travel campaign focusing on exploration and destination experiences.',
    image: horizonTrailsImg,
    alt: 'The Next Destination coastal road travel reel storyboard visual',
    storyboardFrames: [
      {
        scene: 'Frame 01 · 00:00–00:06',
        shot: 'High-elevation reveal of winding coastal road emerging through morning mist.',
        audio: 'Crisp ocean swell transitioning into rhythmic percussion.',
        onScreenText: 'BEYOND THE USUAL ROUTE.',
      },
      {
        scene: 'Frame 02 · 00:06–00:14',
        shot: 'Rapid 1.5-second cuts of mountain ridges, sunlit surf and local roadside stopovers.',
        audio: 'Upbeat kinetic pacing.',
        onScreenText: 'COASTAL TRAILS · CURATED STAYS.',
      },
      {
        scene: 'Frame 03 · 00:14–00:20',
        shot: 'Wide horizon frame with bold red editorial lockup.',
        audio: 'Clean drum stop.',
        onScreenText: 'GO SOMEWHERE NEW.',
      },
    ],
  },
  {
    id: 'product-with-purpose',
    number: '04',
    title: 'A Product With a Purpose',
    brand: 'PureForm (Demo)',
    format: '4:5 social advertising concept',
    aspectClass: 'aspect-[4/5]',
    duration: '00:18 (Illustrative)',
    description:
      'A minimalist consumer product advertisement emphasising product features and visual presentation.',
    image: pureFormImg,
    alt: 'A Product With a Purpose minimalist skincare bottle storyboard visual',
    storyboardFrames: [
      {
        scene: 'Frame 01 · 00:00–00:06',
        shot: 'Crisp rim-lit silhouette of matte sandstone bottles on travertine plinth.',
        audio: 'Minimalist glass & water droplet foley.',
        onScreenText: 'NOTHING EXTRA. EVERYTHING ESSENTIAL.',
      },
      {
        scene: 'Frame 02 · 00:06–00:13',
        shot: 'Macro texture of brushed aluminum cap and clean botanical formulation callouts.',
        audio: 'Calm ambient tone.',
        onScreenText: 'REFILLABLE · DERM-TESTED CONCEPT.',
      },
      {
        scene: 'Frame 03 · 00:13–00:18',
        shot: 'Paired product lineup with clean Peach-Ivory editorial end frame.',
        audio: 'Soft tonal fade.',
        onScreenText: 'EVERYDAY, REFINED.',
      },
    ],
  },
];
