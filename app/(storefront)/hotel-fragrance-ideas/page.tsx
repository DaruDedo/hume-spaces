import HotelContentHub from '@/components/HotelContentHub';
import { hotelFragrancePages, hotelFragranceClusters } from '@/lib/hotel-fragrances';
import { metadata } from '@/lib/site';

export const generateMetadata = () => metadata("Hotel Fragrance Selection", "Choose hotel fragrances through a sample brief, zone review and guest and staff feedback.", '/hotel-fragrance-ideas');
export default function Page() {
 return <HotelContentHub title="Hotel Fragrance Selection" description="Choose hotel fragrances through a sample brief, zone review and guest and staff feedback."
   path="/hotel-fragrance-ideas" pages={hotelFragrancePages} clusters={hotelFragranceClusters} />;
}
