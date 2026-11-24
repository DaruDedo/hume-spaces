import HotelContentHub from '@/components/HotelContentHub';
import { hotelGuides, hotelClusters } from '@/lib/hotel-guides';
import { metadata } from '@/lib/site';

export const generateMetadata = () => metadata("Hotel Scenting Guides", "Plan hotel scenting, choose equipment and fragrance, and organise zoning and ongoing care.", '/hotel-scenting-guides');
export default function Page() {
 return <HotelContentHub title="Hotel Scenting Guides" description="Plan hotel scenting, choose equipment and fragrance, and organise zoning and ongoing care."
   path="/hotel-scenting-guides" pages={hotelGuides} clusters={hotelClusters} />;
}
