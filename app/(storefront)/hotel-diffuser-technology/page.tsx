import HotelContentHub from '@/components/HotelContentHub';
import { hotelTechnologyPages, hotelTechnologyClusters } from '@/lib/hotel-technology';
import { metadata } from '@/lib/site';

export const generateMetadata = () => metadata("Hotel Diffuser Technology", "Review hotel diffuser formats, coverage, HVAC compatibility, controls and running costs.", '/hotel-diffuser-technology');
export default function Page() {
 return <HotelContentHub title="Hotel Diffuser Technology" description="Review hotel diffuser formats, coverage, HVAC compatibility, controls and running costs."
   path="/hotel-diffuser-technology" pages={hotelTechnologyPages} clusters={hotelTechnologyClusters} />;
}
