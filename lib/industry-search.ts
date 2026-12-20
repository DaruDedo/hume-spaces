type Plan = {
  title: string;
  description: string;
  question: string;
  answer: string;
  links: [string, string][];
};

export const industryPlans: Record<string, Plan | undefined> = {
  hotels: {
    title: 'Hotel Lobby Scenting & Signature Fragrances in India',
    description: 'Plan a signature scent for your hotel lobby. Compare standalone diffusers and HVAC scenting, test fragrance samples and estimate refill needs.',
    question: 'How do we choose a signature scent for our hotel?',
    answer: 'Test two samples at reception during check-in and again when the lobby is quiet. Ask front desk staff how the scent feels after a full shift. Check the café entrance and lift lobby for carryover before choosing the blend and setting the diffuser schedule.',
    links: [
      ['/best-aroma-diffuser-machine-hotels', 'Choose a hotel lobby diffuser'],
      ['/hotel-hvac-scent-diffuser-guide', 'Check HVAC compatibility'],
      ['/how-hotels-create-signature-fragrance', 'Develop a hotel signature scent'],
      ['/hotel-scent-machine-oil-consumption-guide', 'Estimate hotel refill costs'],
    ],
  },
  offices: {
    title: 'Office Scenting & Fragrance Diffusers in India',
    description: 'Choose a fragrance diffuser for office reception areas and client lounges. Plan placement, shared ventilation, refills and a trial with your team.',
    question: 'What should an office diffuser rental quote include?',
    answer: 'Ask whether rental is available in your city. For a fair comparison with buying, request the monthly fee, minimum term, included oil quantity, excess refill cost, service visits and cancellation charges. Specify reception hours and whether the ventilation also serves workstations.',
    links: [
      ['/equipment', 'Compare office diffusers'],
      ['/guides/equipment-and-oil-costs', 'Plan equipment and refill costs'],
    ],
  },
  retail: {
    title: 'Retail Store & Showroom Scenting in India',
    description: 'Plan scenting for a boutique, retail store or showroom. Compare placement at entrances and display areas with a fragrance trial in the customer lounge.',
    question: 'Where should a showroom test a fragrance diffuser?',
    answer: 'Start inside the customer lounge, away from the entrance draught. Walk from the doorway to the displays while the doors are opening regularly. If customers notice fragrance only at the lounge, review the layout before increasing output around seated visitors.',
    links: [
      ['/equipment/hume-pro-commercial-tower', 'See the floor-standing tower diffuser'],
      ['/fragrance-oils', 'Compare fragrance samples'],
    ],
  },
  gyms: {
    title: 'Gym Scenting & Commercial Aroma Diffusers in India',
    description: 'Compare scent machines for fitness centres. Plan the reception area separately from changing rooms and workout floors, with a schedule for peak hours.',
    question: 'Can one diffuser cover reception and the workout floor?',
    answer: 'Check whether reception and the workout floor share air and opening hours. Test at reception during the busiest class change. If a closed door separates the two areas, plan each zone independently. Address odour sources and ventilation before trialling fragrance.',
    links: [
      ['/smart-aroma-diffuser-for-gym', 'Choose a gym aroma diffuser'],
      ['/custom-signature-scent-for-gyms', 'Plan a signature gym fragrance'],
    ],
  },
};
