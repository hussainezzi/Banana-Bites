import { Category } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'lunchbox',
    title: 'School & Study',
    icon: 'school',
    items: [
      {
        id: 'lunch-1',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906443/Lunchbox_Delights__Sandwich_Juice_Snacks_dbuhpm.png',
        description: 'A perfectly packed lunchbox featuring a sandwich, juice, and the essential Banana Bites. This is the smart, tasty fuel that keeps young minds energized and focused throughout a busy school day.',
        tagline: 'The Lunchbox Essential: Smart Fuel for Smart Kids.'
      },
      {
        id: 'lunch-2',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906439/Revitalized_Boy_Banana_Bites_ukvaiu.png',
        description: 'Watch the instant transformation! A young student is instantly revitalized and ready to learn after a quick, energy-boosting break with delicious Banana Bites.',
        tagline: 'Power Up Playtime: Recharge Learning Time.'
      },
      {
        id: 'lunch-3',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906437/Late_Night_Study_Snack_i8uhyj.png',
        description: 'The ultimate late-night study companion, providing sustained energy and natural focus for college students pushing through exam preparation without the crash.',
        tagline: 'All-Night Fuel: Ace Your Exams with a Healthy Bite.'
      }
    ]
  },
  {
    id: 'outing',
    title: 'Outing & Adventure',
    icon: 'sun',
    items: [
      {
        id: 'out-1',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906435/WhatsApp_Image_2025-11-20_at_10.47.00_lackwu.jpg',
        description: 'A vibrant outdoor gathering where friends or family are enjoying the perfect portable snack. Banana Bites add a touch of wholesome sweetness to every shared adventure.',
        tagline: 'Pack Happiness: Your Go-To Snack for Every Adventure.'
      },
      {
        id: 'out-2',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906434/WhatsApp_Image_2025-11-20_at_10.47.00_1_g8xx98.jpg',
        description: 'A close-up of Banana Bites being savored outdoors, perfectly complementing the fresh air and relaxed, carefree picnic atmosphere.',
        tagline: "Nature's Treat: Perfectly Poppable, Ready to Eat."
      },
      {
        id: 'out-3',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906423/Karachi_Winter_Picnic_Banana_Bites_jmecxv.png',
        description: 'A cozy winter picnic scene, featuring warm blankets and Banana Bites as the delightful, heartwarming centerpiece for a festive outdoor meal in the cooler weather.',
        tagline: 'Winter Warmth: Picnic Perfect, Comfortably Crunchy.'
      }
    ]
  },
  {
    id: 'home',
    title: 'Family & Home',
    icon: 'home',
    items: [
      {
        id: 'fam-1',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906417/Grandma_Grandchild_Banana_Bites_iaqwnr.png',
        description: 'A heartwarming scene of a grandparent and grandchild sharing a tender moment and a healthy snack, proving Banana Bites are a beloved, wholesome treat for all ages.',
        tagline: 'Generations of Delight: Sweet Moments Made Simple.'
      },
      {
        id: 'fam-2',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906430/Hospitality_Banana_Bites_Achanak_Mehmaan_xt7y1a.png',
        description: 'The perfect quick and elegant treat to offer unexpected guests. Showcasing thoughtful hospitality with a delicious, ready-to-serve snack.',
        tagline: 'Ready for Guests: Instant Hospitality, Unforgettable Taste.'
      },
      {
        id: 'fam-3',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906430/Pakistani_Shalwar_Kameez_Family_s4pczu.png',
        description: 'A traditional Pakistani family enjoying a relaxed afternoon snack together, making Banana Bites a delicious and healthy part of daily family life and bonding.',
        tagline: 'Family Time: Sweetened by Tradition.'
      },
      {
        id: 'fam-4',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906423/Cozy_Chai_Banana_Bites_Evening_i7libg.png',
        description: 'The quintessential evening ritual: enjoying a warm cup of chai alongside the comforting, flavorful crunch of Banana Bites, creating the perfect cozy end to the day.',
        tagline: 'The Perfect Pairing: Chai and a Cozy Bite.'
      }
    ]
  },
  {
    id: 'traffic',
    title: 'On The Road',
    icon: 'car',
    items: [
      {
        id: 'traf-1',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906345/Karachi_Heat_Relief_ks1cgr.png',
        description: 'A much-needed moment of relief from the heat and hustle. Banana Bites provide a refreshing and convenient energy break while navigating the city.',
        tagline: 'Beat the Heat: Your Cooling Car Companion.'
      },
      {
        id: 'traf-2',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906345/Roadtrip_Snack_Coastal_Adventure_xkjxmd.png',
        description: 'The ultimate road trip fuel, perfectly packaged for a grab-and-go snack while embarking on a scenic coastal adventure. Non-messy and completely delicious.',
        tagline: 'Destination Delight: Your Road Trip Essential.'
      },
      {
        id: 'traf-3',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906347/Karachi_Jam_Banana_Bites_yp0di3.png',
        description: 'Stuck in a city traffic jam? Make the wait bearable, healthy, and delicious with a convenient, non-messy snack right in the car.',
        tagline: 'The Traffic Tamer: Making Delays Delicious.'
      }
    ]
  },
  {
    id: 'office',
    title: 'Work & Office',
    icon: 'briefcase',
    items: [
      {
        id: 'off-1',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906363/Boardroom_Banana_Bites_Strategy_2_b1hkgs.png',
        description: 'Fueling high-stakes strategy sessions in the boardroom, offering executives a healthy, focus-boosting alternative to heavy, sluggish snacks.',
        tagline: 'Strategy Fuel: Powering the Big Ideas.'
      },
      {
        id: 'off-2',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906345/Late_Night_Banana_Bites_Study_1_d2rybm.png',
        description: 'The essential late-night desk companion for those burning the midnight oil, providing sustainable energy and focus without the sugar crash.',
        tagline: 'Your Midnight Productivity Partner.'
      },
      {
        id: 'off-3',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906346/Late_Night_Banana_Bites_Study_on1els.png',
        description: 'A critical snack for intense, focused work periods, helping professionals maintain sharp concentration during demanding deadlines and long hours.',
        tagline: 'Focus Factor: Snack Smarter, Work Harder.'
      },
      {
        id: 'off-4',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906378/Banana_Bites_Office_Revival_bg4pzj.png',
        description: 'The perfect mid-afternoon slump solution, offering a quick, natural pick-me-up to revive energy and morale in a bustling office environment.',
        tagline: 'The 3 PM Reset Button.'
      },
      {
        id: 'off-5',
        imageUrl: 'https://res.cloudinary.com/de0cllasz/image/upload/v1763906370/Office_Break_Banana_Bites_lqo6ec.png',
        description: 'The perfect casual office break snack, encouraging healthy social interaction and a much-needed moment of relaxation among colleagues.',
        tagline: 'Break Time: Connect Over Crunch.'
      }
    ]
  }
];