import { hotelGuideRedirects } from './hotel-guide-migration';

export const gymGuideRedirects: Readonly<Record<string, string>> = {
  'gym-fragrance-solutions-india': 'gym-scenting-solutions-india',
  'gym-fragrance-diffuser-india': 'gym-aroma-diffuser-india',
  'commercial-aroma-diffuser-for-gym': 'gym-aroma-diffuser-india',
  'commercial-fragrance-diffuser-for-gym': 'gym-aroma-diffuser-india',
  'gym-scent-machine-india': 'gym-aroma-diffuser-india',
  'gym-smell-solution-india': 'gym-odour-management-solutions',
  'premium-gym-scenting-solutions': 'complete-fragrance-solution-premium-gyms',
  'luxury-gym-fragrance-solutions': 'complete-fragrance-solution-premium-gyms',
  'gym-signature-scent-service': 'custom-signature-scent-for-gyms',
  'gym-signature-fragrance-company-india': 'custom-signature-scent-for-gyms',
  'gym-aroma-marketing-company': 'gym-scent-marketing-company-india',
  'gym-scent-branding-company-india': 'gym-scent-marketing-company-india',
  'gym-fragrance-supplier-india': 'gym-fragrance-oil-supplier-india',
  'gym-aroma-oil-supplier-india': 'gym-fragrance-oil-supplier-india',
  'commercial-scent-machine-supplier-gyms': 'gym-diffuser-machine-supplier-india',
  'hvac-scenting-system-for-gym': 'hvac-fragrance-diffuser-for-gym',
  'central-ac-fragrance-system-for-gym': 'hvac-fragrance-diffuser-for-gym',
  'gym-hvac-aroma-diffuser': 'hvac-fragrance-diffuser-for-gym',
};

export const guideRedirects: Readonly<Record<string, string>> = {
  ...hotelGuideRedirects,
  ...gymGuideRedirects,
};
