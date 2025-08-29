// Question bank for Ontario G1 Practice
// Structure: { prompt, options[4], answer (0-3), image (optional) }

window.G1_QUESTIONS = (function() {
  const signs = {
    stop: './assets/images/stop.svg',
    yield: './assets/images/yield.svg',
    speed: './assets/images/speed_limit.svg',
  noEntry: './assets/images/no_entry.svg',
  pedestrian: './assets/images/pedestrian_crossing.svg',
  railway: './assets/images/railway_crossing.svg',
  slippery: './assets/images/slippery_when_wet.svg',
  mergeLeft: './assets/images/merge_left.svg',
  noLeft: './assets/images/no_left_turn.svg',
  school: './assets/images/school_zone.svg',
  roundabout: './assets/images/roundabout.svg',
  stopAhead: './assets/images/stop_ahead.svg',
  signalsAhead: './assets/images/traffic_signals_ahead.svg'
  };

  const baseSignQs = [
    { prompt: 'What does this sign mean?', image: signs.stop, options: ['Stop completely and proceed when safe', 'Slow down, stop if necessary', 'Yield to oncoming traffic', 'No stopping at any time'], answer: 0 },
    { prompt: 'What does this sign indicate?', image: signs.yield, options: ['You have the right of way', 'Yield to traffic and pedestrians', 'Stop sign ahead', 'No passing zone'], answer: 1 },
    { prompt: 'What is the maximum speed permitted as shown?', image: signs.speed, options: ['40 km/h', '50 km/h', '60 km/h', '80 km/h'], answer: 1 },
    { prompt: 'What does this sign mean?', image: signs.noEntry, options: ['No pedestrians', 'Do not enter this road', 'No left turn', 'Wrong way for bicycles'], answer: 1 },
  { prompt: 'This warning sign indicates:', image: signs.pedestrian, options: ['Playground ahead', 'Pedestrian crossing ahead', 'No pedestrians allowed', 'School bus stop'], answer: 1 },
  { prompt: 'This sign warns of:', image: signs.railway, options: ['Roundabout ahead', 'Railway crossing ahead', 'Airport ahead', 'Bridge ahead'], answer: 1 },
  { prompt: 'This sign means the road may be:', image: signs.slippery, options: ['Bumpy', 'Slippery when wet', 'Under construction', 'Gravel ahead'], answer: 1 },
  { prompt: 'This sign indicates:', image: signs.mergeLeft, options: ['Left lane ends; merge left', 'Right lane ends; merge left', 'Two-way traffic', 'Passing lane ahead'], answer: 1 },
  { prompt: 'This sign means:', image: signs.noLeft, options: ['No right turn', 'No left turn', 'Left turn only', 'Detour left'], answer: 1 },
  { prompt: 'This sign indicates a:', image: signs.school, options: ['Playground zone', 'School zone', 'Hospital zone', 'No stopping zone'], answer: 1 },
  { prompt: 'This sign warns of a:', image: signs.roundabout, options: ['Railway crossing', 'Roundabout ahead', 'No U-turn', 'No passing'], answer: 1 },
  { prompt: 'This sign indicates:', image: signs.stopAhead, options: ['Stop sign ahead', 'Do not stop', 'End of speed zone', 'Hidden intersection'], answer: 0 },
  { prompt: 'This sign warns:', image: signs.signalsAhead, options: ['Traffic signals ahead', 'Speed camera ahead', 'Yield ahead', 'Pedestrian button ahead'], answer: 0 },
  ];

  const rulesQs = [
    { prompt: 'At a four-way stop, who goes first?', options: ['The largest vehicle', 'The vehicle that arrives first', 'The vehicle on the left', 'The fastest vehicle'], answer: 1 },
    { prompt: 'When must you use headlights?', options: ['Only in heavy rain', 'Between half an hour before sunset and half an hour after sunrise or when visibility is poor', 'Only on highways', 'Only in rural areas'], answer: 1 },
    { prompt: 'What should you do before changing lanes?', options: ['Signal and check mirrors and blind spots', 'Honk and proceed', 'Speed up quickly', 'Signal only if cars are behind'], answer: 0 },
    { prompt: 'If your tire blows out, you should:', options: ['Brake hard and steer to the shoulder', 'Grip the wheel, ease off gas, and steer straight', 'Accelerate to regain control', 'Turn off the ignition immediately'], answer: 1 },
    { prompt: 'On a two-lane road, a school bus with red lights flashing is stopped. You must:', options: ['Pass with caution', 'Stop only if you are behind the bus', 'Stop whether approaching from front or rear', 'Slow to 30 km/h'], answer: 2 },
    { prompt: 'A flashing red traffic light means:', options: ['Proceed with caution', 'Stop and proceed when safe', 'Stop and wait for green', 'Yield to pedestrians only'], answer: 1 },
    { prompt: 'When approaching a railway crossing with flashing lights, you must:', options: ['Speed up and cross quickly', 'Stop at least 5 metres from the nearest rail', 'Honk before crossing', 'Proceed if no train is visible within 100m'], answer: 1 },
    { prompt: 'It is illegal to park:', options: ['More than 30 cm from the curb', 'Within 3 metres of a fire hydrant', 'On a downhill slope', 'In a parking lot'], answer: 1 },
    { prompt: 'What is the hand signal for a right turn?', options: ['Left arm up at 90 degrees', 'Left arm straight out', 'Left arm down', 'Right arm straight out'], answer: 0 },
    { prompt: 'If another driver is tailgating you, you should:', options: ['Brake check them', 'Increase following distance to the vehicle ahead', 'Speed up to get away', 'Pull over and confront them'], answer: 1 },
  ];

  // Expanded pool: additional rules of the road (text-only)
  const moreRules = [
    { prompt: 'What is the minimum following distance under ideal conditions?', options: ['1 second', '2 seconds', '3 seconds', '5 seconds'], answer: 2 },
    { prompt: 'On a multi-lane highway, the leftmost lane is generally for:', options: ['Parking', 'Slow-moving vehicles', 'Passing', 'Bicycles only'], answer: 2 },
    { prompt: 'When merging onto a freeway, you should:', options: ['Stop at the end of the ramp', 'Match the speed of freeway traffic when safe', 'Enter at any speed', 'Signal only after merging'], answer: 1 },
    { prompt: 'When you see an amber (yellow) traffic light, you should:', options: ['Speed up to clear the intersection', 'Proceed without caution', 'Stop if safe to do so', 'Honk and proceed'], answer: 2 },
    { prompt: 'Use high-beam headlights at night:', options: ['On well-lit city streets', 'When there is no oncoming traffic within 150 metres', 'In fog for better visibility', 'When following closely behind another vehicle'], answer: 1 },
    { prompt: 'Dim your high beams when approaching another vehicle within:', options: ['60 metres', '120 metres', '150 metres', '300 metres'], answer: 2 },
    { prompt: 'When driving through a construction zone, you should:', options: ['Ignore posted limits if workers are not visible', 'Obey signs and reduce speed', 'Pass flaggers when safe', 'Use high beams'], answer: 1 },
    { prompt: 'A flashing yellow signal means:', options: ['Stop and wait for green', 'Proceed with caution', 'Stop, then proceed when safe', 'Yield to emergency vehicles only'], answer: 1 },
    { prompt: 'If your brakes fail, you should first:', options: ['Shift to a lower gear and pump the brakes', 'Turn off the ignition immediately', 'Accelerate to find a safe spot', 'Open the door and use your foot'], answer: 0 },
    { prompt: 'Hydroplaning risk increases at speeds above:', options: ['40 km/h', '60 km/h', '80 km/h', '100 km/h'], answer: 2 },
    { prompt: 'When approaching a stopped emergency vehicle with flashing lights on the roadside, you must:', options: ['Maintain speed and lane', 'Move over and slow down', 'Stop in your lane', 'Honk and proceed'], answer: 1 },
    { prompt: 'On a two-lane road, you may pass on the right:', options: ['When the vehicle ahead is turning left and there is room to pass safely', 'Never', 'When the vehicle ahead is slow', 'On a shoulder at any time'], answer: 0 },
    { prompt: 'You must not park within how many metres of a fire hydrant?', options: ['1 metre', '2 metres', '3 metres', '5 metres'], answer: 2 },
    { prompt: 'You must not park within how many metres of a crosswalk at an intersection?', options: ['3 metres', '5 metres', '9 metres', '15 metres'], answer: 2 },
    { prompt: 'Before backing up, you should:', options: ['Rely only on mirrors', 'Look over your shoulder and check all directions', 'Honk twice', 'Open the door for better view'], answer: 1 },
    { prompt: 'If your vehicle starts to skid on ice, you should:', options: ['Brake firmly and hold', 'Steer in the direction you want to go', 'Turn the wheel opposite to the skid', 'Shift to neutral and accelerate'], answer: 1 },
    { prompt: 'ABS (Anti-lock Braking System) helps by:', options: ['Reducing stopping distance on all surfaces', 'Preventing the wheels from locking and helping you steer while braking', 'Applying brakes automatically at red lights', 'Shortening braking distance on ice always'], answer: 1 },
    { prompt: 'On a road with a center two-way left turn lane, you may use the lane to:', options: ['Pass other vehicles', 'Make a left turn only', 'Park temporarily', 'Make a U-turn only'], answer: 1 },
    { prompt: 'When are U-turns permitted?', options: ['Anytime the road is clear', 'Only when they can be made safely and are not prohibited by signs or bylaws', 'At intersections with a green light only', 'On curves for better visibility'], answer: 1 },
    { prompt: 'When following a motorcycle, you should:', options: ['Use the same following distance as a car', 'Increase following distance', 'Follow closer; motorcycles stop faster', 'Ignore turn signals'], answer: 1 },
    { prompt: 'On snow or ice, increase your following distance to at least:', options: ['2 seconds', '3 seconds', '4–6 seconds or more', '10 seconds'], answer: 2 },
    { prompt: 'When a school bus with flashing red lights is stopped on a road with no median, you must:', options: ['Stop in both directions', 'Stop only if you are behind the bus', 'Proceed at 10 km/h', 'Pass quickly'], answer: 0 },
    { prompt: 'If you are feeling fatigued while driving, you should:', options: ['Open the window and continue', 'Take a break or switch drivers', 'Drink coffee and keep going', 'Turn on loud music only'], answer: 1 },
    { prompt: 'Where are your blind spots?', options: ['Directly behind you', 'Directly in front of you', 'To the sides, just behind your shoulders', 'There are none with mirrors'], answer: 2 },
    { prompt: 'How should you position your hands on the steering wheel (with an airbag)?', options: ['10 and 2 o’clock', '9 and 3 o’clock', '12 and 6 o’clock', '8 and 4 only'], answer: 1 },
    { prompt: 'If you encounter aggressive drivers, you should:', options: ['Make eye contact and gesture back', 'Avoid eye contact and give them space', 'Brake check them', 'Follow them to record video'], answer: 1 },
    { prompt: 'Before turning right at a red light, you must:', options: ['Slow down and proceed', 'Stop, yield to traffic and pedestrians, then proceed if not prohibited', 'Honk to warn pedestrians', 'Only stop if traffic is approaching'], answer: 1 },
    { prompt: 'A broken (dashed) yellow line on your side of the road means:', options: ['Passing is allowed when safe', 'No passing', 'Passing only at night', 'Passing only for trucks'], answer: 0 },
    { prompt: 'A solid yellow line on your side of the road means:', options: ['Passing allowed', 'No passing on your side', 'Passing allowed for motorcycles', 'Passing allowed if under 60 km/h'], answer: 1 },
    { prompt: 'Shared center lanes marked with arrows and a diamond are typically for:', options: ['HOV only', 'Two-way left turns', 'Bus-only travel', 'Bicycle passing'], answer: 1 },
    { prompt: 'Diamond markings on lanes indicate:', options: ['No stopping', 'Reserved lane (e.g., HOV/bus/bike) during posted times', 'School zone', 'Railway crossing'], answer: 1 },
    { prompt: 'If your car begins to overheat, you should:', options: ['Open the radiator cap immediately', 'Turn off the A/C, turn on the heater, and pull over safely', 'Drive faster for more airflow', 'Shut off engine in traffic lane'], answer: 1 },
    { prompt: 'When turning left from a two-way street onto a two-way street, you should end your turn in:', options: ['Any lane', 'The rightmost lane', 'The lane closest to the center line (left lane) if available', 'The shoulder'], answer: 2 },
    { prompt: 'When entering a roundabout, you must yield to:', options: ['Traffic to your left only', 'Traffic already in the roundabout and pedestrians', 'Traffic to your right only', 'Only larger vehicles'], answer: 1 },
    { prompt: 'White lines on the road separate:', options: ['Traffic moving in the same direction', 'Traffic moving in opposite directions', 'Lanes from the shoulder only', 'Bike lanes only'], answer: 0 },
    { prompt: 'Yellow lines on the road separate:', options: ['Traffic moving in the same direction', 'Traffic moving in opposite directions', 'Parking spaces only', 'HOV lanes only'], answer: 1 },
    { prompt: 'When should you shoulder check?', options: ['Only when parking', 'Before changing lanes or merging', 'Only on highways', 'Never if you have mirrors'], answer: 1 },
    { prompt: 'If your vehicle leaves the roadway onto the shoulder, you should:', options: ['Brake hard and steer back immediately', 'Grip wheel, ease off gas, and return to the roadway when safe', 'Accelerate and jerk the wheel back', 'Stop on the shoulder immediately'], answer: 1 },
    { prompt: 'When does a pedestrian have the right-of-way at a crosswalk?', options: ['Only when a crossing guard is present', 'When they are lawfully in the crosswalk', 'Only at signalized intersections', 'Only during daylight'], answer: 1 },
    { prompt: 'When parallel parking on a hill facing uphill with a curb, turn your wheels:', options: ['Toward the curb', 'Away from the curb', 'Straight ahead', 'Any direction'], answer: 1 },
    { prompt: 'When parallel parking downhill with a curb, turn your wheels:', options: ['Toward the curb', 'Away from the curb', 'Straight ahead', 'Any direction'], answer: 0 },
    { prompt: 'What should you do when your vehicle starts to skid due to over-braking?', options: ['Release the brake and steer where you want to go', 'Brake harder', 'Turn off the ignition', 'Accelerate'], answer: 0 },
    { prompt: 'When passing a cyclist, the minimum clearance required is:', options: ['0.5 metre', '1 metre', '1.5 metres', '2 metres'], answer: 1 },
    { prompt: 'At uncontrolled intersections, you should:', options: ['Speed up and proceed', 'Slow down and be prepared to stop; yield to traffic on the right', 'Stop only if you see pedestrians', 'Honk and go'], answer: 1 },
    { prompt: 'If your vehicle has begun to hydroplane, you should:', options: ['Brake firmly', 'Ease off the accelerator and steer straight', 'Turn sharply', 'Accelerate'], answer: 1 },
    { prompt: 'When are you required to use winter tires?', options: ['Never required by law province-wide', 'Always required in winter', 'Only for trucks', 'Only in northern Ontario'], answer: 0 },
    { prompt: 'When approaching a railroad crossing without signals or gates, you should:', options: ['Proceed quickly', 'Slow down, look and listen, and be prepared to stop', 'Stop always for 2 minutes', 'Honk twice and proceed'], answer: 1 },
    { prompt: 'On a freeway, if you miss your exit, you should:', options: ['Stop and reverse', 'Proceed to the next exit', 'Make a U-turn at a median crossover', 'Stop on the shoulder and back up'], answer: 1 },
    { prompt: 'The safest way to check for vehicles in your blind spot is to:', options: ['Use your rear-view mirror', 'Use your side mirrors only', 'Quickly shoulder check over the appropriate shoulder', 'Rely on sensors only'], answer: 2 },
    { prompt: 'A white cane carried by a pedestrian indicates:', options: ['Jogger', 'Person with vision impairment', 'Tourist', 'Runner'], answer: 1 },
    { prompt: 'When approaching a transit bus with signal on leaving a bus bay in a 60 km/h or lower zone, you should:', options: ['Maintain speed', 'Yield if safe to do so', 'Honk to warn', 'Pass on the right'], answer: 1 },
    { prompt: 'When stopping at a railway crossing, stop at least:', options: ['1 metre from the nearest rail', '2 metres from the nearest rail', '5 metres from the nearest rail', '10 metres from the nearest rail'], answer: 2 },
    { prompt: 'Teen drivers with G1 license must be accompanied by a fully licensed driver with at least:', options: ['2 years experience and BAC under 0.05', '4 years experience and BAC under 0.05', '5 years experience and BAC 0.08', 'No requirements'], answer: 1 },
    { prompt: 'For G1 drivers, the blood alcohol level must be:', options: ['Under 0.08', 'Zero (0.00)', 'Under 0.05', 'Any amount is fine'], answer: 1 },
    { prompt: 'If your vehicle begins to fishtail on a slippery surface, you should:', options: ['Brake hard and hold', 'Steer gently in the direction of the skid', 'Accelerate quickly', 'Turn the wheel opposite to the skid sharply'], answer: 1 },
    { prompt: 'On a two-lane road, when a school bus stops on the opposite side of a divided median, you must:', options: ['Stop in your lane', 'Proceed with caution; median separates traffic', 'Honk to alert students', 'Slow to 30 km/h and pass'], answer: 1 },
    { prompt: 'When approaching a stopped streetcar at a safety island, you must:', options: ['Stop and let passengers cross to the island', 'Pass slowly without stopping', 'Honk for passengers', 'Stop only at night'], answer: 0 },
    { prompt: 'When driving in fog, you should:', options: ['Use high beams for visibility', 'Use low beams and reduce speed', 'Turn on hazard lights and speed up', 'Follow the car ahead closely'], answer: 1 },
    { prompt: 'A lane with a painted bicycle symbol indicates:', options: ['Motorcycles only', 'Bicycle lane; yield and do not drive/park in it during active times', 'HOV lane', 'Passing lane'], answer: 1 },
    { prompt: 'If your tires drop off the edge of the pavement onto the shoulder, you should:', options: ['Steer sharply back immediately', 'Ease off gas, keep straight, and return when safe', 'Brake hard and stop', 'Accelerate to climb back quickly'], answer: 1 },
    { prompt: 'When can you pass a stopped streetcar without a safety island?', options: ['When doors are closed and it is safe', 'Anytime if no pedestrians are visible', 'Never', 'Only on the right side'], answer: 0 },
    { prompt: 'At a T-intersection, who has the right-of-way?', options: ['The driver on the terminating road', 'The driver on the through road', 'The larger vehicle', 'Whichever arrives first'], answer: 1 },
    { prompt: 'If you are involved in a collision, you must:', options: ['Leave if damage is minor', 'Stop, exchange information, and report if required', 'Move vehicles only if police arrive', 'Call a tow first'], answer: 1 },
    { prompt: 'At night, if oncoming headlights make it hard to see, you should:', options: ['Look directly at the lights', 'Look slightly to the right edge of your lane', 'Close your eyes briefly', 'Honk at the driver'], answer: 1 },
    { prompt: 'When turning right from a two-way street into another two-way street, end your turn in:', options: ['Left lane', 'Rightmost lane', 'Any lane', 'Shoulder'], answer: 1 },
    { prompt: 'On a freeway, the lane ending/merge sign ahead means you should:', options: ['Stop at the end of your lane', 'Signal, shoulder check, and merge when safe', 'Speed up and force your way in', 'Use the shoulder to continue'], answer: 1 },
    { prompt: 'Backing up on a freeway ramp is:', options: ['Permitted with caution', 'Illegal and extremely dangerous', 'Allowed if missed exit', 'Allowed at night only'], answer: 1 },
    { prompt: 'Wearing a seatbelt is required for:', options: ['Drivers and all passengers where seatbelts are available', 'Only front-seat passengers', 'Only drivers', 'Only children'], answer: 0 },
    { prompt: 'Children in car seats must be secured according to:', options: ['Their mood', 'The manufacturer’s instructions and provincial law', 'Parent preference', 'Seat availability only'], answer: 1 },
    { prompt: 'When approaching a green light that has been green for a while, you should:', options: ['Accelerate through', 'Prepare for it to change and proceed with caution', 'Stop before entering', 'Honk twice'], answer: 1 },
    { prompt: 'If the traffic signal is not functioning (blackout), you should:', options: ['Proceed as if it is a four-way stop', 'Proceed without stopping', 'Treat as yield only', 'Call 911 and wait'], answer: 0 }
  ];

  // Extra sign-related questions (text-based, no new image assets)
  const moreSignsText = [
    { prompt: 'A red and white triangular sign means:', options: ['Stop', 'Yield', 'No entry', 'Railway crossing'], answer: 1 },
    { prompt: 'A red circle with a slash over a symbol means:', options: ['Action required', 'Special lane', 'The action is prohibited', 'Construction ahead'], answer: 2 },
    { prompt: 'A rectangular white sign with black letters generally indicates:', options: ['Regulatory information (e.g., speed limit)', 'Warning', 'Tourist info', 'Construction'], answer: 0 },
    { prompt: 'A diamond-shaped yellow sign is used for:', options: ['Regulations', 'Warnings of hazards or changes in road conditions', 'Directions', 'Services'], answer: 1 },
    { prompt: 'An octagonal red sign is:', options: ['Yield', 'Stop', 'No standing', 'Do not enter'], answer: 1 },
    { prompt: 'A white square sign with a black diamond indicates:', options: ['HOV lane (carpool) restrictions', 'No parking', 'Right of way', 'Truck route'], answer: 0 },
    { prompt: 'A pentagon-shaped sign indicates:', options: ['School zone or school crossing', 'Hospital zone', 'Railway crossing', 'Town boundary'], answer: 0 },
    { prompt: 'A circular sign with an “X” and two “R” letters indicates:', options: ['No passing zone', 'Railway crossing ahead', 'Roundabout ahead', 'Crosswalk ahead'], answer: 1 },
    { prompt: 'A rectangular brown sign typically gives:', options: ['Regulatory information', 'Recreation or cultural interest information', 'Construction info', 'Emergency info'], answer: 1 },
    { prompt: 'A green circular sign generally means:', options: ['Permissive action allowed', 'Stop ahead', 'Prohibited', 'School zone'], answer: 0 },
    { prompt: 'A sign indicating “No Standing” means:', options: ['No stopping at all', 'You may stop temporarily to load/unload passengers only', 'You may park for 5 minutes', 'Only trucks may stop'], answer: 1 },
    { prompt: 'A sign indicating “No Stopping” means:', options: ['You may stop to pick up passengers', 'You may stop for deliveries', 'No stopping for any reason except to avoid a collision or obey a sign/signal', 'You may park briefly'], answer: 2 }
  ];

  // Build pools with mixes
  const test1 = [
    ...baseSignQs,
    { prompt: 'Pedestrian crossing ahead — be prepared to yield.', image: signs.pedestrian, options: ['True', 'False', 'No pedestrians', 'School zone only'], answer: 0 },
    ...rulesQs,
    ...moreRules.slice(0, 40),
    ...moreSignsText.slice(0, 8),
    // A few image-based repeats with different phrasing using available assets
    { prompt: 'At this sign, you must come to a complete stop.', image: signs.stop, options: ['True', 'False', 'Only at night', 'Only if traffic is present'], answer: 0 },
  { prompt: 'This sign means do not enter this roadway.', image: signs.noEntry, options: ['True', 'False', 'Only for trucks', 'Only on weekends'], answer: 0 },
  { prompt: 'What does this indicate?', image: signs.pedestrian, options: ['Pedestrian crossing ahead', 'No pedestrians', 'School zone only', 'Playground nearby'], answer: 0 },
  { prompt: 'Identify this sign:', image: signs.mergeLeft, options: ['Right lane ends; merge left', 'Left lane ends; merge left', 'Two lanes merge', 'Passing lane ends'], answer: 0 }
  ];

  const test2 = [
    ...baseSignQs,
    ...rulesQs,
    ...moreRules.slice(40, 90),
    ...moreSignsText.slice(6),
    { prompt: 'This sign requires you to yield the right-of-way.', image: signs.yield, options: ['True', 'False', 'Only to trucks', 'Only to pedestrians'], answer: 0 },
  { prompt: 'This sign indicates the posted maximum speed.', image: signs.speed, options: ['True', 'False', 'Minimum speed', 'Advisory speed'], answer: 0 },
  { prompt: 'This sign means:', image: signs.roundabout, options: ['Roundabout ahead', 'No U-turn', 'Circular traffic only', 'Traffic circle closed'], answer: 0 },
  { prompt: 'This sign warns of:', image: signs.signalsAhead, options: ['Traffic signals ahead', 'Photo radar ahead', 'Stop ahead', 'Hidden driveway'], answer: 0 }
  ];

  // Additional curated practice sets (test3..test10)
  const test3 = [
    ...baseSignQs,
    ...rulesQs.slice(0, 8),
    ...moreRules.slice(10, 50),
    ...moreSignsText.slice(0, 6),
    { prompt: 'This sign indicates a school zone ahead.', image: signs.school, options: ['True', 'False', 'Playground only', 'No pedestrians'], answer: 0 },
    { prompt: 'Identify the warning:', image: signs.slippery, options: ['Rough road', 'Slippery when wet', 'Gravel', 'Steep hill'], answer: 1 },
  ];

  const test4 = [
    ...baseSignQs,
    ...rulesQs.slice(2),
    ...moreRules.slice(30, 80),
    ...moreSignsText.slice(4, 10),
    { prompt: 'This sign warns that a roundabout is ahead.', image: signs.roundabout, options: ['True', 'False', 'No U-turn', 'Detour'], answer: 0 },
    { prompt: 'This sign means traffic signals ahead.', image: signs.signalsAhead, options: ['True', 'False', 'Railway ahead', 'Stop ahead'], answer: 0 },
  ];

  const test5 = [
    ...baseSignQs,
    ...rulesQs,
    ...moreRules.slice(50, 100),
    ...moreSignsText.slice(6),
    { prompt: 'What does this indicate?', image: signs.mergeLeft, options: ['Right lane ends; merge left', 'Left lane ends; merge left', 'Two-way traffic', 'Passing lane'], answer: 1 },
    { prompt: 'This means a stop sign is ahead.', image: signs.stopAhead, options: ['True', 'False', 'No stopping', 'End of zone'], answer: 0 },
  ];

  const test6 = [
    ...baseSignQs,
    ...rulesQs,
    ...moreRules.slice(0, 40),
    ...moreSignsText,
    { prompt: 'This regulatory sign indicates the maximum speed posted.', image: signs.speed, options: ['True', 'False', 'Minimum speed', 'Advisory speed'], answer: 0 },
  ];

  const test7 = [
    ...baseSignQs,
    ...rulesQs.slice(0, 6),
    ...moreRules.slice(70, 120),
    ...moreSignsText.slice(0, 8),
    { prompt: 'Do not enter: this road is closed to traffic from your direction.', image: signs.noEntry, options: ['True', 'False', 'No pedestrians', 'No stopping'], answer: 0 },
  ];

  const test8 = [
    ...baseSignQs,
    ...rulesQs,
    ...moreRules.slice(90, 140),
    ...moreSignsText,
    { prompt: 'Yield: give the right-of-way to traffic and pedestrians.', image: signs.yield, options: ['True', 'False', 'Stop', 'No passing'], answer: 0 },
  ];

  const test9 = [
    ...baseSignQs,
    ...rulesQs.slice(4),
    ...moreRules.slice(110, 160),
    ...moreSignsText.slice(2),
    { prompt: 'Pedestrian crossing ahead 4 be prepared to yield.', image: signs.pedestrian, options: ['True', 'False', 'No pedestrians', 'School zone only'], answer: 0 },
  ];

  const test10 = [
    ...baseSignQs,
    ...rulesQs,
    ...moreRules.slice(140),
    ...moreSignsText,
    { prompt: 'Railway crossing ahead: be prepared to stop if necessary.', image: signs.railway, options: ['True', 'False', 'Bridge ahead', 'Airport'], answer: 0 },
  ];

  // Full test pool built from shared pools to minimize duplicates
  const full = [
    ...baseSignQs,
    ...rulesQs,
    ...moreRules,
    ...moreSignsText,
  // Additional image-based inclusions for variety
  { prompt: 'What does this sign indicate?', image: signs.school, options: ['Playground zone', 'School zone', 'Pedestrian only street', 'Hospital zone'], answer: 1 },
  { prompt: 'This warning indicates:', image: signs.railway, options: ['Railway crossing ahead', 'Ferry crossing', 'Bridge ahead', 'Airport zone'], answer: 0 },
    // Additional variants
    { prompt: 'At a crosswalk with pedestrians, you must:', options: ['Proceed carefully', 'Stop and allow pedestrians to cross', 'Honk and proceed', 'Wave them across only if in a hurry'], answer: 1 },
    { prompt: 'When approaching an emergency vehicle with lights and siren on, you must:', options: ['Speed up to get ahead', 'Pull to the right and stop', 'Continue at the same speed', 'Stop in your lane'], answer: 1 },
    { prompt: 'Before turning left, you must yield to:', options: ['Oncoming traffic and pedestrians', 'Vehicles behind you only', 'Vehicles to your right only', 'Bicycles only'], answer: 0 },
    { prompt: 'Black ice is most likely to form:', options: ['On bridges and shaded areas', 'In direct sunlight', 'Only during heavy snow', 'Only at -20°C'], answer: 0 },
    { prompt: 'When approaching a stopped streetcar with passengers getting on/off on a roadway without islands, you must:', options: ['Pass slowly', 'Stop 2 metres behind the rear doors until they close', 'Honk and pass', 'Stop only if lights are flashing'], answer: 1 },
    { prompt: 'If you accumulate too many demerit points as a G1 driver, you may:', options: ['Receive a license suspension', 'Pay a small fee only', 'Be required to retake only the sign test', 'No consequences'], answer: 0 },
    { prompt: 'When should you use cruise control?', options: ['In heavy traffic', 'On dry, open highways when safe', 'On icy roads', 'In city driving'], answer: 1 },
    { prompt: 'Hydroplaning occurs when:', options: ['Tires lose contact with the road due to water', 'Brakes overheat', 'Engine stalls in rain', 'Wind pushes the car'], answer: 0 }
  ];

  return { test1, test2, test3, test4, test5, test6, test7, test8, test9, test10, full };
})();
