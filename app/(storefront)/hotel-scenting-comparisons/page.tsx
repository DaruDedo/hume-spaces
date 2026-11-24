import HotelContentHub from '@/components/HotelContentHub';
import { hotelComparisonPages, hotelComparisonClusters } from '@/lib/hotel-comparisons';
import { metadata } from '@/lib/site';

export const generateMetadata = () => metadata("Hotel Scenting Comparisons", "Compare diffuser technologies, HVAC and standalone systems, fragrance choices and service options.", '/hotel-scenting-comparisons');
export default function Page() {
 return <HotelContentHub title="Hotel Scenting Comparisons" description="Compare diffuser technologies, HVAC and standalone systems, fragrance choices and service options."
   path="/hotel-scenting-comparisons" pages={hotelComparisonPages} clusters={hotelComparisonClusters} />;
}
