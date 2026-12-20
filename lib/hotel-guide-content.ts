type Section = [string, string];
type Guide = { slug: string; title: string; description: string; sections: Section[]; questions: Section[] };
type Content = { title: string; description: string; sections: Section[] };

const content: Record<string, Content> = {
  'complete-hotel-fragrance-solutions-guide': {
    title: 'Hotel Scenting Guide: Planning, Equipment and Fragrance',
    description: 'Plan hotel scenting around occupied zones, guest preferences, suitable equipment and a realistic refill and support routine.',
    sections: [
      ['Start with the hotel floor plan', 'Identify the arrival area, reception, lounges, guest corridors and rooms as separate zones. Record floor area, ceiling height, connecting doors, HVAC operation and nearby food service. A single floor-area total can hide differences in airflow and the number of machines needed. Decide which spaces should remain unscented before selecting equipment.'],
      ['Choose how each zone will be scented', 'A standalone commercial diffuser serves a reviewed local area. A tower provides a visible floor-standing format where placement allows it. Reed diffusers suit small corners. HVAC scenting requires a technical review of the actual ducts and occupied air paths. Compare the equipment catalogue and coverage calculator using the same zone measurements.'],
      ['Build a fragrance and intensity brief', 'Describe your interiors, desired character, guest and staff preferences, and existing aromas from cleaning or food. Compare samples from the current fragrance catalogue in the intended environment. Record feedback at reception and seating positions during a trial. A signature scent can be developed from an original brand brief or a fragrance reference.'],
      ['Agree operation and ongoing care', 'Specify operating hours, responsibility for refills, access for maintenance and the process for adjusting or stopping diffusion. Request equipment, oil, delivery, installation and recurring support as separate quotation items. Include the exact warranty or repair terms for the supplied model.'],
      ['Evaluate the result', 'Keep a dated log of settings, operating hours, oil use and guest or staff feedback. Assess whether the intended zones are pleasant at different occupancy levels. A scenting programme should be evaluated against those observations; claims about revenue, loyalty or health require their own evidence.'],
      ['Plan for the hotel type', 'A boutique property may have a compact reception and several rooms on separate air paths. A business hotel may have long operating hours and meeting-room peaks. A resort may combine enclosed arrival areas, villas and outdoor circulation. A heritage property can have installation or power-access restrictions. Use those differences to prepare the zone brief and site review. An outdoor pool deck or an open entrance needs explicit suitability review before a supplier proposes a machine or promises coverage.'],
      ['Keep hotel operations involved', 'Include reception, housekeeping, engineering and the person responsible for purchasing in the planning discussion. Reception staff can report intensity through a full shift. Housekeeping can identify cleaning-product overlap and guest-room preferences. Engineering can review power and air paths. Purchasing can compare the same equipment and service scope across quotations. Record the decision maker for settings, consumables and complaints so adjustments can be made consistently.'],
      ['Prepare a commissioning record', 'At handover, record the machine model, approved consumable, location, schedule, interval settings and responsible staff contact for each zone. Include the floor-plan reference and the next review date. Check the area during normal hotel activity and agree what staff should do if fragrance becomes intrusive or equipment stops operating. This record makes the programme easier to maintain and provides a baseline when room use or ventilation changes.'],
      ['Keep the brief consistent when comparing proposals', 'Ask suppliers to quote against the same occupied areas, operating hours and exclusions. Request an explanation of any different proposed equipment count. Review whether a quotation includes fragrance development, samples, installation, repeat oil supply or scheduled visits. Confirm the model-specific warranty and repair support in writing. The agreed operating and supply details provide a more useful comparison than an unsupported claim that a system will transform guest perception or guarantee commercial results.'],
    ],
  },
  'choose-fragrance-hotel': {
    title: 'How to Choose a Hotel Fragrance',
    description: 'Compare fragrance families, samples and guest feedback to choose a hotel scent for the actual rooms and people using them.',
    sections: [
      ['Shortlist from the current catalogue', 'White Tea and Green Tea offer tea directions, Sandal a woody direction, Cherry Blossom and Jasmine floral options, and Oceanic Minerals an aquatic direction. These are starting points for sampling. Confirm the current composition and approved oil for the exact diffuser before purchasing.'],
      ['Compare notes as complete compositions', 'White tea, bergamot, oud, sandalwood, citrus, floral, green and mineral descriptions help explain a preference. A note name alone does not establish ingredients, essential-oil content or a formula matching a named hotel. If a specific neroli, fig, cedar, vetiver or designer-inspired direction is requested, confirm its availability through a sample brief.'],
      ['Match the zone and duration of exposure', 'A lobby, corridor, guest room, spa reception and gym reception have different ventilation and exposure patterns. Avoid assigning fragrances by gender or assuming that a luxury property requires oud. Keep dining areas and treatment aromas in the zoning discussion. Provide fragrance-free choices where required.'],
      ['Evaluate samples consistently', 'Compare a small shortlist under the same conditions. Record sample identity, zone, output, operating hours and feedback from staff who remain in the area. Ask whether the scent is pleasant, noticeable at the desired level and compatible with the room. Compare boutique, heritage, coastal and business-hotel briefs through this process.'],
      ['Choose between catalogue and signature development', 'A catalogue oil offers an existing direction for evaluation. A private blend begins with your brand brief and an agreed development scope. Record sample approval, repeat-supply arrangements and any exclusivity in the quotation. No fragrance is universally suitable or guaranteed to be sensitivity-free.'],
      ['Use a practical sample scorecard', 'Give each sample a reference code and record its approved product identity. Ask the reviewers to describe character, perceived strength, fit with the interior and any interference with existing aromas. Note the room, time, ventilation and how long the reviewer has been present. Compare these records with the same questions rather than treating one first impression as an approval for the entire property. Record concerns and preferences directly without turning them into a medical or universal-suitability claim.'],
      ['Review common note requests', 'For white tea or citrus requests, ask what freshness and sweetness the team wants. For woody, sandalwood or oud requests, discuss how warm, dry or prominent the scent should feel. For floral or aquatic briefs, compare complete samples and identify what the reviewers actually like. A customer requesting cedar, fig, neroli, vetiver or a particular hotel smell may be describing a reference rather than a currently available product. Confirm the sample and supply position before naming that note as a HUME formulation.'],
      ['Evaluate small rooms and long stays separately', 'A fragrance approved for a large lobby is not automatically approved for a closed guest room. Review exposure duration, guest choice, housekeeping access and any connected air paths. Spas and gym facilities also need their own review because treatment products, exercise, cleaning and operating conditions change the context. Where a fragrance-free option is requested, record how the hotel will provide it and how staff will prevent fragrance from adjacent areas reaching that space.'],
      ['Keep the approved reference for reorders', 'Record the selected product name or private-blend identifier, approved sample, intended equipment and relevant supply terms. Note any changes requested during the trial so a reorder can be checked against the actual approval. Confirm storage and handling instructions, available pack sizes and reorder lead times. When a new batch, fragrance or machine is introduced, compare its operation in the intended zone and update the record rather than assuming the old output setting will produce the same perceived intensity.'],
    ],
  },
  'how-hotels-create-signature-fragrance': {
    title: 'Hotel Signature Fragrance Development',
    description: 'Develop a hotel signature scent through a brand brief, sample evaluation, approved diffusion and a documented supply agreement.',
    sections: [
      ['Write the brand brief', 'Describe the hotel, materials, guest experience and zones where fragrance will be used. Include examples you like, notes to avoid, intensity preferences and staff feedback. A visual brand identity can inform the discussion, but a fragrance needs its own approval process.'],
      ['Compare original and reference-led directions', 'HUME Spaces offers perfumer-led development from an original brief or a fragrance reference. Agree the number of directions, sample quantities, revision process, timeline and development charges before work begins. Confirm what a reference means and how any requested composition will be evaluated.'],
      ['Trial the selected direction in its actual setting', 'A blotter evaluation is a shortlist step. Review the approved oil and exact diffuser together in the intended zone. Log operating settings and feedback at different times of day. Keep restaurants, treatment spaces and fragrance-free areas outside the trial where needed.'],
      ['Plan one signature across several properties', 'Use an approved fragrance reference, documented supply batches and a common feedback process. Local settings still depend on the building, ventilation and operating hours. Multiple fragrances can be considered for distinct zones when overlap and operational complexity are managed.'],
      ['Confirm ownership, exclusivity and replenishment', 'Put formula access, exclusivity, territory, permitted use, minimum orders and repeat-supply terms in writing. A private blend does not automatically transfer formula ownership or grant exclusivity. Set responsibilities for oil reorders, equipment upkeep and future adjustments.'],
    ],
  },
  'hotel-scent-zoning-guide': {
    title: 'Hotel Scent Zoning and Diffuser Placement',
    description: 'Plan fragrance separately for hotel entrances, lobbies, corridors, rooms and shared facilities using layout and airflow.',
    sections: [
      ['Map connected and separate air paths', 'Mark reception, seating, lifts, guest corridors and rooms on the floor plan. Record which areas share ducts or open doorways. Place the intended scent boundary alongside restaurants, staff workstations and unscented areas. Centralised and individual systems need different review of those boundaries.'],
      ['Entrances, reception and lounges', 'Open doors and changing outdoor air can affect entrances. Keep equipment clear of circulation, furnishings and guest access, using the exact model instructions. Evaluate reception staff exposure and seated guest positions. Large lobbies can need several reviewed zones rather than one stronger output setting.'],
      ['Corridors, lifts and guest rooms', 'Review corridor length, turns and doors separately from lift lobbies. A guest-room programme must consider guest choice, housekeeping and ventilation. Small reed or personal formats require their own placement instructions. Keep equipment away from inappropriate wet areas and obtain property approval for installation.'],
      ['Spas, gyms, meeting rooms and banquets', 'Treatment products, occupancy changes, cleaning and exercise affect these areas. Review reception scenting separately from treatment or exercise rooms. Conference and banquet layouts change, so reassess placement and schedules for each use. Evaluate ventilation and user preferences before starting diffusion.'],
      ['Multi-zone operation', 'Assign a machine, fragrance, schedule and responsible staff member to each approved zone. Record refill access and shutdown procedures. Recheck the plan when room use, ventilation or guest feedback changes. Compare observations across branches while allowing for building differences.'],
      ['Separate guest rooms and suites from shared spaces', 'Map how room ventilation connects to corridors and whether guests can choose an unscented room. Keep housekeeping products and room fragrances within one operating policy so overlapping aromas can be reviewed. A suite, villa or small bedroom may require a different format or no added fragrance. Record who handles consumables and how the room is checked before occupancy. Confirm equipment placement, liquid handling and access against the supplied instructions for that exact format.'],
      ['Review events and changing layouts', 'Banquets, weddings, conferences and club-lounge events can alter occupancy, doors, furniture placement and service routes. Mark the event arrangement when reviewing the zone rather than using a plan drawn for a different layout. Ask operations staff how ventilation and service schedules change. Recheck temporary equipment locations for approved clearance, power and access, then record any adjustments to the normal schedule and who will restore the agreed routine afterwards.'],
    ],
  },
  'best-aroma-diffuser-machine-hotels': {
    title: 'Hotel Lobby Fragrance Diffusers in India',
    description: 'Choose a fragrance diffuser for a hotel lobby in India. Compare standalone, tower and HVAC options, oil capacity and the cost of refills.',
    sections: [
      ['How would you scent a hotel lobby with a café?', 'Start with the reception desk and mark where the café begins. Check the airflow when the entrance is busy and the air conditioning is running. If air moves towards the café, trial a standalone diffuser closer to reception and check the boundary again. Leave the area unscented if fragrance carries into dining spaces.'],
      ['Compare the formats', 'A standalone machine suits a local zone after layout review. A tower can fit a visible floor-standing installation. A reed diffuser is a passive small-area format. HVAC integration needs a separate air-system assessment. Check the current product pages for prices, capacities, coverage and purchase availability.'],
      ['Review capacity separately from coverage', 'The 400ml and 800ml machine capacities describe reservoirs. Capacity alone does not establish coverage or refill interval. Compare listed coverage, output, operating hours, access and the actual room. High ceilings, doors and divided spaces can change the result.'],
      ['Choose controls your team can operate', 'Confirm Wi-Fi, Bluetooth, app access, timers and available interval settings on the exact model. Ask how schedules are set, who can change them and what happens after a power interruption. Verify any automatic intensity or remote-management claim against supplied documentation.'],
      ['Review mounting and access', 'Wall-mounted, floor-standing, hidden, portable and fixed placements depend on the model and manufacturer instructions. Ensure safe power, approved clearances, maintenance access and secure placement. A discreet location still needs an air path that serves the intended zone.'],
      ['Prepare a comparable quotation', 'Provide the same floor plan, hours and fragrance brief to each supplier. Compare equipment, tax, oil, delivery, installation, warranty and repair support as separate items. Include model numbers and manuals so a low initial price can be evaluated against ongoing operation.'],
      ['Shortlist against the job the equipment must do', 'For a small local area, review whether a passive or personal format has the instructions and reach appropriate for that setting. For a busy lobby, compare commercial standalone and tower options against entrance air movement and daily hours. For a large property, first split the brief into occupied zones and review a multi-unit or compatible HVAC proposal. A machine described as premium, high-capacity or luxury should still be evaluated using its actual specifications and installation requirements.'],
      ['Ask specific control questions', 'Ask whether programming is performed on the unit, through Bluetooth or through Wi-Fi, and which features are supported on the supplied model. Confirm whether an internet connection is required for daily operation and who controls account or app access. Request a demonstration of schedule changes, intensity or interval settings and shutdown. Automatic operation can mean a timer rather than a sensor that measures room fragrance, so confirm the exact behaviour before making it part of the hotel operating plan.'],
      ['Include refill handling in the equipment decision', 'Review who can access the reservoir or consumable container, how the approved oil is loaded and which cleaning steps are required. A larger bottle can change refill access or frequency without improving distribution. Confirm that the location permits the unit to be serviced in accordance with the manual. Record approved oils, spare-parts support and how a staff member should report a leak, weak output or unusual noise. These operating details affect whether a format is practical for the team.'],
      ['Review a trial against the proposal', 'Record the model, position, settings and occupied zone for the trial. Compare observations near the machine, at reception and in seating areas, including times when doors are open or occupancy changes. Ask whether the result fits the approved brief and whether exclusions remain effective. If one area is weak and another too strong, revisit zoning and placement before increasing output. Agree the next review and keep the observations with the quotation and commissioning record.'],
    ],
  },
  'hotel-hvac-scent-diffuser-guide': {
    title: 'Hotel HVAC Scenting: Compatibility and Installation',
    description: 'Review hotel ducts, air handlers and occupied zones before specifying an HVAC fragrance system.',
    sections: [
      ['Can one HVAC diffuser serve a lobby and guest floors?', 'Ask the hotel engineer which rooms share the lobby air supply. If a single air handler also serves bedrooms, a kitchen or a fragrance-free meeting room, choose local lobby diffusion until the engineer confirms separation. Record the air handler schedule so the team knows whether reception still needs coverage after hours.'],
      ['Check the actual air-conditioning system', 'AHU, FCU, VRF, VRV, central and split AC describe different system arrangements. The presence of air conditioning does not establish a fragrance connection point. Share current drawings, equipment details and operating schedules with the facilities team and installer.'],
      ['Review supply, return and excluded areas', 'Identify the air paths serving the intended hotel zones and any connection to food service, guest rooms or fragrance-free spaces. Supply-air and return-air proposals must be reviewed against equipment instructions and building requirements. The connection should be approved for the actual installation.'],
      ['Define installation scope', 'Ask for the model, approved consumable, connection method, power requirements, mounting, tubing and commissioning procedure. Requests for an installation without duct modification need technical confirmation. Record responsibilities for access, permissions and any work to the existing air system.'],
      ['Compare local and central diffusion', 'A compatible HVAC system can distribute fragrance through reviewed air paths. A standalone machine can serve a local zone independently. Multi-zone designs should compare schedules, exclusions, upkeep and the effect of HVAC shutdown. Listed coverage is an initial equipment reference.'],
      ['Commission and maintain', 'Record the approved installation, settings and zone feedback at handover. Define who checks consumables, cleans the unit, changes settings and investigates complaints. Reassess after ventilation or occupancy changes and follow the supplied product manual.'],
    ],
  },
  'commercial-diffuser-coverage-calculator': {
    title: 'Commercial Diffuser Coverage Calculator and Sizing Guide',
    description: 'Use measured area, room height and airflow to prepare a diffuser sizing estimate, then confirm the proposed zones.',
    sections: [
      ['Measure each zone', 'Record floor area and ceiling height for each connected space. Note doors, partitions, stair openings and air movement. A 500 sq ft reception and a 20,000 sq ft property need different planning detail even when both have a square-foot total.'],
      ['Use the calculator as an estimate', 'Enter the intended zone measurements into the calculator below. Review its assumptions alongside the room and exact product specifications. The result is a planning estimate to discuss with your supplier, especially for high ceilings or divided rooms.'],
      ['Review larger and divided properties', 'For 1,000, 2,000, 5,000 or larger square-foot requirements, first determine whether the area is one open zone or several rooms. Confirm air paths, exclusion areas and independent schedules. Multiple local units and an HVAC proposal should be evaluated with the same inputs.'],
      ['Confirm equipment and placement', 'Compare the resulting shortlist with current product capacities, controls and listed coverage. Reserve maintenance access and an approved position. Trial settings and collect staff feedback before treating the initial equipment count as the final operating plan.'],
    ],
  },
  'hotel-scent-machine-oil-consumption-guide': {
    title: 'Hotel Fragrance Oil Consumption and Running Costs',
    description: 'Estimate hotel scenting costs from approved oil prices, measured consumption, operating hours and service scope.',
    sections: [
      ['Separate purchase and operating costs', 'Use current product prices for equipment and fragrance pack sizes. Ask the quotation to identify tax, shipping, installation, servicing and consumables. Compare proposed purchase and managed plans using the same hotel zones and operating hours.'],
      ['Measure oil consumption', 'Record the exact machine, fragrance, output settings, on/off intervals and daily operating hours. Measure consumption over a representative operating period using a consistent method. Reservoir capacity alone does not tell you how much oil is used in a day.'],
      ['Calculate a refill estimate', 'Daily consumption multiplied by operating days gives an initial refill quantity. Multiply that quantity by the compatible oil unit price to estimate the oil budget. Where catalogue packs are sold by weight, use measured weight or a supplier-confirmed conversion; do not assume grams and millilitres are interchangeable.'],
      ['Review refill packs and supply', 'Choose pack sizes against measured demand, storage instructions and approved oil compatibility. Samples, private blends and recurring supply can have different commercial terms. Recalculate when settings, operating hours, equipment or fragrance change.'],
      ['Compare monthly estimates fairly', 'Keep the measurement assumptions beside each estimate. Include spare parts, maintenance and staff time where relevant. Use the site oil-usage estimator to explore a scenario, then replace assumptions with your property measurements.'],
    ],
  },
  'hotel-diffuser-maintenance-guide': {
    title: 'Hotel Diffuser Maintenance and Refill Checklist',
    description: 'Organise hotel diffuser cleaning, refill access, settings and service records around the supplied model instructions.',
    sections: [
      ['Use the exact model instructions', 'Keep the supplied manual, approved oil specification and service contact with the unit record. Reed, standalone, tower and HVAC equipment have different consumables and maintenance procedures. Confirm cleaning materials and intervals before staff begin work.'],
      ['Record routine checks', 'Check for leaks, damaged fittings, unusual noise, unstable placement and changes in diffusion. Record the date, operating hours, settings and observations. Stop and seek support when there is damage, an unexpected leak or a fault requiring technical review.'],
      ['Plan safe refills', 'Follow the instructions for shutdown, access, bottle or reservoir handling and cleaning. Use the approved consumable. Keep fragrance oils away from unintended contact and follow the supplied handling and storage information. Refill access should not obstruct hotel circulation.'],
      ['Maintain a service log', 'Record oil identity, quantities added, cleaning, parts changed and settings. Use measured consumption to forecast the next refill. Check settings after maintenance and collect feedback in the occupied zone. Review repair and warranty responsibilities against your quotation.'],
    ],
  },
  'hotel-scent-machine-troubleshooting-guide': {
    title: 'Hotel Diffuser Troubleshooting: Weak, Strong or Uneven Scent',
    description: 'Investigate fragrance strength, distribution and equipment faults using a recorded sequence of checks.',
    sections: [
      ['Check the operating state', 'Confirm power, the intended schedule, the approved oil level and any app or timer setting. Compare the observed operation with the exact manual. Stop use and seek service for damage, leaking, overheating or an unexplained electrical fault.'],
      ['If fragrance is too weak or fades', 'Review refill status, operating intervals, doors and ventilation. Ask someone arriving from an unscented area to assess the zone because continuous exposure can change perception. Follow the approved cleaning and service procedure if output appears reduced.'],
      ['If fragrance is too strong', 'Reduce or stop diffusion while reviewing staff and guest feedback. Check whether the room use, airflow, schedule or oil has changed. Re-establish a restrained setting through documented observation, with fragrance-free areas where required.'],
      ['If distribution is uneven', 'Compare positions across the lobby and note partitions, turns and connected rooms. A stronger output can increase intensity near the machine without solving a distant area. Review placement, zoning and equipment count against the actual layout.'],
      ['Escalate with useful details', 'Send the model, oil identity, settings, operating hours, zone dimensions and observations to support. Include photographs of placement and a dated fault history. Technical checks, internal repairs and changes to HVAC connections need the appropriate qualified person.'],
    ],
  },
  'hotel-lobby-smells-bad-causes-solutions': {
    title: 'Hotel Odour Problems: Source Checks Before Scenting',
    description: 'Investigate drainage, moisture, textiles, cleaning and ventilation when a hotel lobby or shared area smells unpleasant.',
    sections: [
      ['Identify location and timing', 'Record where the odour is strongest, when it appears and whether it changes with occupancy, cleaning, rain or HVAC operation. Ask facilities staff to investigate sources rather than increasing fragrance output.'],
      ['Check drainage, damp and textiles', 'Drainage faults, damp materials, carpets, upholstery and storage areas need their own maintenance review. Visible moisture or suspected mould calls for appropriate investigation and remediation. Fragrance does not establish that an area is clean or that a source has been removed.'],
      ['Review smoke, food and airflow', 'Review smoking boundaries, waste handling, kitchens, washrooms and connected air paths. Ventilation and extraction should be checked by the responsible facilities team. Avoid spreading a problem into other occupied zones.'],
      ['Reassess after source control', 'After cleaning or remedial work, observe the area with fragrance stopped where practical. Record whether the problem recurs. Optional scenting can then be considered for an approved zone, with controlled intensity and feedback. Health, exposure or building faults need the relevant specialist.'],
    ],
  },
  'hvac-scenting-vs-standalone-diffuser-hotels': {
    title: 'HVAC Scenting vs Standalone Diffusers for Hotels',
    description: 'Compare central air-system scenting and local diffusers by zoning, installation, schedules and upkeep.',
    sections: [
      ['Compare the intended air paths', 'An HVAC proposal needs approved connection details and knowledge of the occupied areas served by the system. A standalone machine serves a reviewed local zone independently. One hotel may use both formats where different spaces have distinct requirements.'],
      ['Compare installation and placement', 'HVAC integration needs facilities coordination, access and a technically approved connection. Standalone equipment needs an approved position, power, clearance and refill access. Compare wall-mounted, floor-standing and multi-unit proposals using the same floor plan.'],
      ['Compare operation and exclusions', 'Central HVAC shutdown can affect an integrated programme. Individual machines can have local schedules but require management of several settings and refill points. Identify dining areas, guest preferences and fragrance-free zones in each proposal.'],
      ['Compare total quoted scope', 'Request equipment, approved oil, installation, servicing, replacement parts and warranty terms. Avoid comparing a single machine price with a complete service proposal. Include commissioning observations and responsibilities for future changes to the building.'],
    ],
  },
  'waterless-vs-water-based-diffuser-hotels': {
    title: 'Waterless vs Water-Based Diffusers for Hotels',
    description: 'Understand how cold-air oil diffusion and water-based ultrasonic systems differ in consumables, care and installation.',
    sections: [
      ['Identify the actual mechanism', 'Waterless describes a format that does not need a water-filled operating reservoir. Commercial cold-air systems use an approved oil and model-specific diffusion mechanism. Ultrasonic systems typically use a water reservoir and must follow their own consumable instructions.'],
      ['Check refill compatibility', 'Do not put machine fragrance oil into a water tank unless the manufacturer explicitly approves it. Perfume, reed liquid, essential oils and commercial machine oils have different intended uses. Confirm the exact liquid and instructions for the supplied model.'],
      ['Compare the hotel application', 'Review coverage, controls, operating hours, refill access and the building rather than relying on the technology label. Commercial, domestic, reed, aerosol, spray, candle and incense formats require separate evaluation of placement, operation and venue rules.'],
      ['Compare maintenance requirements', 'Water tanks and commercial oil systems have different care routines. Confirm approved cleaning products, intervals, handling information and service support. A waterless label does not establish that equipment is maintenance-free or universally suitable.'],
    ],
  },
  'in-house-vs-managed-hotel-scenting': {
    title: 'Hotel Scenting: Equipment Purchase and Managed Service',
    description: 'Compare buying and operating hotel scenting equipment with a managed plan using written responsibilities and costs.',
    sections: [
      ['Equipment purchase', 'An equipment purchase gives the hotel responsibility for the operating routine agreed with the supplier. Confirm the machine, compatible oil, delivery, setup guidance, servicing and repair terms. Assign staff to settings, cleaning and reorders.'],
      ['Managed scenting and rental enquiries', 'A managed quotation can combine equipment, oil supply and agreed care. Confirm whether purchase, rental or another arrangement is offered for your location. Record ownership, service frequency, response times, minimum term, cancellation and any exclusions.'],
      ['Compare suppliers using the same brief', 'Send the zone measurements, schedules and fragrance requirements to each supplier. Ask for exact equipment specifications and an itemised recurring cost. Local and international supplier labels alone do not establish service coverage or the appropriate format.'],
      ['Confirm multi-property responsibilities', 'Record approved fragrance supply, local contacts, operating logs and escalation steps at each hotel. Distinguish central brand requirements from settings that depend on each building. Put availability, pricing and scope in writing before committing to a programme.'],
    ],
  },
  'scent-hotel-restaurants-without-affecting-food-aromas': {
    title: 'Hotel Fragrance Near Restaurants and Dining Areas',
    description: 'Review dining boundaries and airflow before adding fragrance to adjacent hotel reception or lounge areas.',
    sections: [
      ['Start with the dining experience', 'Food and drink aromas are part of a restaurant experience. Review the proposed fragrance boundary with the venue team, including guest preferences, kitchen extraction and any scent-sensitive events. An unscented dining area may be the appropriate decision.'],
      ['Check adjacent air paths', 'A lobby diffuser or HVAC connection can affect a nearby restaurant when air is shared. Identify doors, open-plan seating, buffets and service routes. Review the actual air path before selecting placement or assuming a wall or schedule prevents overlap.'],
      ['Trial approved adjacent zones', 'Where the venue permits fragrance in a separate reception or lounge, evaluate it at dining positions during representative service. Record output, doors, ventilation and feedback. Stop or adjust when fragrance interferes with food aromas or user preferences.'],
      ['Coordinate changes with operations', 'Reassess after ventilation, seating, banquet layout or operating-hour changes. Keep the settings and shutdown responsibility clear to staff. Address odour sources through cleaning, waste management and facilities review.'],
      ['Prepare an approval record', 'Mark the proposed fragrance position, restaurant boundary and connected air paths on the venue plan. Record who approves the trial, when checks will take place and who can stop diffusion during service. Include the fragrance and machine identity so the same conditions can be reviewed if a guest or staff member raises a concern.'],
    ],
  },
  'how-fragrance-oil-atomization-works': {
    title: 'How Fragrance Oil Atomization Works',
    description: 'Understand oil atomization in commercial scenting and the equipment, consumable and operating details to verify.',
    sections: [
      ['Understand the model mechanism', 'Atomization describes forming small liquid droplets. Commercial cold-air scenting uses model-specific airflow and an approved fragrance consumable. The term alone does not identify droplet size, output, room coverage or health effects. Check the supplied technical documentation.'],
      ['Distinguish equipment formats', 'Waterless, nebulizing and cold-air terms can overlap in marketing descriptions. Water-based ultrasonic systems use a different operating arrangement. Compare the actual machine and manufacturer instructions before choosing oil, cleaning materials or installation details.'],
      ['Verify consumables and settings', 'Confirm the exact compatible oil, container arrangement, output controls and operating intervals. Record zone measurements and feedback during commissioning. Reservoir capacity, aroma strength and daily consumption describe different things and need their own measurements.'],
      ['Plan upkeep', 'Follow model-specific cleaning and refill guidance. Keep a service log and seek support for reduced output, leaks or unexpected faults. Technical changes to internal components or HVAC connections need an appropriate qualified reviewer.'],
    ],
  },
};

export const consolidatedHotelSlugs = Object.keys(content);

export function consolidateHotelGuide<T extends Guide>(guide: T): T {
  const replacement = content[guide.slug];
  if (!replacement) return guide;
  return {
    ...guide,
    ...replacement,
    questions: [
      ['How do I apply this guide to my hotel?', replacement.description],
      ['What should I send for a project recommendation?', 'Send your city, zone measurements, floor plan, ceiling height, ventilation, operating hours and fragrance preferences. Include unscented areas and any food-service boundaries.'],
      ['Where can I check current equipment and oil prices?', 'Use the HUME Spaces equipment and fragrance-oil product pages for current listed prices and availability. Your project quotation confirms installation, support and any recurring supply terms.'],
    ],
  };
}
