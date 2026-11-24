import HotelContentHub from '@/components/HotelContentHub';
import { hotelCommercialPages, hotelCommercialClusters } from '@/lib/hotel-commercial';
import { metadata } from '@/lib/site';

export const generateMetadata = () => metadata("Hotel Scenting Solutions", "Compare hotel equipment, signature fragrance development and supply or managed-service arrangements.", '/hotel-scenting-solutions');
export default function Page() {
 return <HotelContentHub title="Hotel Scenting Solutions" description="Compare hotel equipment, signature fragrance development and supply or managed-service arrangements."
   path="/hotel-scenting-solutions" pages={hotelCommercialPages} clusters={hotelCommercialClusters} />;
}
