import HotelContentHub from '@/components/HotelContentHub';
import {gymCommercialPages,gymCommercialClusters} from '@/lib/gym-commercial';
import {metadata} from '@/lib/site';
export const generateMetadata=()=>metadata('Gym Scenting Solutions & Equipment Enquiries','Compare commercial gym scent machines, oil refills, signature fragrances and HVAC planning. Prepare a quotation for your gym in India.','/gym-scenting-solutions');
export default function Page(){return <HotelContentHub title="Gym scenting solutions" category="Gyms & fitness" solutionPath="/industries/gyms" image="gyms-app.png" description="Choose a guide for your club, compare machines and refill costs, then send your city, floor plan and opening hours for a quote." path="/gym-scenting-solutions" pages={gymCommercialPages} clusters={gymCommercialClusters}/>;}
