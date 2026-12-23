import CatalogueCount from '@/components/CatalogueCount';
import { rupees } from '@/lib/commerce/shared';
import ArrowUpRight from './ArrowUpRight';
import {mgPages} from '@/lib/mg-pages';
import MGVisual from './MGVisual';
import {volkswagenPages} from '@/lib/volkswagen-pages';
import VolkswagenVisual from './VolkswagenVisual';
import {tataPages} from '@/lib/tata-pages';
import TataVisual from './TataVisual';
import {kiaPages} from '@/lib/kia-pages';
import KiaVisual from './KiaVisual';
import {hyundaiPages} from '@/lib/hyundai-pages';
import HyundaiVisual from './HyundaiVisual';
import {porschePages} from '@/lib/porsche-pages';
import PorscheVisual from './PorscheVisual';
import {volvoPages} from '@/lib/volvo-pages';
import VolvoVisual from './VolvoVisual';
import {lexusPages} from '@/lib/lexus-pages';
import LexusVisual from './LexusVisual';
import {landRoverPages} from '@/lib/land-rover-pages';
import LandRoverVisual from './LandRoverVisual';
import {audiPages} from '@/lib/audi-pages';
import AudiVisual from './AudiVisual';
import {bmwPages} from '@/lib/bmw-pages';
import BMWVisual from './BMWVisual';
import {mercedesPages} from '@/lib/mercedes-pages';
import MercedesVisual from './MercedesVisual';
import {toyotaPages} from '@/lib/toyota-pages';
import ToyotaVisual from './ToyotaVisual';
import {mahindraPages} from '@/lib/mahindra-pages';
import MahindraVisual from './MahindraVisual';
import {automotiveFragrancePages} from '@/lib/automotive-fragrances';
import {automotiveComparisonPages} from '@/lib/automotive-comparisons';
import {automotiveProblemPages} from '@/lib/automotive-problems';
import {automotiveTechnologyPages} from '@/lib/automotive-technology';
import {automotiveCommercialPages} from '@/lib/automotive-commercial';
import {jewelleryComparisonPages,jewelleryFragrancePages} from '@/lib/jewellery-additional';
import {automotiveGuides} from '@/lib/automotive-guides';
import {jewelleryProblemPages} from '@/lib/jewellery-problems';
import {jewelleryTechnologyPages,jewelleryTechnologySources} from '@/lib/jewellery-technology';
import {jewelleryCommercialPages} from '@/lib/jewellery-commercial';
import {jewelleryGuides,jewellerySources} from '@/lib/jewellery-guides';
import {studioFragrancePages} from '@/lib/studio-fragrances';
import {studioComparisonPages} from '@/lib/studio-comparisons';
import {studioProblemPages} from '@/lib/studio-problems';
import {studioTechnologyPages} from '@/lib/studio-technology';
import {studioCommercialPages} from '@/lib/studio-commercial';
import {studioGuides,studioSources} from '@/lib/studio-guides';
import {spaFragrancePages} from '@/lib/spa-fragrances';
import {spaComparisonPages} from '@/lib/spa-comparisons';
import {spaProblemPages} from '@/lib/spa-problems';
import {spaTechnologyPages} from '@/lib/spa-technology';
import {spaCommercialPages} from '@/lib/spa-commercial';
import {spaGuides,spaSources} from '@/lib/spa-guides';
import {clinicFragrancePages} from '@/lib/clinic-fragrances';
import {clinicComparisonPages} from '@/lib/clinic-comparisons';
import {clinicProblemPages} from '@/lib/clinic-problems';
import {clinicTechnologyPages} from '@/lib/clinic-technology';
import {clinicCommercialPages} from '@/lib/clinic-commercial';
import {clinicGuides,clinicSources} from '@/lib/clinic-guides';
import {salonFragrancePages} from '@/lib/salon-fragrances';
import {salonComparisonPages} from '@/lib/salon-comparisons';
import {salonProblemPages,salonProblemSources} from '@/lib/salon-problems';
import {salonTechnologyPages} from '@/lib/salon-technology';
import {salonCommercialPages} from '@/lib/salon-commercial';
import {salonGuides,salonSources} from '@/lib/salon-guides';
import {gymFragrancePages} from '@/lib/gym-fragrances';
import {gymComparisonPages} from '@/lib/gym-comparisons';
import {gymProblemPages} from '@/lib/gym-problems';
import {gymTechnologyPages} from '@/lib/gym-technology';
import {gymCommercialPages} from '@/lib/gym-commercial';
import {gymGuides,gymSources} from '@/lib/gym-guides';
import {hotelComparisonPages,hotelComparisonSources} from '@/lib/hotel-comparisons';
import {hotelFragrancePages} from '@/lib/hotel-fragrances';
import {hotelProblemPages,hotelProblemSources} from '@/lib/hotel-problems';
import {hotelTechnologyPages,hotelTechnologySources} from '@/lib/hotel-technology';
import DiffuserAreaCalculator from './DiffuserAreaCalculator';
import {hotelCommercialPages} from '@/lib/hotel-commercial';
import {hotelGuides,hotelSources} from '@/lib/hotel-guides';
import {guidePath} from '@/lib/guide-path';
import {comparisonGuides,comparisonSources} from '@/lib/comparison-guides';
import {hvacGuides,hvacSources} from '@/lib/hvac-guides';
import {machineGuides} from '@/lib/machine-guides';
import Link from '@/components/PageProgress';
import Image from 'next/image';
import {consolidatedHotelSlugs} from '@/lib/hotel-guide-content';
import {activeBuyerGuides as buyerGuides,activeGymEnquiries,buyerGuideSources} from '@/lib/buyer-guides';
import {products} from '@/lib/content';
import { fragranceConcepts } from '@/lib/fragrance-concepts';
import {siteOrigin} from '@/lib/site';
import {JsonLd,breadcrumbData} from './StructuredData';
import WhatsAppButton from './WhatsAppButton';
export default function BuyerGuide({guide:g}:{guide:typeof buyerGuides[number]}){
 const jewelleryComparison=jewelleryComparisonPages.find(item=>item.slug===g.slug);
 const jewelleryFragrance=jewelleryFragrancePages.find(item=>item.slug===g.slug);
 const isMG=mgPages.some(p=>p.slug===g.slug);
 const isVolkswagen=volkswagenPages.some(p=>p.slug===g.slug);
 const isTata=tataPages.some(p=>p.slug===g.slug);
 const isKia=kiaPages.some(p=>p.slug===g.slug);
 const isHyundai=hyundaiPages.some(p=>p.slug===g.slug);
 const isPorsche=porschePages.some(p=>p.slug===g.slug);
 const isVolvo=volvoPages.some(p=>p.slug===g.slug);
 const isLexus=lexusPages.some(p=>p.slug===g.slug);
 const isLandRover=landRoverPages.some(p=>p.slug===g.slug);
 const isAudi=audiPages.some(p=>p.slug===g.slug);
 const isBMW=bmwPages.some(p=>p.slug===g.slug);
 const isMercedes=mercedesPages.some(p=>p.slug===g.slug);
 const isToyota=toyotaPages.some(p=>p.slug===g.slug);
 const isMahindra=mahindraPages.some(p=>p.slug===g.slug);
 const automotiveFragrance=automotiveFragrancePages.find(p=>p.slug===g.slug);
 const automotiveComparison=automotiveComparisonPages.find(p=>p.slug===g.slug);
 const isAutomotiveProblem=automotiveProblemPages.some(p=>p.slug===g.slug);
 const isAutomotiveTechnology=automotiveTechnologyPages.some(p=>p.slug===g.slug);
 const isAutomotiveCommercial=automotiveCommercialPages.some(p=>p.slug===g.slug);
 const isAutomotiveGuide=isMG||isVolkswagen||isTata||isKia||isHyundai||isPorsche||isVolvo||isLexus||isLandRover||isAudi||isBMW||isMercedes||isToyota||isMahindra||!!automotiveFragrance||!!automotiveComparison||isAutomotiveProblem||isAutomotiveTechnology||isAutomotiveCommercial||automotiveGuides.some(item=>item.slug===g.slug);
 const isJewelleryProblem=jewelleryProblemPages.some(item=>item.slug===g.slug);
 const isJewelleryTechnology=jewelleryTechnologyPages.some(item=>item.slug===g.slug);
 const isJewelleryCommercial=jewelleryCommercialPages.some(item=>item.slug===g.slug);
 const isJewelleryGuide=!!jewelleryComparison||!!jewelleryFragrance||isJewelleryProblem||isJewelleryTechnology||isJewelleryCommercial||jewelleryGuides.some(item=>item.slug===g.slug);
 const studioFragrance=studioFragrancePages.find(item=>item.slug===g.slug);
 const studioComparison=studioComparisonPages.find(item=>item.slug===g.slug);
 const isStudioProblem=studioProblemPages.some(item=>item.slug===g.slug);
 const isStudioTechnology=studioTechnologyPages.some(item=>item.slug===g.slug);
 const isStudioCommercial=studioCommercialPages.some(item=>item.slug===g.slug);
 const isStudioGuide=!!studioFragrance||!!studioComparison||isStudioProblem||isStudioTechnology||isStudioCommercial||studioGuides.some(item=>item.slug===g.slug);
 const spaFragrance=spaFragrancePages.find(item=>item.slug===g.slug);
 const spaComparison=spaComparisonPages.find(item=>item.slug===g.slug);
 const isSpaProblem=spaProblemPages.some(item=>item.slug===g.slug);
 const isSpaTechnology=spaTechnologyPages.some(item=>item.slug===g.slug);
 const isSpaCommercial=spaCommercialPages.some(item=>item.slug===g.slug);
 const isSpaGuide=!!spaFragrance||!!spaComparison||isSpaProblem||isSpaTechnology||isSpaCommercial||spaGuides.some(item=>item.slug===g.slug);
 const clinicFragrance=clinicFragrancePages.find(item=>item.slug===g.slug);
 const clinicComparison=clinicComparisonPages.find(item=>item.slug===g.slug);
 const isClinicProblem=clinicProblemPages.some(item=>item.slug===g.slug);
 const isClinicTechnology=clinicTechnologyPages.some(item=>item.slug===g.slug);
 const isClinicCommercial=clinicCommercialPages.some(item=>item.slug===g.slug);
 const isClinicGuide=!!clinicFragrance||!!clinicComparison||isClinicProblem||isClinicTechnology||isClinicCommercial||clinicGuides.some(item=>item.slug===g.slug);
 const salonFragrance=salonFragrancePages.find(item=>item.slug===g.slug);
 const salonComparison=salonComparisonPages.find(item=>item.slug===g.slug);
 const isSalonProblem=salonProblemPages.some(item=>item.slug===g.slug);
 const isSalonTechnology=salonTechnologyPages.some(item=>item.slug===g.slug);
 const isSalonCommercial=salonCommercialPages.some(item=>item.slug===g.slug);
 const isSalonGuide=!!salonFragrance||!!salonComparison||isSalonProblem||isSalonTechnology||isSalonCommercial||salonGuides.some(item=>item.slug===g.slug);
 const gymFragrance=gymFragrancePages.find(item=>item.slug===g.slug);
 const gymComparison=gymComparisonPages.find(item=>item.slug===g.slug);
 const isGymProblem=gymProblemPages.some(item=>item.slug===g.slug);
 const isGymTechnology=gymTechnologyPages.some(item=>item.slug===g.slug);
 const isGymCommercial=gymCommercialPages.some(item=>item.slug===g.slug);
 const isGymGuide=!!gymFragrance||!!gymComparison||isGymProblem||isGymTechnology||isGymCommercial||gymGuides.some(item=>item.slug===g.slug);
 const hotelComparison=hotelComparisonPages.find(item=>item.slug===g.slug);
 const hotelFragrance=hotelFragrancePages.find(item=>item.slug===g.slug);
 const fragrance=automotiveFragrance||jewelleryFragrance||studioFragrance||spaFragrance||clinicFragrance||salonFragrance||gymFragrance||hotelFragrance;
 const fragrancePicks = (fragrance ? fragrance.conceptNames : []).flatMap(name => {
   const scent = fragranceConcepts.find(item => item.name === name);
   return scent ? [scent] : [];
 });
 const isHotelProblem=hotelProblemPages.some(item=>item.slug===g.slug);
 const isHotelTechnology=hotelTechnologyPages.some(item=>item.slug===g.slug);
 const isHotelCommercial=hotelCommercialPages.some(item=>item.slug===g.slug);
 const hotelHub=hotelComparison?'/hotel-scenting-comparisons':hotelFragrance?'/hotel-fragrance-ideas':isHotelProblem?'/hotel-scenting-problems':isHotelTechnology?'/hotel-diffuser-technology':isHotelCommercial?'/hotel-scenting-solutions':'/hotel-scenting-guides';
 const isHotelGuide=!!hotelComparison||!!hotelFragrance||isHotelProblem||isHotelTechnology||isHotelCommercial||hotelGuides.some(item=>item.slug===g.slug);
 const comparison=automotiveComparison||jewelleryComparison||studioComparison||spaComparison||clinicComparison||salonComparison||gymComparison||hotelComparison||comparisonGuides.find(item=>item.slug===g.slug);
 const isHvacGuide=hvacGuides.some(item=>item.slug===g.slug);
 const sources=isAutomotiveGuide?jewellerySources:isJewelleryTechnology?[...jewellerySources,...jewelleryTechnologySources]:isJewelleryGuide?jewellerySources:isStudioGuide?studioSources:isSpaGuide?spaSources:isClinicGuide?clinicSources:isSalonProblem?salonProblemSources:isSalonGuide?salonSources:isGymGuide?gymSources:hotelComparison||hotelFragrance?hotelComparisonSources:isHotelProblem?hotelProblemSources:isHotelTechnology?hotelTechnologySources:isHotelGuide?hotelSources:comparison?comparisonSources:isHvacGuide?hvacSources:buyerGuideSources;
 const isMachineGuide=isSalonTechnology||isGymTechnology||isGymCommercial||isHotelCommercial||machineGuides.some(item=>item.slug===g.slug);
 const p=products.find(p=>p.slug===g.product)!;
 const path=guidePath(g.slug);
 const related=consolidatedHotelSlugs.includes(g.slug) ? buyerGuides.filter(other=>other.slug!==g.slug&&consolidatedHotelSlugs.includes(other.slug)).sort((a,b)=>Number(b.product===g.product)-Number(a.product===g.product)).slice(0,3) : (jewelleryFragrance?jewelleryFragrancePages:jewelleryComparison?jewelleryComparisonPages:isMG?mgPages:isVolkswagen?volkswagenPages:isTata?tataPages:isKia?kiaPages:isHyundai?hyundaiPages:isPorsche?porschePages:isVolvo?volvoPages:isLexus?lexusPages:isLandRover?landRoverPages:isAudi?audiPages:isBMW?bmwPages:isMercedes?mercedesPages:isToyota?toyotaPages:isMahindra?mahindraPages:automotiveFragrance?automotiveFragrancePages:automotiveComparison?automotiveComparisonPages:isAutomotiveProblem?automotiveProblemPages:isAutomotiveTechnology?automotiveTechnologyPages:isAutomotiveCommercial?automotiveCommercialPages:isAutomotiveGuide?automotiveGuides:isJewelleryProblem?jewelleryProblemPages:isJewelleryTechnology?jewelleryTechnologyPages:isJewelleryCommercial?jewelleryCommercialPages:isJewelleryGuide?jewelleryGuides:studioFragrance?studioFragrancePages:studioComparison?studioComparisonPages:isStudioProblem?studioProblemPages:isStudioTechnology?studioTechnologyPages:isStudioCommercial?studioCommercialPages:isStudioGuide?studioGuides:spaFragrance?spaFragrancePages:spaComparison?spaComparisonPages:isSpaProblem?spaProblemPages:isSpaTechnology?spaTechnologyPages:isSpaCommercial?spaCommercialPages:isSpaGuide?spaGuides:clinicFragrance?clinicFragrancePages:clinicComparison?clinicComparisonPages:isClinicProblem?clinicProblemPages:isClinicTechnology?clinicTechnologyPages:isClinicCommercial?clinicCommercialPages:isClinicGuide?clinicGuides:salonFragrance?salonFragrancePages:salonComparison?salonComparisonPages:isSalonProblem?salonProblemPages:isSalonTechnology?salonTechnologyPages:isSalonCommercial?salonCommercialPages:isSalonGuide?salonGuides:gymFragrance?gymFragrancePages:gymComparison?gymComparisonPages:isGymProblem?gymProblemPages:isGymTechnology?gymTechnologyPages:isGymCommercial?activeGymEnquiries:isGymGuide?gymGuides:hotelComparison?hotelComparisonPages:hotelFragrance?hotelFragrancePages:isHotelProblem?hotelProblemPages:isHotelTechnology?hotelTechnologyPages:isHotelCommercial?hotelCommercialPages:isHotelGuide?hotelGuides:buyerGuides).filter(other=>other.slug!==g.slug&&other.product===g.product).slice(0,3);
 return <article className="wrap buyer-guide">
  <nav aria-label="Breadcrumb"><Link href={jewelleryFragrance?"/jewellery-fragrance-ideas":jewelleryComparison?"/jewellery-scenting-comparisons":isMG?"/mg-showroom-scenting":isVolkswagen?"/volkswagen-showroom-scenting":isTata?"/tata-showroom-scenting":isKia?"/kia-showroom-scenting":isHyundai?"/hyundai-showroom-scenting":isPorsche?"/porsche-showroom-scenting":isVolvo?"/volvo-showroom-scenting":isLexus?"/lexus-showroom-scenting":isLandRover?"/range-rover-showroom-scenting":isAudi?"/audi-showroom-scenting":isBMW?"/bmw-showroom-scenting":isMercedes?"/mercedes-benz-showroom-scenting":isToyota?"/toyota-showroom-scenting":isMahindra?"/mahindra-showroom-scenting":automotiveFragrance?"/automotive-fragrance-ideas":automotiveComparison?"/automotive-scenting-comparisons":isAutomotiveProblem?"/automotive-scenting-problems":isAutomotiveTechnology?"/automotive-diffuser-technology":isAutomotiveCommercial?"/automotive-scenting-solutions":isAutomotiveGuide?"/automotive-scenting-guides":isJewelleryProblem?"/jewellery-scenting-problems":isJewelleryTechnology?"/jewellery-diffuser-technology":isJewelleryCommercial?"/jewellery-scenting-solutions":isJewelleryGuide?"/jewellery-scenting-guides":studioFragrance?"/studio-fragrance-ideas":studioComparison?"/studio-scenting-comparisons":isStudioProblem?"/studio-scenting-problems":isStudioTechnology?"/studio-diffuser-technology":isStudioCommercial?"/studio-scenting-solutions":isStudioGuide?"/studio-scenting-guides":spaFragrance?"/spa-fragrance-ideas":spaComparison?"/spa-scenting-comparisons":isSpaProblem?"/spa-scenting-problems":isSpaTechnology?"/spa-diffuser-technology":isSpaCommercial?"/spa-scenting-solutions":isSpaGuide?"/spa-scenting-guides":clinicFragrance?"/clinic-fragrance-ideas":clinicComparison?"/clinic-scenting-comparisons":isClinicProblem?"/clinic-scenting-problems":isClinicTechnology?"/clinic-diffuser-technology":isClinicCommercial?"/clinic-scenting-solutions":isClinicGuide?"/clinic-scenting-guides":salonFragrance?"/salon-fragrance-ideas":salonComparison?"/salon-scenting-comparisons":isSalonProblem?"/salon-scenting-problems":isSalonTechnology?"/salon-diffuser-technology":isSalonCommercial?"/salon-scenting-solutions":isSalonGuide?"/salon-scenting-guides":gymFragrance?"/gym-fragrance-ideas":gymComparison?"/gym-scenting-comparisons":isGymProblem?"/gym-scenting-problems":isGymTechnology?"/gym-diffuser-technology":isGymCommercial?"/gym-scenting-solutions":isGymGuide?"/gym-scenting-guides":isHotelGuide?hotelHub:"/guides"}>{jewelleryFragrance?"← Jewellery fragrance ideas":jewelleryComparison?"← Jewellery comparisons":isMG?"← MG Motor dealership pages":isVolkswagen?"← Volkswagen dealership pages":isTata?"← Tata dealership pages":isKia?"← Kia dealership pages":isHyundai?"← Hyundai dealership pages":isPorsche?"← Porsche dealership pages":isVolvo?"← Volvo dealership pages":isLexus?"← Lexus dealership pages":isLandRover?"← Range Rover / Land Rover dealership pages":isAudi?"← Audi dealership pages":isBMW?"← BMW dealership pages":isMercedes?"← Mercedes-Benz dealership pages":isToyota?"← Toyota dealership pages":isMahindra?"← Mahindra dealership pages":automotiveFragrance?"← Automotive fragrance ideas":automotiveComparison?"← Automotive comparisons":isAutomotiveProblem?"← Automotive ambience & scent problems":isAutomotiveTechnology?"← Automotive diffuser technology":isAutomotiveCommercial?"← Automotive showroom solutions":isAutomotiveGuide?"← Automotive showroom guides":isJewelleryProblem?"← Jewellery ambience & scent problems":isJewelleryTechnology?"← Jewellery diffuser technology":isJewelleryCommercial?"← Jewellery showroom solutions":isJewelleryGuide?"← Jewellery showroom guides":studioFragrance?"← Studio fragrance ideas":studioComparison?"← Studio scenting comparisons":isStudioProblem?"← Studio freshness & scent problems":isStudioTechnology?"← Studio diffuser technology":isStudioCommercial?"← Studio scenting solutions":isStudioGuide?"← Studio scenting guides":spaFragrance?"← Spa fragrance ideas":spaComparison?"← Spa comparisons":isSpaProblem?"← Spa freshness & scent problems":isSpaTechnology?"← Spa diffuser technology":isSpaCommercial?"← Spa equipment & fragrance enquiries":isSpaGuide?"← Spa & med-spa education":clinicFragrance?"← Clinic fragrance ideas":clinicComparison?"← Clinic comparisons":isClinicProblem?"← Clinic reception problems":isClinicTechnology?"← Clinic diffuser technology":isClinicCommercial?"← Clinic equipment & fragrance enquiries":isClinicGuide?"← Clinic education & policy":salonFragrance?"← Salon fragrance ideas":salonComparison?"← Salon comparisons":isSalonProblem?"← Salon freshness & scent problems":isSalonTechnology?"← Salon diffuser technology":isSalonCommercial?"← Salon equipment & fragrance enquiries":isSalonGuide?"← Salon scenting guides":gymFragrance?"← Gym fragrance ideas":gymComparison?"← Gym comparisons":isGymProblem?"← Gym freshness & scent problems":isGymTechnology?"← Gym diffuser technology":isGymCommercial?"← Gym equipment & fragrance enquiries":isGymGuide?"← Gym & fitness guides":hotelComparison?"← Hotel comparisons":hotelFragrance?"← Hotel fragrance ideas":isHotelProblem?"← Hotel freshness & scent problems":isHotelTechnology?"← Hotel diffuser technology":isHotelCommercial?"← Hotel equipment & fragrance enquiries":isHotelGuide?"← Hotel scenting guides":"← All guides"}</Link></nav>
  <header><p className="eyebrow">{jewelleryFragrance?"JEWELLERY / FRAGRANCE IDEAS":jewelleryComparison?"JEWELLERY / COMPARE OPTIONS":automotiveFragrance?"AUTOMOTIVE SHOWROOMS / FRAGRANCE IDEAS":automotiveComparison?"AUTOMOTIVE SHOWROOMS / COMPARE OPTIONS":isAutomotiveProblem?"AUTOMOTIVE SHOWROOMS / PROBLEMS & NEXT STEPS":isAutomotiveGuide?"AUTOMOTIVE SHOWROOMS / EQUIPMENT & FRAGRANCE":isJewelleryProblem?"JEWELLERY SHOWROOMS / PROBLEMS & NEXT STEPS":isJewelleryTechnology?"JEWELLERY SHOWROOMS / TECHNOLOGY":isJewelleryCommercial?"JEWELLERY SHOWROOMS / ENQUIRIES":isJewelleryGuide?"JEWELLERY SHOWROOMS / EDUCATION":studioFragrance?"PILATES, YOGA & BARRE / FRAGRANCE IDEAS":studioComparison?"PILATES, YOGA & BARRE / COMPARE OPTIONS":isStudioProblem?"PILATES, YOGA & BARRE / PROBLEMS & NEXT STEPS":isStudioTechnology?"PILATES, YOGA & BARRE / TECHNOLOGY":isStudioCommercial?"PILATES, YOGA & BARRE / ENQUIRIES":isStudioGuide?"PILATES, YOGA & BARRE / EDUCATION":spaFragrance?"SPAS & MED-SPAS / FRAGRANCE IDEAS":spaComparison?"SPAS & MED-SPAS / COMPARE OPTIONS":isSpaProblem?"SPAS & MED-SPAS / PROBLEMS & NEXT STEPS":isSpaTechnology?"SPAS & MED-SPAS / TECHNOLOGY":isSpaCommercial?"SPAS & MED-SPAS / ENQUIRIES":isSpaGuide?"SPAS & MED-SPAS / EDUCATION":clinicFragrance?"CLINICS / FRAGRANCE IDEAS":clinicComparison?"CLINICS / COMPARE OPTIONS":isClinicProblem?"CLINICS / PROBLEMS & NEXT STEPS":isClinicTechnology?"CLINICS / TECHNOLOGY":isClinicCommercial?"CLINICS / ENQUIRIES":isClinicGuide?"CLINICS / NON-CLINICAL HOSPITALITY":salonFragrance?"SALONS / FRAGRANCE IDEAS":salonComparison?"SALONS / COMPARE OPTIONS":isSalonProblem?"SALONS / PROBLEMS & NEXT STEPS":isSalonTechnology?"SALONS / TECHNOLOGY":isSalonCommercial?"SALONS / ENQUIRIES":isSalonGuide?"SALONS / EDUCATION":gymFragrance?"GYMS / FRAGRANCE IDEAS":gymComparison?"GYMS / COMPARE OPTIONS":isGymProblem?"GYMS / PROBLEMS & NEXT STEPS":isGymTechnology?"GYMS & FITNESS / TECHNOLOGY":isGymCommercial?"GYMS & FITNESS / ENQUIRIES":isGymGuide?"GYMS & FITNESS / EDUCATION":hotelComparison?"HOTELS / COMPARE OPTIONS":hotelFragrance?"HOTELS / FRAGRANCE IDEAS":isHotelProblem?"HOTEL PROBLEMS / PRACTICAL NEXT STEPS":isHotelTechnology?"HOTEL DIFFUSERS / TECHNOLOGY":isHotelCommercial?"HOTEL EQUIPMENT & FRAGRANCE ENQUIRIES":isHotelGuide?"HOTEL SCENTING EDUCATION":"INDIA SCENTING BUYER GUIDE"}</p><h1>{g.title}</h1><p className="buyer-answer">{g.description}</p><p className="buyer-byline">By HUME Spaces · Published {isAutomotiveGuide||jewelleryComparison||jewelleryFragrance?"9 October 2026":isJewelleryGuide||isStudioGuide?"8 October 2026":"7 October 2026"}</p></header>
  {isMG&&<MGVisual/>}
  {isVolkswagen&&<VolkswagenVisual/>}
  {isTata&&<TataVisual/>}
  {isKia&&<KiaVisual/>}
  {isHyundai&&<HyundaiVisual/>}
  {isPorsche&&<PorscheVisual/>}
  {isVolvo&&<VolvoVisual/>}
  {isLexus&&<LexusVisual/>}
  {isLandRover&&<LandRoverVisual/>}
  {isAudi&&<AudiVisual/>}
  {isBMW&&<BMWVisual/>}
  {isMercedes&&<MercedesVisual/>}
  {isToyota&&<ToyotaVisual/>}
  {isMahindra&&<MahindraVisual/>}
  {fragrance&&<section className="hotel-fragrance-picks" aria-labelledby="fragrance-picks"><p className="eyebrow">HUME FRAGRANCE CONCEPTS</p><h2 id="fragrance-picks">{fragrance.conceptNames.length?"Explore these directions":clinicFragrance||spaFragrance||studioFragrance||jewelleryFragrance?"Review policy and fragrance availability":"Enquire about this fragrance direction"}</h2>{!fragrance.conceptNames.length&&<><p>{clinicFragrance||spaFragrance||studioFragrance||jewelleryFragrance?"No catalog concept is proposed for this unconfirmed note or policy-sensitive zone. Fragrance-free operation may be appropriate; confirm permission and any requested formulation before ordering.":"This note or style is not a confirmed HUME catalog concept. Ask about availability, samples and approved formulation."}</p><WhatsAppButton topic={g.title+": requested fragrance direction, availability and approved oil enquiry"} label="Ask about this direction"/></>}{fragrancePicks.length > 0 && <CatalogueCount category="concept" count={fragrancePicks.length} />}<div>{fragrancePicks.map(scent => {const name = scent.name; return <article key={name}><h3>{name}</h3><p>{scent.notes}</p><WhatsAppButton topic={g.title+': '+name+' availability and approved oil enquiry'} label="Ask about this fragrance"/></article>;})}</div><p className="buyer-product-note">Fragrance concepts are available for enquiry. Confirm samples, formulation and equipment compatibility.</p><Link className="text-link dark" href="/fragrance-oils">Explore all fragrances →</Link></section>}
  {isStudioGuide&&<aside className="hotel-problem-priority"><strong>Plan reception and practice rooms separately.</strong><p>Respect member preferences, preserve unscented zones and review airflow during occupied classes. Fragrance does not replace cleaning or ventilation, or establish exercise and wellbeing benefits.</p></aside>}
  {isSpaGuide&&<aside className="hotel-problem-priority"><strong>Match the plan to the actual spa zone.</strong><p>Respect guest preferences and treatment-product aromas. Keep med-spa clinical spaces excluded; steam-room, sauna and wet-area equipment suitability requires exact manufacturer approval. Fragrance-free operation is a valid choice.</p></aside>}
  {isClinicGuide&&<aside className="hotel-problem-priority"><strong>Clinic approval comes before fragrance.</strong><p>Keep examination, procedure, treatment and recovery areas outside the scenting plan. Respect fragrance-free policies and patient concerns; low intensity does not establish suitability. The equipment below is optional for an approved non-clinical hospitality zone.</p></aside>}
  {isSalonGuide&&!isSalonProblem&&<aside className="hotel-problem-priority"><strong>Keep salon ventilation and product controls in place.</strong><p>Ambient fragrance does not control treatment chemicals or prove air quality. Review product instructions, client preferences and approved dry equipment placement.</p></aside>}
  {isGymGuide&&!isGymCommercial&&!isGymProblem&&<aside className="hotel-problem-priority"><strong>Fragrance is an optional ambient choice.</strong><p>Keep cleaning, source control and ventilation in place. Review member preferences and pause unwanted scent; no workout or health benefit is promised.</p></aside>}
  {(isStudioProblem||isHotelProblem||isGymProblem||isSalonProblem)&&<aside className="hotel-problem-priority"><strong>Address the source first.</strong><p>Fragrance does not control chemical exposure or remove moisture, smoke contamination, drainage odours or ventilation problems. The product below is an optional ambient format to assess after those issues are resolved.</p></aside>}<section className="buyer-product" aria-labelledby="guide-product-title"><div className="buyer-product-image"><Image src={`/images/spaces/${p.image}`} alt={p.name} fill sizes="(max-width: 650px) 140px, 240px"/></div><div><p className="eyebrow">{isStudioGuide||isSpaGuide||isClinicGuide||isHotelProblem||isGymProblem||isSalonProblem?"OPTIONAL AMBIENT EQUIPMENT":"EXPLORE HUME SPACES EQUIPMENT"}</p><h2 id="guide-product-title">{p.name}</h2><p className="buyer-product-price">{rupees(p.price * 100)}</p><p>{p.capacity} reservoir · Listed coverage: {p.coverage}*</p><p className="buyer-product-note">A starting point for a suitable zone. Confirm approved oil, layout, GST, delivery and service scope before ordering.</p><div className="buyer-product-actions"><Link className="button outline" href={`/equipment/${p.slug}`}>Product details →</Link><WhatsAppButton topic={`${g.title}: ${p.name}`} label="Enquire on WhatsApp"/></div></div></section>
  {(g.slug==="commercial-diffuser-coverage-calculator"||g.slug==="gym-scent-machine-coverage-calculator"||g.slug==="salon-scent-machine-coverage-calculator"||g.slug==="clinic-scent-machine-coverage-calculator"||g.slug==="spa-diffuser-coverage-calculator")&&<DiffuserAreaCalculator setting={isSpaTechnology?"Approved spa":isClinicTechnology?"Approved clinic reception":isSalonTechnology?"Salon":isGymTechnology?"Gym":"Hotel"}/>}<aside className="buyer-disclosure">{isGymGuide?"Published by HUME Spaces. Equipment suggestions require zone review; no exercise, health or membership outcome is guaranteed.":isHotelGuide?"Published by HUME Spaces. Equipment suggestions are starting points for property review; no guaranteed guest, booking or revenue outcome is claimed.":"Published by HUME Spaces, which sells scenting equipment. Best means the best fit for your brief; this guide does not award rankings or claim independent product testing."}</aside>
  {comparison&&<section className="buyer-comparison" aria-labelledby="comparison-heading"><h2 id="comparison-heading">At a glance</h2><div className="buyer-table-scroll" role="region" aria-label="Format comparison" tabIndex={0}><table><thead><tr><th scope="col">Compare</th><th scope="col">{comparison.left}</th><th scope="col">{comparison.right}</th></tr></thead><tbody>{comparison.rows.map(([label,left,right])=><tr key={label}><th scope="row">{label}</th><td>{left}</td><td>{right}</td></tr>)}</tbody></table></div></section>}
{g.slug==="pilates-studio-diffuser-coverage-calculator"&&<DiffuserAreaCalculator setting="Approved studio"/>}
{g.slug==="car-showroom-diffuser-coverage-calculator"&&<DiffuserAreaCalculator setting="Approved automotive showroom"/>}
{g.slug==="jewellery-showroom-diffuser-coverage-calculator"&&<DiffuserAreaCalculator setting="Approved jewellery showroom"/>}
<nav className="buyer-contents" aria-label="On this page"><strong>In this guide</strong>{g.sections.map(([heading],i)=><a href={`#section-${i+1}`} key={heading}>{heading}</a>)}<a href="#buyer-faq">Buyer questions</a></nav>
  <div className="buyer-body">{g.sections.map(([heading,body],i)=><section id={`section-${i+1}`} key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
  <section className="buyer-checklist"><h2>Before you accept a quote</h2><ul><li>Identify the proposed zones and areas to leave unscented.</li><li>Check exact equipment specifications and approved fragrance.</li><li>Request consumption assumptions and itemised ongoing costs.</li><li>Confirm installation responsibilities and written support terms.</li></ul><Link href="/selector" className="text-link dark">Prepare your property brief →</Link></section>
  <section id="buyer-faq"><h2>Buyer questions</h2>{g.questions.map(([q,a])=><details className="simple-disclosure" key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
  <section className="buyer-sources"><h2>Sources and how to use them</h2>{isMachineGuide?<><p>Equipment figures and prices come from the HUME Spaces catalog, reviewed on 7 October 2026. Coverage is indicative; no independent coverage test or guaranteed machine count is claimed.</p><p><Link href="/compare">Compare the listed product specifications →</Link></p><p><Link href={`/equipment/${p.slug}`}>Read the featured model specifications and FAQs →</Link></p></>:<><p>Official provider pages reviewed on 7 October 2026. External sources describe general formats and their own products; they do not verify HUME specifications or replace the supplied installation manual. No independent ranking is claimed.</p>{sources.map(s=><p key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name} <ArrowUpRight /></a> — {s.summary}</p>)}</>}</section>
  <section><h2>Discuss your property with HUME Spaces</h2><p>Send your city, property type, zone area, ventilation and operating hours. Ask for a suitable equipment and approved-fragrance pairing, with all requested services itemised.</p><WhatsAppButton topic={`${g.title}: property enquiry`} label="Send your brief on WhatsApp"/></section>
  <section><h2>Related buying guides</h2><div className="buyer-related">{isGymCommercial&&<Link href="/industries/gyms">Plan scenting by gym zone →</Link>}{related.map(r=><Link key={r.slug} href={guidePath(r.slug)}>{r.title} →</Link>)}<Link href="/compare">Compare HUME Spaces products →</Link></div></section></div>
  <JsonLd data={breadcrumbData([{name:'Home',path:'/'},{name:jewelleryFragrance?'Jewellery fragrance ideas':jewelleryComparison?'Jewellery comparisons':isMG?'MG Motor dealership scenting':isVolkswagen?'Volkswagen dealership scenting':isTata?'Tata dealership scenting':isKia?'Kia dealership scenting':isHyundai?'Hyundai dealership scenting':isPorsche?'Porsche dealership scenting':isVolvo?'Volvo dealership scenting':isLexus?'Lexus dealership scenting':isLandRover?'Range Rover / Land Rover dealership scenting':isAudi?'Audi dealership scenting':isBMW?'BMW dealership scenting':isMercedes?'Mercedes-Benz dealership scenting':isToyota?'Toyota dealership scenting':isMahindra?'Mahindra dealership scenting':automotiveFragrance?'Automotive fragrance ideas':automotiveComparison?'Automotive comparisons':isAutomotiveProblem?'Automotive ambience and scent problems':isAutomotiveTechnology?'Automotive diffuser technology':isAutomotiveCommercial?'Automotive showroom solutions':isAutomotiveGuide?'Automotive showroom guides':isJewelleryProblem?'Jewellery ambience and scent problems':isJewelleryTechnology?'Jewellery diffuser technology':isJewelleryCommercial?'Jewellery showroom solutions':isJewelleryGuide?'Jewellery showroom guides':studioFragrance?'Studio fragrance ideas':studioComparison?'Studio scenting comparisons':isStudioProblem?'Studio freshness and scent problems':isStudioTechnology?'Studio diffuser technology':isStudioCommercial?'Studio scenting solutions':isStudioGuide?'Studio scenting guides':spaFragrance?'Spa fragrance ideas':spaComparison?'Spa comparisons':isSpaProblem?'Spa freshness and scent problems':isSpaTechnology?'Spa diffuser technology':isSpaCommercial?'Spa scenting enquiries':isSpaGuide?'Spa and med-spa education':clinicFragrance?'Clinic fragrance ideas':clinicComparison?'Clinic comparisons':isClinicProblem?'Clinic reception problems':isClinicTechnology?'Clinic diffuser technology':isClinicCommercial?'Clinic scenting enquiries':isClinicGuide?'Clinic education and policy':salonFragrance?'Salon fragrance ideas':salonComparison?'Salon comparisons':isSalonProblem?'Salon freshness and scent problems':isSalonTechnology?'Salon diffuser technology':isSalonCommercial?'Salon scenting solutions':isSalonGuide?'Salon scenting guides':gymFragrance?'Gym fragrance ideas':gymComparison?'Gym comparisons':isGymProblem?'Gym freshness and scent problems':isGymTechnology?'Gym diffuser technology':isGymCommercial?'Gym scenting solutions':isGymGuide?'Gym and fitness guides':hotelComparison?'Hotel comparisons':hotelFragrance?'Hotel fragrance ideas':isHotelProblem?'Hotel freshness and scent problems':isHotelTechnology?'Hotel diffuser technology':isHotelCommercial?'Hotel scenting solutions':isHotelGuide?'Hotel scenting guides':'Guides',path:jewelleryFragrance?'/jewellery-fragrance-ideas':jewelleryComparison?'/jewellery-scenting-comparisons':isMG?'/mg-showroom-scenting':isVolkswagen?'/volkswagen-showroom-scenting':isTata?'/tata-showroom-scenting':isKia?'/kia-showroom-scenting':isHyundai?'/hyundai-showroom-scenting':isPorsche?'/porsche-showroom-scenting':isVolvo?'/volvo-showroom-scenting':isLexus?'/lexus-showroom-scenting':isLandRover?'/range-rover-showroom-scenting':isAudi?'/audi-showroom-scenting':isBMW?'/bmw-showroom-scenting':isMercedes?'/mercedes-benz-showroom-scenting':isToyota?'/toyota-showroom-scenting':isMahindra?'/mahindra-showroom-scenting':automotiveFragrance?'/automotive-fragrance-ideas':automotiveComparison?'/automotive-scenting-comparisons':isAutomotiveProblem?'/automotive-scenting-problems':isAutomotiveTechnology?'/automotive-diffuser-technology':isAutomotiveCommercial?'/automotive-scenting-solutions':isAutomotiveGuide?'/automotive-scenting-guides':isJewelleryProblem?'/jewellery-scenting-problems':isJewelleryTechnology?'/jewellery-diffuser-technology':isJewelleryCommercial?'/jewellery-scenting-solutions':isJewelleryGuide?'/jewellery-scenting-guides':studioFragrance?'/studio-fragrance-ideas':studioComparison?'/studio-scenting-comparisons':isStudioProblem?'/studio-scenting-problems':isStudioTechnology?'/studio-diffuser-technology':isStudioCommercial?'/studio-scenting-solutions':isStudioGuide?'/studio-scenting-guides':spaFragrance?'/spa-fragrance-ideas':spaComparison?'/spa-scenting-comparisons':isSpaProblem?'/spa-scenting-problems':isSpaTechnology?'/spa-diffuser-technology':isSpaCommercial?'/spa-scenting-solutions':isSpaGuide?'/spa-scenting-guides':clinicFragrance?'/clinic-fragrance-ideas':clinicComparison?'/clinic-scenting-comparisons':isClinicProblem?'/clinic-scenting-problems':isClinicTechnology?'/clinic-diffuser-technology':isClinicCommercial?'/clinic-scenting-solutions':isClinicGuide?'/clinic-scenting-guides':salonFragrance?'/salon-fragrance-ideas':salonComparison?'/salon-scenting-comparisons':isSalonProblem?'/salon-scenting-problems':isSalonTechnology?'/salon-diffuser-technology':isSalonCommercial?'/salon-scenting-solutions':isSalonGuide?'/salon-scenting-guides':gymFragrance?'/gym-fragrance-ideas':gymComparison?'/gym-scenting-comparisons':isGymProblem?'/gym-scenting-problems':isGymTechnology?'/gym-diffuser-technology':isGymCommercial?'/gym-scenting-solutions':isGymGuide?'/gym-scenting-guides':isHotelGuide?hotelHub:'/guides'},{name:g.title,path}])}/>
  <JsonLd data={{'@context':'https://schema.org','@type':'Article',headline:g.title,description:g.description,datePublished:isAutomotiveGuide||jewelleryComparison||jewelleryFragrance?'2026-10-09':isJewelleryGuide||isStudioGuide?'2026-10-08':'2026-10-07',author:{'@type':'Organization',name:'HUME Spaces'},publisher:{'@type':'Organization',name:'HUME Spaces'},...(siteOrigin()?{mainEntityOfPage:siteOrigin()+path,image:siteOrigin()+`/images/spaces/${p.image}`}:{})}}/>
  <JsonLd data={{'@context':'https://schema.org','@type':'FAQPage',mainEntity:g.questions.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}}/>
 </article>;
}
