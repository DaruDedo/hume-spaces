import HotelContentHub from '@/components/HotelContentHub';
import { hotelProblemPages, hotelProblemClusters } from '@/lib/hotel-problems';
import { metadata } from '@/lib/site';

export const generateMetadata = () => metadata("Hotel Scenting Troubleshooting", "Investigate fragrance strength, equipment operation, distribution and odour sources.", '/hotel-scenting-problems');
export default function Page() {
 return <HotelContentHub title="Hotel Scenting Troubleshooting" description="Investigate fragrance strength, equipment operation, distribution and odour sources."
   path="/hotel-scenting-problems" pages={hotelProblemPages} clusters={hotelProblemClusters} />;
}
