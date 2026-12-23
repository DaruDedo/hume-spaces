import { guideRedirects } from './guide-redirects';
import { consolidateGymGuide } from './gym-guide-content';
import { consolidateHotelGuide } from './hotel-guide-content';
import {mgPages} from './mg-pages';
import {volkswagenPages} from './volkswagen-pages';
import {tataPages} from './tata-pages';
import {kiaPages} from './kia-pages';
import {hyundaiPages} from './hyundai-pages';
import {porschePages} from './porsche-pages';
import {volvoPages} from './volvo-pages';
import {lexusPages} from './lexus-pages';
import {landRoverPages} from './land-rover-pages';
import {audiPages} from './audi-pages';
import {bmwPages} from './bmw-pages';
import {mercedesPages} from './mercedes-pages';
import {toyotaPages} from './toyota-pages';
import {mahindraPages} from './mahindra-pages';
import {automotiveFragrancePages} from './automotive-fragrances';
import {automotiveComparisonPages} from './automotive-comparisons';
import {automotiveProblemPages} from './automotive-problems';
import {automotiveTechnologyPages} from './automotive-technology';
import {automotiveCommercialPages} from './automotive-commercial';
import {jewelleryComparisonPages,jewelleryFragrancePages} from './jewellery-additional';
import {automotiveGuides} from './automotive-guides';
import {jewelleryProblemPages} from './jewellery-problems';
import {jewelleryTechnologyPages} from './jewellery-technology';
import {jewelleryCommercialPages} from './jewellery-commercial';
import {jewelleryGuides} from './jewellery-guides';
import {studioFragrancePages} from './studio-fragrances';
import {studioComparisonPages} from './studio-comparisons';
import {studioProblemPages} from './studio-problems';
import {studioTechnologyPages} from './studio-technology';
import {studioCommercialPages} from './studio-commercial';
import {studioGuides} from './studio-guides';
import {spaFragrancePages} from './spa-fragrances';
import {spaComparisonPages} from './spa-comparisons';
import {spaProblemPages} from './spa-problems';
import {spaTechnologyPages} from './spa-technology';
import {spaCommercialPages} from './spa-commercial';
import {spaGuides} from './spa-guides';
import {clinicFragrancePages} from './clinic-fragrances';
import {clinicComparisonPages} from './clinic-comparisons';
import {clinicProblemPages} from './clinic-problems';
import {clinicTechnologyPages} from './clinic-technology';
import {clinicCommercialPages} from './clinic-commercial';
import {clinicGuides} from './clinic-guides';
import {salonFragrancePages} from './salon-fragrances';
import {salonComparisonPages} from './salon-comparisons';
import {salonProblemPages} from './salon-problems';
import {salonTechnologyPages} from './salon-technology';
import {salonCommercialPages} from './salon-commercial';
import {salonGuides} from './salon-guides';
import {gymFragrancePages} from './gym-fragrances';
import {gymComparisonPages} from './gym-comparisons';
import {gymProblemPages} from './gym-problems';
import {gymTechnologyPages} from './gym-technology';
import {gymCommercialPages} from './gym-commercial';
import {gymGuides} from './gym-guides';
import {hotelComparisonPages} from './hotel-comparisons';
import {hotelFragrancePages} from './hotel-fragrances';
import {hotelProblemPages} from './hotel-problems';
import {hotelTechnologyPages} from './hotel-technology';
import {hotelCommercialPages} from './hotel-commercial';
import {hotelGuides} from './hotel-guides';
import {comparisonGuides} from './comparison-guides';
import {hvacGuides} from './hvac-guides';
import {machineGuides} from './machine-guides';
export const buyerGuideSources=[
 {name:'Initial India — Signature Scenting',url:'https://www.initial.com/in/hygiene-services/air-hygiene/signature-scenting',summary:'Describes a signature-scent device and fragrance options for commercial settings.'},
 {name:'Aerocide — HVAC scenting',url:'https://www.aerocide.in/',summary:'Describes cold-air diffusion and fragrance distribution through HVAC ducts.'},
 {name:'Signature Aromas — Scent marketing',url:'https://signaturearomas.in/',summary:'Describes fragrance oils, scent machines and signature-fragrance development.'}
];
type Section=[string,string];
function guide(slug:string,title:string,description:string,product:string,sections:Section[],questions:Section[]){return {slug,title,description,product,sections,questions};}
export const buyerGuides=[...mgPages,...volkswagenPages,...tataPages,...kiaPages,...hyundaiPages,...porschePages,...volvoPages,...lexusPages,...landRoverPages,...audiPages,...bmwPages,...mercedesPages,...toyotaPages,...mahindraPages,...automotiveFragrancePages,...automotiveComparisonPages,...automotiveProblemPages,...automotiveTechnologyPages,...automotiveCommercialPages,
 ...jewelleryComparisonPages, ...jewelleryFragrancePages,
 ...automotiveGuides,
 ...jewelleryProblemPages,
 ...jewelleryTechnologyPages,
 ...jewelleryCommercialPages,
 ...jewelleryGuides,
 ...studioFragrancePages,
 ...studioComparisonPages,
 ...studioProblemPages,
 ...studioTechnologyPages,
 ...studioCommercialPages,
 ...studioGuides,
...spaFragrancePages,
...spaComparisonPages,
...spaProblemPages,
...spaTechnologyPages,
...spaCommercialPages,
...spaGuides,
...clinicFragrancePages,
...clinicComparisonPages,
...clinicProblemPages,
...clinicTechnologyPages,
...clinicCommercialPages,
...clinicGuides,
...salonFragrancePages,
...salonComparisonPages,
...salonProblemPages,
...salonTechnologyPages.filter(g=>g.slug!=='how-fragrance-oil-atomization-works'),
...salonCommercialPages,
...salonGuides,
...gymFragrancePages,
...gymComparisonPages,
...gymProblemPages,
...gymTechnologyPages.filter(g=>!gymComparisonPages.some(c=>c.slug===g.slug)),
...gymCommercialPages,
...gymGuides,
...hotelComparisonPages,
...hotelFragrancePages.filter(g=>!gymFragrancePages.some(f=>f.slug===g.slug)),
...hotelProblemPages,
...hotelTechnologyPages.filter(g=>!gymTechnologyPages.some(t=>t.slug===g.slug)),
...hotelCommercialPages,
...hotelGuides,
...comparisonGuides.filter(g=>!hotelComparisonPages.some(h=>h.slug===g.slug)),
...hvacGuides,
...machineGuides,
guide('best-scent-marketing-companies-india','Best Scent Marketing Companies in India: Complete Buyer’s Guide','The best scent marketing company for your business is the one that can document a suitable fragrance, equipment plan, refill costs and support for your actual site. Compare proposals rather than unverified rankings.','800ml-commercial-diffuser',[
['Build a shortlist by scope','Separate equipment suppliers, managed scenting services and custom-fragrance developers. Initial India describes signature scenting; Aerocide describes HVAC scenting; Signature Aromas describes oils, machines and fragrance development. These are examples from their official websites, not a ranked or independently tested list. HUME Spaces offers a priced equipment catalog and fragrance discovery; confirm any additional service scope in a quote.'],
['Compare the same property brief','Send every supplier the same city, floor plan, zone sizes, ceiling heights, ventilation schedule and operating hours. A reception with frequent open doors needs a different plan from a closed meeting room. Ask each company to identify equipment locations, excluded areas and the assumptions behind coverage.'],
['Evaluate total ownership cost','Compare equipment, approved oil, expected consumption, delivery, installation and support separately. Calculate twelve-month cost using written consumption assumptions. A cheaper diffuser can cost more to run if refill prices or service charges are omitted. Ask what happens if the trial intensity is unsuitable.'],
['Make a decision using evidence','Score site suitability, refill transparency, service availability and documented terms before price. Request a pilot where available and record feedback from staff and guests. Verify references directly with permission; marketing claims alone do not establish reliability or an all-India service network.']
],[['Which company is number one in India?','There is no verified universal ranking in this guide. The right supplier depends on property type, geography, service requirements and the evidence in its proposal.'],['What should a scenting quotation include?','Equipment model, approved fragrance, zone plan, cost assumptions, taxes, delivery, installation scope, refill supply and written support terms.'],['What does HUME Spaces offer?','HUME Spaces lists commercial diffusers, an HVAC format, personal-space diffusers and fragrance concepts. Contact the team to confirm stock, oil pairing and the scope available in your city.']]),
guide('choose-best-scent-marketing-company-india','How to Choose the Best Scent Marketing Company in India','Choose a scent marketing company by checking site suitability, fragrance approval, refill economics and written support terms before comparing headline prices.','hume-commercial-scent-machine-pro',[
['Start with a one-page brief','Write down the spaces to scent, the spaces to leave unscented, floor area, ceiling height and working hours. Include your city and whether the site has split AC or ducted air. This turns a vague enquiry into proposals that can be compared.'],['Ask for a controlled pilot','Define a trial zone, a responsible staff member and an acceptable intensity before rollout. Record feedback at the entrance and inside the space at different times. Ask who adjusts the settings and whether pilot fees are credited against a purchase.'],['Check the supplier’s operating plan','Ask for refill availability, ordering lead time, servicing responsibilities and escalation contacts. Confirm whether the supplier supports your city itself or uses a partner. Require a written warranty with exclusions rather than a verbal promise.'],['Use a proposal scorecard','Score zone fit, approved oil information, running-cost clarity, support and contract terms. Reject unexplained coverage guarantees. Keep the final scope attached to the order so a model substitution or change in oil is reviewed before delivery.']
],[['Should I select the lowest quote?','Compare total cost and documented suitability first. A lower hardware price does not establish lower running costs.'],['Do I need a site visit?','A site or technical review is especially useful for complex layouts and HVAC connections. Confirm availability and charges.'],['What should I send HUME Spaces?','Send your city, area, floor plan, operating hours and preferred fragrance notes through WhatsApp for an equipment enquiry.']]),
guide('best-commercial-scenting-companies-india','Best Commercial Scenting Companies in India for Businesses','A commercial scenting supplier should match the equipment to each business zone and explain fragrance consumption, controls and support. One model is rarely a complete plan for every room.','800ml-commercial-diffuser',[
['Plan by business zone','List reception, customer lounge, corridors and enclosed rooms separately. Mark doors, extraction and air-conditioning routes. Specify areas where fragrance is unwanted; do not assume scent reaches through closed partitions.'],['Choose an operating model','Compare equipment ownership with a managed-service proposal if offered. Ownership needs an internal refill and settings process. A service agreement should state visit frequency, consumables, fault response and how additional zones are charged.'],['Review staff and visitor feedback','Start at a restrained setting and gather feedback from people who remain in the space all day. Agree on how the intensity will be reduced or paused. Fragrance does not replace cleaning or ventilation.'],['Standardise across locations','Keep an approved model, oil formula, schedule and refill procedure for each branch. Ask how supplier substitutions are approved. Multi-location consistency requires a repeatable operating plan, not simply identical machines.']
],[['Can one diffuser cover a whole business?','Separate rooms, airflow and ceiling height can require separate equipment or zoning. Review the actual layout.'],['Is a managed subscription required?','No. Equipment purchase and managed services are different options; confirm what the supplier actually offers.'],['Which HUME product is a starting point?','The 800ml Commercial Diffuser is listed at ₹8,700 with indicative coverage up to 2,000 sq ft; actual zone suitability needs review.']]),
guide('best-hotel-scenting-companies-india','Best Hotel Scenting Companies in India','Compare hotel scenting companies on lobby zoning, guest feedback, approved fragrance supply and maintenance responsibilities. Keep guest rooms, dining areas and spa reception as separate decisions.','hume-pro-commercial-tower',[
['Create a hotel zone map','Begin with lobby and reception. Note entrance airflow, lift access, corridor connections and nearby restaurants. A lobby proposal does not automatically include guest rooms or food-service areas.'],['Evaluate fragrance in context','Test candidate fragrances with reception staff and management at a low intensity. Consider cleaning products and the transition from outdoors. Preserve unscented options and a clear process for responding to guest feedback.'],['Protect daily operations','Ask who refills machines, how settings are locked or controlled and when maintenance occurs. Check refill storage, ordering lead times and replacement procedures so the reception team is not left to improvise.'],['Compare a hotel-specific quote','Request equipment by zone, operating schedules and assumptions for oil consumption. Confirm installation scope and service coverage for the hotel’s city. Ask for relevant references without treating logos or testimonials as independently verified proof.']
],[['Should hotel guest rooms use the lobby system?','Review guest rooms separately; preferences, ventilation and room occupancy differ from the lobby.'],['Is a tower suitable for a hotel lobby?','A tower can be considered for a suitable local zone. The HUME tower lists up to 1,500 sq ft, subject to layout and airflow.'],['Does fragrance improve hotel ratings?','This guide makes no guaranteed rating, booking or revenue claim. Evaluate guest feedback during a trial.']]),
guide('best-commercial-aroma-diffuser-companies-india','Best Commercial Aroma Diffuser Companies in India','Compare commercial aroma diffuser companies by verified model specifications, approved refills, controls and after-sales terms. Reservoir capacity and coverage are different measurements.','hume-commercial-scent-machine-pro',[
['Read the model specification','Check reservoir size, indicative coverage, power requirements, controls and placement instructions for the exact model. Ask for a manual before purchase. A larger bottle does not establish stronger output or more even distribution.'],['Compare equipment formats','Standalone diffusers suit local-zone planning; towers place equipment within the interior; HVAC formats require duct review. Reed diffusers are a separate passive format. Compare these formats by installation conditions rather than appearance alone.'],['Check refill compatibility','Ask which oils are approved, available pack sizes and refill instructions. Do not substitute perfume or reed liquid into a machine based on smell alone. Confirm whether the quoted price includes any fragrance.'],['Verify support before payment','Obtain delivery charges, warranty terms, return conditions and support responsibilities in writing. Ask whether consumables and replacement parts are available for the exact model and how faults are reported.']
],[['Does 800ml mean twice the coverage of 400ml?','No. Capacity measures reservoir volume; coverage also depends on output, layout and airflow.'],['Are oil costs included in machine prices?','Confirm the quote. Listed HUME prices are equipment prices; inclusions, GST and delivery require confirmation.'],['Where can I compare HUME diffusers?','Use the product comparison page to compare prices, capacity and indicative coverage, then enquire about the exact model.']]),
guide('best-hvac-scenting-companies-india','Best HVAC Scenting Companies in India','Choose an HVAC scenting company that reviews air-handler layout, duct zoning and operating schedules before proposing equipment. Central AC alone does not prove compatibility.','hume-hvac-scenting-system',[
['Share the HVAC information','Provide air-handler locations, duct drawings, supplied zones and operating hours. Include building-management restrictions and areas that must stay unscented. A floor-area figure cannot replace this information.'],['Confirm distribution boundaries','Ask where fragrance enters the system, which spaces receive that air and whether return air crosses into other zones. Discuss separate air handlers individually. Avoid proposals that assume every ducted space should be scented.'],['Coordinate the installation','Agree who approves the connection, performs installation and checks the system afterward. Confirm access for refills and maintenance. Do not connect equipment before the supplied instructions and building permissions are reviewed.'],['Assess the supplier’s HVAC scope','Aerocide’s official website describes HVAC diffusion. Compare any supplier’s specific technical proposal and support scope rather than relying on category claims. HUME lists an HVAC format at ₹12,000; installation and compatibility must be confirmed separately.']
],[['Will an HVAC diffuser work with split AC?','Do not assume so. A duct-connected format requires review of the actual air-distribution system.'],['Does 5,000 sq ft guarantee whole-building coverage?','No. It is an indicative listed figure, not a guarantee of multi-zone distribution.'],['Is installation included in the HUME HVAC price?','Installation availability, responsibility and charges require a written quote.']]),
guide('best-signature-scent-companies-india','Best Signature Scent Companies in India','Compare signature scent companies by creative process, sampling, formula rights, repeat supply and diffusion compatibility. A chosen catalog fragrance is different from a commissioned exclusive formula.','hume-pro-commercial-tower',[
['Define the brand brief','Describe brand personality, audience, setting and scents to avoid. Give examples of materials and experiences rather than asking for a generic luxury smell. Decide whether you need an existing fragrance or a new formula.'],['Agree on sampling milestones','Ask how many initial options and revision rounds are included. Evaluate samples both directly and in the intended diffuser at a restrained setting. Require a clear approval process before ordering a larger batch.'],['Clarify exclusivity and ownership','Ask whether exclusivity covers a formula, a region or a business category and for how long. Confirm ownership, licensing, minimum orders and what happens if you change suppliers. Do not infer exclusivity from the phrase signature scent.'],['Confirm ongoing reproduction','Request a documented reorder process, lead times and change notification for ingredients or formula. Signature Aromas describes fragrance development on its official site; verify its exact commercial terms. HUME’s current fragrance library can support discovery, while bespoke development is subject to confirmation.']
],[['Can HUME create an exclusive fragrance?','Bespoke development, formula rights and exclusivity are not confirmed offers on this website. Enquire before assuming availability.'],['Can an existing fragrance become a brand scent?','A brand can choose a consistent catalog fragrance, but that does not make the formula exclusive.'],['Should a sample be tested in a diffuser?','Yes, request an evaluation using the intended approved diffusion format before final approval.']]),
guide('best-olfactory-branding-companies-india','Best Olfactory Branding Companies in India','Olfactory branding connects a consistent fragrance experience to a brand identity. Evaluate companies on brand interpretation, touchpoint planning, formula terms and practical rollout.','800ml-commercial-diffuser',[
['Connect fragrance to identity','Start with brand values and the audience’s experience of the space. Write a brief that explains what the fragrance should communicate. A descriptive brand brief is more useful than choosing notes solely because they are fashionable.'],['Choose the touchpoints','Map reception, retail and selected customer areas. Packaging fragrance and body fragrance are different use cases from ambient diffusion and need separate formulation decisions. Avoid assuming one liquid is suitable for every touchpoint.'],['Plan consistent execution','Specify approved fragrance, intensity, schedules and refill handling for each location. Train the people responsible for daily operation. Consistency depends on the operating process as well as the formula.'],['Measure the experience','Use staff and customer feedback, complaints and operational consistency as practical measures. Establish a baseline before rollout. This guide does not promise improved sales, memory or loyalty from fragrance alone.']
],[['Is olfactory branding the same as scent marketing?','They overlap. Olfactory branding emphasises identity and consistency; scent marketing can also describe ambient use in a commercial setting.'],['Does branding require a custom formula?','Not always. An existing fragrance may support a consistent experience, but exclusivity requires a separate agreement.'],['Where does HUME equipment fit?','HUME equipment can be considered for delivering an approved fragrance in suitable zones; brand strategy and bespoke formula services need confirmation.']]),
guide('best-fragrance-solution-companies-hotels-india','Best Fragrance Solution Companies for Hotels in India','A hotel fragrance solution should address fragrance selection, approved diffusion, refill supply and guest-sensitive operating rules. Compare the complete scope rather than just the scent sample.','800ml-commercial-diffuser',[
['Separate fragrance from delivery','A pleasant sample does not establish that the oil is approved for a machine. Ask the supplier to specify fragrance formula, equipment pairing and operating intensity as one proposal.'],['Consider the hotel’s existing aromas','Map food, cleaning products and spa treatments before selecting notes. Keep dining and preparation zones outside a general lobby scent plan. Decide how the chosen fragrance will transition between guest areas.'],['Make replenishment predictable','Request bottle sizes, reorder lead times, storage instructions and consumption assumptions. Assign a staff owner for inventory and settings. Confirm that replacement oils remain compatible with the selected model.'],['Review scope at every property','A resort entrance, city-hotel lobby and enclosed guest floor need different decisions. Ask suppliers to explain differences in zoning and operation instead of copying a specification across every hotel.']
],[['Which notes should a hotel choose?','Choose through contextual sampling and feedback; there is no universally best hotel fragrance.'],['Can hotel oils be used in any diffuser?','No. Confirm the approved oil-model pairing and instructions.'],['What should a hotel send HUME?','Share lobby area, ceiling height, ventilation, city and operating hours, plus preferred notes and excluded areas.']]),
guide('best-scent-marketing-companies-retail-india','Best Scent Marketing Companies for Retail Stores in India','Retail scenting companies should account for entrance airflow, merchandise, customer movement and staff exposure. Choose a controllable zone plan with transparent refill costs.','hume-pro-commercial-tower',[
['Study the store layout','Identify entrances, display areas, checkout and customer lounges. Frequent open doors change how fragrance behaves. Keep food, fragrance merchandise and scent-sensitive products in mind before selecting a diffuser position.'],['Run a trading-hours pilot','Evaluate the plan during busy and quiet periods. Gather feedback from staff who work full shifts as well as customers. Check whether the fragrance conflicts with the store’s own products.'],['Match the brand experience','Use a scent brief based on store identity and shopper expectations. A restrained experience may be preferable to a strong one. Approve settings and responsibilities rather than leaving the intensity to whoever opens the store.'],['Scale with a branch playbook','Document model, oil, schedule and refill process by store format. Small boutiques and large showrooms should not inherit the same coverage assumptions. Confirm service availability for each branch city.']
],[['Will scenting increase retail sales?','No guaranteed sales improvement is claimed here. Test customer feedback and operations before investing in rollout.'],['Where should a store place a tower?','Review airflow, circulation and refill access using the supplier’s instructions.'],['Can scenting be used near food retail?','Review food and fragrance boundaries separately; avoid food preparation and storage zones in a general ambient proposal.']]),
guide('best-commercial-fragrance-companies-gyms-india','Best Commercial Fragrance Companies for Gyms in India','Choose gym fragrance suppliers that understand ventilation, member preferences and zoned operation. Fragrance complements a clean space and does not remove the need for cleaning or fresh air.','hume-commercial-scent-machine-pro',[
['Fix the environment first','Review cleaning, ventilation and sources of unwanted odours before scenting. A fragrance proposal should not be treated as disinfection, air purification or an odour-removal system without specific evidence.'],['Separate activity areas','Consider reception, studio entrances and open workout floors independently. Changing rooms and enclosed studios need their own ventilation review. Account for members exercising intensely and staff present all day.'],['Set a restrained schedule','Align operation with occupancy and ventilation hours. Start low and make it easy to pause or adjust fragrance if members object. Keep unscented choices where feasible.'],['Compare consumption honestly','Ask for estimated usage based on your opening hours and selected settings. A gym open for long days may need more frequent refills than a shorter-hours office. Confirm consumable prices and supply lead times.']
],[['Does a diffuser eliminate gym odours?','No odour-elimination claim is made for HUME diffusers. Cleaning and ventilation remain necessary.'],['Is strong fragrance better for a gym?','Not necessarily. Use restrained settings and collect member and staff feedback.'],['Will the 400ml refill last a month in my gym?','The model is described as up to a month between refills, but actual usage depends on output and operating hours.']]),
guide('best-scenting-solution-companies-luxury-brands-india','Best Scenting Solution Companies for Luxury Brands in India','Luxury-brand scenting requires controlled intensity, visual fit, consistent fragrance supply and clear formula rights. Evaluate delivery quality rather than equating a higher price with a better experience.','hume-pro-commercial-tower',[
['Define a precise sensory brief','Describe materials, service style and the atmosphere you want. Specify notes and intensity to avoid. The objective is an appropriate experience for the brand’s audience, not a generic claim of luxury.'],['Review the equipment in the interior','Consider visibility, finish, power access and customer circulation. If hidden equipment is preferred, check the installation conditions rather than assuming any diffuser can be concealed. Refilling must remain practical.'],['Protect fragrance consistency','Document approved formula, reorder lead time and change controls. If exclusivity matters, request contractual scope and ownership terms. A premium label alone does not establish an exclusive fragrance.'],['Keep rollout controlled','Approve a pilot, then train staff on intensity and refill handling. Define how complaints and equipment changes are managed across locations. Review the experience periodically instead of increasing output by default.']
],[['Does a luxury brand need an HVAC system?','Only if the actual duct layout and zones support it. A standalone format may suit a local reception or showroom.'],['Is HUME’s tower suitable for boutiques?','It can be considered for appropriate zones; listed coverage and visual fit need review.'],['Can a supplier promise brand loyalty from scent?','Treat such claims critically. This guide does not guarantee loyalty or revenue outcomes.']]),
guide('complete-commercial-scenting-solutions-india','Who Provides Complete Commercial Scenting Solutions in India?','A complete commercial scenting solution combines zone planning, fragrance pairing, equipment, installation responsibilities, refill supply and support. Confirm each component in writing because providers use the term differently.','hume-hvac-scenting-system',[
['Define what complete means','List site review, equipment supply, fragrance approval, installation, staff training, refill logistics and support as separate deliverables. Identify which are included and which require another contractor.'],['Research providers by stated scope','Initial India describes signature scenting, Aerocide describes HVAC scenting, and Signature Aromas describes machines, oils and fragrance development. Their official pages establish stated categories, not the exact scope, price or support available for your location. Request an itemised proposal.'],['Assign responsibilities','Record who handles power, mounting, HVAC permission, settings and refill inventory. Agree on fault escalation and replacement processes. An equipment seller may supply hardware without managing the property’s scenting programme.'],['Check HUME’s current scope','HUME Spaces provides equipment discovery with listed prices and fragrance concepts. Use the catalog to start a discussion; installation, managed refills, bespoke formulas and service commitments must be confirmed. Do not infer a complete managed-service contract from buying a diffuser.']
],[['Does complete include monthly refills?','Only if the written proposal explicitly includes the consumables, quantity and delivery or servicing arrangement.'],['Does HUME offer a managed contract?','A managed contract is not a confirmed public offer; enquire about the scope available for your property.'],['What is the first step?','Send a zone brief and request an itemised proposal with responsibilities and ongoing costs.']]),
guide('create-signature-scent-brand-india','Who Can Create a Signature Scent for a Brand in India?','A fragrance developer or scent-branding provider can create a signature scent when it offers a documented formulation process. Confirm sampling, revisions, compatibility, minimum orders and formula rights before commissioning.','800ml-commercial-diffuser',[
['Identify development capability','Ask whether the company creates formulas itself, works with a perfumer or selects from an existing library. Signature Aromas describes fragrance development on its official website. Verify the exact service, creative process and rights offered for your project.'],['Write the creative brief','Explain your brand, audience, space and intended diffusion format. Specify excluded notes and the desired intensity. Include practical constraints such as operating hours and whether the scent is only for ambient use.'],['Agree the development contract','Document sampling fees, number of revisions, approval milestones and minimum production orders. Separate formulation fees from oil supply and equipment. Clarify ownership, exclusivity and any licence renewal terms.'],['Validate before rollout','Evaluate the final approved formula in the intended machine and setting. Establish reordering and formula-change procedures. HUME can support fragrance discovery and equipment enquiry; custom-development availability must be confirmed before commissioning.']
],[['Who owns a commissioned fragrance?','Ownership depends on the contract. Paying a development fee does not automatically transfer formula rights.'],['Can I commission a scent through HUME?','Enquire first; bespoke development and exclusivity have not been confirmed as standard HUME services.'],['Can a signature scent be used in body perfume too?','Different applications need separately approved formulas and requirements; do not assume an ambient oil is a body product.']]),
guide('commercial-scenting-company-vs-diffuser-seller','Commercial Scenting Company vs Diffuser Seller: What Should Businesses Choose?','Choose a diffuser seller when you can manage fragrance, placement and refills internally. Consider a broader scenting provider when you need documented zoning, coordinated installation or ongoing operating support.','hume-commercial-scent-machine-pro',[
['Understand an equipment purchase','A hardware quote normally centres on the model and its terms. The business still needs an approved refill, placement plan and responsible operator unless the quote includes those services. Confirm inclusions rather than relying on the seller’s category name.'],['Understand a service proposal','A scenting-service proposal may include planning, equipment, fragrance and replenishment. Check the actual contract for visit frequency, faults, consumable limits and extra charges. A company calling itself full-service does not establish those commitments.'],['Compare control and commitment','Ownership may offer direct control but requires internal work. A managed arrangement may add recurring fees and contract conditions. Compare twelve-month costs, cancellation terms and who owns the equipment at the end.'],['Choose based on the property','A small reception may suit an equipment enquiry with clear instructions. Multiple properties or ducted zones may need more coordination. Start with HUME’s priced catalog and ask which additional services are available before choosing your purchasing model.']
],[['Is a scenting company always better?','No. Compare the scope you need with the scope supplied, its evidence and total cost.'],['Should a small business buy equipment?','It can be an option if suitable placement, approved refills and operation can be managed internally.'],['How can I compare quotes fairly?','Use the same zone brief and itemise equipment, oil, installation, support and contract costs in both proposals.']])
];

export const activeBuyerGuides = buyerGuides.filter(guide => !guideRedirects[guide.slug]).map(consolidateHotelGuide).map(consolidateGymGuide);

const gymEnquirySlugs = new Set(gymCommercialPages.map(page => page.slug));
export const activeGymEnquiries = activeBuyerGuides.filter(guide => gymEnquirySlugs.has(guide.slug));
