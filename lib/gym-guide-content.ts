type Pair = [string, string];
type Guide = { slug: string; title: string; description: string; sections: Pair[]; questions: Pair[] };

const content: Record<string, Omit<Guide, 'slug'>> = {
  'gym-scenting-solutions-india': {
    title: 'Gym Scenting Solutions in India',
    description: 'Start with a reception trial. A gym in India can use different schedules for reception, studios and training areas, and leave some zones fragrance-free.',
    sections: [
      ['Map the club before choosing a machine', 'Mark the entry, check-in desk, waiting seats, workout floor and each class studio on a floor plan. Add doors and the rooms served by each AC unit. Ask staff where air moves during peak hours. A closed studio and an open lobby can require different decisions even when they have the same floor area.'],
      ['Choose a sample for the actual setting', 'Describe the first impression you want in two or three words. Ask for a fresh option and a contrasting softer blend. Confirm which samples are available for the proposed device. Compare each at the desk on separate days with an unscented day as a reference.'],
      ['Run a trial the team can repeat', 'Use the same opening hours and record the setting, door traffic and feedback during morning check-in and evening classes. Check for scent in rooms you planned to leave unscented. If it travels too far, pause the trial and reassess placement.'],
      ['Prepare a quotation for your city', 'Share the city and postcode, zone measurements, ceiling heights, operating hours and the approved sample. Request separate amounts for the machine, initial oil, subsequent refills and any installation or service visits. Confirm support for your location before ordering.'],
    ],
    questions: [
      ['Do we need to scent the workout floor?', 'No. A reception-only plan can give the club a recognisable entrance while leaving training and recovery spaces unscented.'],
      ['Can several branches use the same fragrance?', 'Agree on one approved blend and ordering reference, then trial the placement and schedule separately at each branch.'],
    ],
  },
  'gym-aroma-diffuser-india': {
    title: 'Choosing a Commercial Aroma Diffuser for a Gym in India',
    description: 'Compare a 400 ml and an 800 ml gym scent machine by airflow, controls, oil use and refill access. Reservoir size alone cannot tell you how much space a machine will cover.',
    sections: [
      ['Compare the two capacities', 'The HUME Spaces 400 ml commercial diffuser lists up to 1,000 sq ft. The 800 ml model lists up to 2,000 sq ft. For a 1,500 sq ft open reception, start by reviewing the 800 ml model with the floor plan. A larger tank may extend the time between refills at the same consumption rate. It does not double the reach.'],
      ['Check the air path with people present', 'Mark the entrance, queues, desk and return-air grille. Test the proposed location while doors open regularly. Ask a staff member at the desk and someone arriving from outside where they first notice the scent. Check that it stays out of designated fragrance-free rooms.'],
      ['Compare controls and access', 'Verify power requirements, timer settings and app access for the exact model. Have a shift supervisor demonstrate how to pause the unit, change the schedule and reach the reservoir. Record who can update settings when staffing changes.'],
      ['Estimate refill effort', 'Use a measured trial rather than the tank rating. For example, at an illustrative 10 ml per operating day, 400 ml represents 40 such days and 800 ml represents 80. Confirm usable fill and actual consumption for your setting. Ask for oil compatibility, stock, GST and delivery to your postcode in writing.'],
    ],
    questions: [
      ['Can I use perfume in a gym fragrance machine?', 'Use only a formulation approved for that exact diffuser. A perfume spray, reed refill or essential oil is not automatically compatible.'],
      ['Will one machine serve two floors?', 'Consider each floor separately. Check doors, stairs, ventilation and hours before deciding where to run a trial.'],
    ],
  },
  'gym-odour-management-solutions': {
    title: 'How to Investigate Unwanted Gym Odours Before Scenting',
    description: 'Record where and when the smell appears. Resolve the source with the facilities team before considering optional fragrance in another area.',
    sections: [
      ['Record the pattern', 'Ask the opening and closing teams to log the room, time, occupancy and last cleaning round. A smell present before opening calls for a different investigation from a complaint that starts only after the busiest class.'],
      ['Give each area an owner', 'Ask housekeeping to review used towels, waste, mats and storage. Ask facilities to investigate persistent damp, drains and airflow. Keep a record of the action taken, who checked it and when the room will be reviewed again.'],
      ['Check again without masking the issue', 'Repeat the walk-through at the same time and occupancy level with no added fragrance. If the problem recurs, return it to facilities. A diffuser cannot clean surfaces, repair extraction or remove the original cause.'],
      ['Decide whether any zone needs a scent', 'Only after the issue has been resolved, consider a separate optional reception trial. Ask about staff and member preferences and leave areas unscented where appropriate.'],
    ],
    questions: [
      ['Should we turn the machine up after a busy class?', 'No. Log the affected area and check the cleaning and ventilation routine first.'],
      ['What information helps with a scent enquiry?', 'Describe the intended reception or lounge area, the steps already taken and which adjacent areas should stay unscented.'],
    ],
  },
  'complete-fragrance-solution-premium-gyms': {
    title: 'A Fragrance Plan for Premium Gyms and Member Lounges',
    description: 'A premium gym can use a restrained welcome scent at check-in while keeping exercise rooms and quiet lounges fragrance-free. Decide the boundaries before approving a proposal.',
    sections: [
      ['Write a brief for the arrival experience', 'Walk the route from the street to the front desk. Note the interior materials, existing product aromas and how long staff sit near the proposed diffuser. Describe the mood you want and any notes members or staff would prefer to avoid.'],
      ['Compare the complete blends', 'Test a light and a warmer direction on separate days. Ask arriving guests what they noticed first and check with the team again at the end of a shift. A high output setting is a poor substitute for a sample that suits the space.'],
      ['Set limits for each zone', 'Check the lounge, lift, studio doors and routes to changing rooms during a busy period. If the scent travels into a quiet class or treatment room, revise the location or restrict the trial to another area.'],
      ['Request one itemised proposal', 'Ask for the model and quantity per zone, approved oil reference, setup, staff training, delivery, refill frequency, service visits and exclusions. Separate opening costs from the expected monthly spend. Confirm who handles a complaint or a missed refill.'],
    ],
    questions: [
      ['Does a premium club need an exclusive formula?', 'A consistent catalogue fragrance can work well. Ask about a custom blend when the brand brief cannot be met by existing samples.'],
      ['How should a club approve the rollout?', 'Agree in advance on scent boundaries, staff feedback and refill budget. Avoid relying on promises of membership growth.'],
    ],
  },
  'custom-signature-scent-for-gyms': {
    title: 'Develop a Custom Signature Scent for Your Gym',
    description: 'HUME Spaces perfumers develop private blends for gyms. Start with a brief, test samples at reception and agree on repeat supply before ordering for multiple clubs.',
    sections: [
      ['Describe your club in a sample brief', 'For example, a club could ask for a clean citrus opening with a soft woody finish at reception, no sweet notes and no carryover into studios. Add the diffuser model, city, opening hours and the person who will approve the final sample.'],
      ['Compare a catalogue scent with a custom blend', 'Try an existing oil alongside the proposed direction. If a catalogue option already works, record its exact name and pack. For a new blend, agree on sample costs, revision rounds and the timeline before development starts.'],
      ['Test before approving the formula', 'Label samples with codes and use the intended machine after compatibility is confirmed. Trial each on a comparable day. Record the setting and staff feedback at check-in and after a full shift. Keep an approved reference sample for future checks.'],
      ['Set the terms for reorders', 'Confirm the blend code, minimum order, lead time, price, replacement procedure and who approves a formula change. Ask separately about ownership, exclusivity, territory and term. List any equipment service visits as a separate part of the quotation.'],
    ],
    questions: [
      ['Is our signature scent automatically exclusive?', 'No. Confirm exclusivity and permitted uses in the written agreement before describing the blend as exclusive.'],
      ['How do we keep the scent consistent across branches?', 'Order by the same approved blend code. Give each site a placement plan and local schedule, and ask it to report unexpected differences before changing the oil.'],
    ],
  },
  'gym-scent-marketing-company-india': {
    title: 'How to Compare Gym Scent Marketing Companies in India',
    description: 'Give every supplier the same gym layout, fragrance brief and operating hours. Compare the trial, equipment, approved blend and repeat costs on that basis.',
    sections: [
      ['Define what the supplier will deliver', 'Specify the reception and lounge boundaries, notes to avoid, designated unscented rooms and a named approver. Ask each company to identify the proposed machine, oil, trial length and any work your team must arrange.'],
      ['Ask for a repeatable trial', 'Give staff a short feedback sheet covering first impression, intensity after a shift and any scent detected beyond the agreed area. Ask the supplier how it will respond if the trial fails one of these checks.'],
      ['Compare costs over the same period', 'Add equipment, delivery and setup to twelve months of expected oil and service costs. Use the same opening hours for all quotations. If a managed plan is available, confirm minimum term, refill limits and what happens to the equipment at the end.'],
      ['Document the brand standard', 'Request an approved blend reference, a list of permitted substitutions and a contact for service issues. Agree who trains new staff and who can change a schedule. Judge the supplier on the trial and documented commitments rather than predicted sign-ups.'],
    ],
    questions: [
      ['What should we ask a scent branding company for?', 'Ask for a sample, the equipment pairing, a branch operating guide, reorder terms and the process for approving any changes.'],
      ['Can HUME Spaces quote for my city?', 'Send the postcode and proposed zones. Confirm delivery, onsite support and recurring services for that location in the response.'],
    ],
  },
  'gym-fragrance-oil-supplier-india': {
    title: 'Gym Fragrance Oil Refills and Suppliers in India',
    description: 'Send the diffuser model and current oil label to the supplier before choosing a gym refill. Confirm compatibility, sample availability and the delivered cost per pack.',
    sections: [
      ['Identify the exact pairing', 'Photograph the model label and note whether the machine uses a refillable reservoir or a cartridge. Request written confirmation that the proposed oil works with that device. The words aroma oil or fragrance oil alone cannot establish compatibility.'],
      ['Approve a sample', 'Describe the preferred notes, the zone and any fragrances to avoid. Ask for available samples, formulation documentation and handling instructions. Trial the approved oil on a normal shift and save its reference code for repeat orders.'],
      ['Compare refill prices in the same units', 'HUME Spaces lists pack weights from 50 g to 1 kg. Divide the delivered price by the pack weight in grams, then multiply by 100 to compare cost per 100 g. The machine tank may be labelled in millilitres. Ask for the oil density before converting between weight and volume.'],
      ['Set a reorder point', 'Record grams used over a representative week. If the club uses 100 g per week and delivery takes two weeks, an illustrative reorder point is 200 g plus a buffer for delays. Confirm the actual lead time, minimum order and batch availability for your city.'],
    ],
    questions: [
      ['Can we substitute reed liquid or personal perfume?', 'Use only the formulation approved for the specific machine. Check essential oils and other substitutes with the equipment supplier before use.'],
      ['What should a repeat order include?', 'Send the blend code, model, pack weight, quantity, postcode and date needed. Request approval before accepting any substitution.'],
    ],
  },
  'gym-diffuser-machine-supplier-india': {
    title: 'Gym Scent Machine Suppliers in India | Quote Checklist',
    description: 'Compare the exact machine, refill plan and support offered for each gym zone. Ask for an itemised price including taxes and delivery to your postcode.',
    sections: [
      ['Send one equipment brief', 'Give suppliers a floor plan with separate reception, training and studio measurements. Add ceiling heights, doors, opening times, airflow and areas to leave unscented. Include available power and access for refills.'],
      ['Check what the quote covers', 'Ask for model numbers, quantities, stated coverage, oil reservoir capacity and schedule controls. Request separate lines for GST, delivery, installation, initial oil and staff training. Ask which items are optional.'],
      ['Budget for the next order', 'Request a compatible oil reference and a price per pack. Compare running costs using the same hours and consumption assumptions. Ask who cleans each unit, what parts may need replacing and how your team orders them.'],
      ['Agree on handover', 'Before placing the order, confirm stock and delivery dates, warranty exclusions and who handles service in your city. Ask for instructions to pause a machine, change schedules and report a fault. Keep a copy of the agreed settings at each branch.'],
    ],
    questions: [
      ['Should we compare suppliers by the lowest machine price?', 'Compare the cost to supply and operate the same zones for the same period. A lower initial price can come with different refill or service terms.'],
      ['What if we already have diffusers?', 'Share the exact models and ask for a separate compatibility and refill quote before considering replacement equipment.'],
    ],
  },
  'hvac-fragrance-diffuser-for-gym': {
    title: 'HVAC Fragrance Diffusers for Gyms with Central AC',
    description: 'Ask your facilities engineer which rooms share the air supply before choosing an HVAC scent diffuser. Use a local trial if the system also serves areas that must remain unscented.',
    sections: [
      ['Map each air handler', 'Mark the rooms served by each unit on the building plan. A lobby and a studio may share air even behind closed doors. Identify changing rooms, fragrance-free classes and neighbouring tenants before agreeing to a trial.'],
      ['Compare opening hours with AC hours', 'Record the first reception shift, class changeovers and the last workout period. If central air runs only during classes, ask whether a separate reception unit would be easier to schedule. Review each independent air system separately.'],
      ['Confirm suitability with the installer', 'The HUME Spaces HVAC model lists up to 5,000 sq ft. The engineer must still verify compatibility, distribution, manufacturer instructions, building permission and service access. Ask who approves the connection and who is responsible for commissioning.'],
      ['Check the result in every connected zone', 'Have the facilities team record the settings and the procedure for pausing diffusion. Walk the intended and excluded areas during typical operation. Review again if air schedules change or the club adds partitions. Keep the reservoir accessible for approved refills.'],
    ],
    questions: [
      ['Will central AC scent the whole gym evenly?', 'Air distribution varies with the system and its operating schedule. Review each zone with the facilities team, including areas where fragrance should be absent.'],
      ['When is a standalone machine preferable?', 'For a reception-only brief, local diffusion may be easier to control if the ductwork serves other rooms or is unavailable during reception hours.'],
    ],
  },
};

export function consolidateGymGuide<T extends Guide>(guide: T): T {
  const replacement = content[guide.slug];
  return replacement ? { ...guide, ...replacement } : guide;
}
