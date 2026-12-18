// Joints, tendons, ligaments and bands, with ways to strengthen each one.
//
// spots:   glow points baked into the model (tools/build_model.py). Names
//          without a side ('knee') light both sides; 'lumbar' etc. are central.
// tissue:  muscle-model parts that ARE the structure (IT band, Achilles)
// support: muscles that protect / load the structure (shown as secondary)
// related: body part in the Stretches tab
// size:    smallest close-up radius in metres (default 0.24)
// drills:  [name, method, dose, how, YouTube search]
//
// Methods are different ways of loading connective tissue:
export const METHODS = [
  ['iso', 'Isometric', 'Static holds. Calm pain and build tolerance without moving the joint.'],
  ['ecc', 'Eccentric & slow', 'Slow lowering under load. Remodels tendons and builds control.'],
  ['hsr', 'Heavy & slow', 'Heavier, slow full-range reps (3 s up, 3 s down) for tendon and joint strength.'],
  ['stab', 'Stability & balance', 'Control and joint position sense: balance, perturbation, holding alignment.'],
  ['mob', 'Mobility & control', 'Move the joint actively through its full range: cartilage and capsule love motion.'],
  ['plyo', 'Spring & impact', 'Hops, jumps and throws. Build springiness once strength is there.'],
];
export const METHOD_BY_ID = Object.fromEntries(METHODS.map(([id, label, about]) => [id, { id, label, about }]));

const yt = (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
const list = (s) => s.split(/\s+/).filter(Boolean);
const QUADS = 'rectus_fem vastus_lat vastus_med vastus_int';
const HAMS = 'biceps_fem semitendinosus semimembranosus';
const CUFF = 'supraspinatus infraspinatus teres_minor subscapularis';

const J = [];
const item = (o) => J.push({
  ...o, spots: list(o.spots || ''), tissue: list(o.tissue || ''), support: list(o.support || ''),
  drills: o.drills.map(([name, method, dose, how, q]) => ({ name, method, dose, how, url: yt(q || name) })),
});

/* ---------- joints ---------- */
item({
  id: 'shoulder', name: 'Shoulder Joint', kind: 'joint', view: [0.75, 0.2, 0.8], spots: 'shoulder ac sc', related: 'rotatorcuff',
  structures: 'Ball-and-socket (glenohumeral) joint, labrum, capsule; AC and SC joints at each end of the collarbone',
  about: 'The most mobile joint in the body, held together mostly by muscle. Strength in the rotator cuff and shoulder-blade muscles is what keeps the ball centred.',
  issues: 'Impingement, instability, labral tears, frozen shoulder',
  support: `${CUFF} serratus_ant lower_trap mid_trap front_delt rear_delt`,
  aliases: 'glenohumeral labrum ac joint collarbone clavicle frozen shoulder impingement dislocation instability',
  drills: [
    ['Isometric External Rotation', 'iso', '5 × 30 s each side', 'Elbow bent 90° at your side, press the back of the wrist into a door frame at about 50% effort and hold.', 'isometric shoulder external rotation'],
    ['Wall Slide with Lift-Off', 'mob', '2 × 10', 'Forearms on a wall, slide them up into a Y while keeping the ribs down, then lift the hands an inch off the wall at the top.', 'wall slide lift off shoulder'],
    ['Shoulder CARs', 'mob', '2 × 5 each side', 'Make the biggest slow circle you can with a straight arm, keeping the rest of the body still.', 'shoulder CARs controlled articular rotations'],
    ['Side-Lying External Rotation', 'hsr', '3 × 12 each side', 'Lie on your side with a towel under the elbow and rotate a light dumbbell up for 3 s and down for 3 s.', 'side lying external rotation dumbbell'],
    ['Bottoms-Up Kettlebell Carry', 'stab', '3 × 30 s each side', 'Hold a light kettlebell upside down at shoulder height and walk slowly, keeping it balanced.', 'bottoms up kettlebell carry'],
    ['Ball on Wall Circles', 'stab', '3 × 30 s each side', 'Pin a small ball to the wall at shoulder height with a straight arm and draw small circles.', 'ball on wall shoulder stability'],
    ['Plyometric Ball Drops', 'plyo', '3 × 20 s each side', 'Lie face down with the arm off the bench in a 90/90 position and catch-and-release a light ball quickly.', 'prone 90 90 ball drops shoulder plyometric'],
  ],
});
item({
  id: 'elbow', name: 'Elbow Joint', kind: 'joint', view: [0.9, 0.1, 0.5], spots: 'elbow', related: 'forearms',
  structures: 'Hinge between the humerus, ulna and radius; collateral ligaments; annular ligament',
  about: 'A hinge with a twist: it bends and lets the forearm rotate. Most elbow trouble starts at the tendon attachments on either side.',
  issues: 'Tennis and golfer’s elbow, UCL strain, stiffness after injury',
  support: 'biceps brachialis brachioradialis triceps_long triceps_lat triceps_med anconeus forearm_deep',
  aliases: 'ucl collateral ligament hinge joint bend arm',
  drills: [
    ['Isometric Elbow Flexion Hold', 'iso', '4 × 30 s each side', 'Hold a dumbbell with the elbow at 90° and keep it perfectly still.', 'isometric bicep hold 90 degrees'],
    ['Hammer Rotations', 'hsr', '3 × 12 each side', 'Hold a hammer or a dumbbell loaded on one end. Slowly turn the palm up, then down, keeping the elbow at your side.', 'hammer pronation supination exercise'],
    ['Slow Eccentric Curl', 'ecc', '3 × 8 each side', 'Lift the weight with both hands, then lower with one arm over 4–5 s.', 'slow eccentric bicep curl'],
    ['Elbow CARs', 'mob', '2 × 5 each side', 'Fully bend and straighten the elbow while rotating the palm through its full range.', 'elbow CARs mobility'],
    ['Push-Up Plus Hold', 'stab', '3 × 30 s', 'Hold the top of a push-up with locked elbows, pushing the floor away so the shoulder blades spread.', 'push up plus hold'],
  ],
});
item({
  id: 'wrist', name: 'Wrist', kind: 'joint', view: [0.5, 0.1, 1], spots: 'wrist', related: 'forearms',
  structures: 'Radiocarpal joint, 8 carpal bones, TFCC, carpal tunnel and flexor retinaculum',
  about: 'Eight small bones that need both strength and range: push-ups and handstands ask for full extension under load.',
  issues: 'Wrist pain under load, carpal tunnel, TFCC strain, De Quervain’s',
  support: 'wrist_flex wrist_ext finger_flex finger_ext forearm_deep',
  aliases: 'carpal tunnel tfcc retinaculum de quervain wrist pain push up wrist',
  drills: [
    ['Wrist CARs', 'mob', '2 × 5 each direction', 'Make a fist and slowly draw the biggest circle you can with the hand, keeping the forearm still.', 'wrist CARs'],
    ['Quadruped Wrist Rocks', 'mob', '2 × 10', 'On hands and knees, rock gently forward and back over the hands, then repeat with the fingers turned out and backwards.', 'quadruped wrist rocks warm up'],
    ['Isometric Wrist Presses', 'iso', '2 × 10 s each direction', 'Press the palm, back of the hand and each side into your other hand at about half effort without letting the wrist move.', 'isometric wrist exercises'],
    ['Wrist Curl & Extension', 'hsr', '3 × 15 each', 'Rest the forearm on your thigh and curl a light dumbbell up and down slowly, palm up, then palm down.', 'wrist curl reverse wrist curl'],
    ['Wrist Roller', 'ecc', '3 × 2 rolls', 'Roll a light weight up on a cord with both hands, then lower it slowly by unrolling, palms down.', 'wrist roller exercise'],
    ['Knuckle Push-Up Hold', 'stab', '3 × 20 s', 'Hold the top of a push-up on your fists (or knees and fists) with the wrists dead straight.', 'knuckle push up hold wrist'],
  ],
});
item({
  id: 'fingers', name: 'Finger & Thumb Joints', kind: 'joint', view: [0.55, 0.05, 1], spots: 'mcp pip dip thumb_cmc', related: 'forearms',
  structures: 'Knuckles (MCP), middle and end finger joints (PIP and DIP), the thumb’s saddle joint at the wrist (CMC), collateral ligaments and the flexor tendon pulleys',
  about: 'Fourteen finger joints and a very mobile thumb base, moved by long tendons from the forearm and small muscles in the hand. Regular full-range movement keeps them supple; grip work keeps them strong.',
  issues: 'Stiff or arthritic fingers, thumb-base arthritis, trigger finger, jammed fingers, climbing pulley strains',
  support: 'hand finger_flex finger_ext forearm_deep', size: 0.15,
  aliases: 'fingers finger joints knuckles thumb hand grip arthritis trigger finger mcp pip dip cmc pulley climbing jammed',
  drills: [
    ['Tendon Glides', 'mob', '2 × 10', 'Move the fingers through the five tendon-glide positions: straight, hook, fist, tabletop, straight fist.', 'tendon glides hand exercise'],
    ['Finger Blocking', 'mob', '2 × 10 each finger', 'Hold one finger just below a joint and bend only the joint above it, fully, then straighten.', 'finger blocking exercise'],
    ['Thumb Opposition Circles', 'mob', '2 × 5', 'Touch the thumb tip to each fingertip in turn, making an O each time, then slide it down to the base of the little finger.', 'thumb opposition exercise'],
    ['Fingertip Plank', 'iso', '3 × 15–30 s', 'Hold a plank on the knees or feet with the palms lifted onto the fingertips.', 'fingertip plank'],
    ['Plate Pinch Hold', 'iso', '3 × 20 s each side', 'Pinch two smooth plates (or a thick book) together between flat fingers and thumb and hold.', 'plate pinch grip'],
    ['Putty Squeeze', 'hsr', '3 × 15', 'Squeeze therapy putty or a soft ball slowly with the whole hand, then with fingertip pinches.', 'therapy putty hand exercises'],
    ['Band Finger Extension', 'hsr', '3 × 20', 'Put a rubber band around the fingertips and spread the fingers open, slowly.', 'rubber band finger extension'],
    ['Rice Bucket Training', 'hsr', '3 × 30 s', 'Plunge the hand into a bucket of rice and open, close and twist the fingers against the resistance.', 'rice bucket hand training'],
  ],
});
item({
  id: 'jaw', name: 'Jaw (TMJ)', kind: 'joint', view: [1, 0.12, 0.6], spots: 'tmj', size: 0.13, related: 'neck',
  structures: 'Temporomandibular joints in front of each ear, a cartilage disc inside each, the chewing muscles (masseter, temporalis, pterygoids)',
  about: 'The jaw hinges and then slides forward as it opens. Clenching, grinding and a forward head posture overload it; gentle control drills help more than forcing it open.',
  issues: 'TMJ disorder, clicking or popping, jaw pain, clenching and grinding (bruxism), limited opening',
  support: 'hyoids scm neck_flexors suboccipitals',
  aliases: 'tmj tmd jaw temporomandibular clicking popping clenching grinding bruxism lockjaw chewing mouth',
  drills: [
    ['Jaw Rest Position', 'mob', '3 × 1 min', 'Lips together, teeth apart, tongue resting on the roof of the mouth behind the front teeth. Breathe through the nose and let the jaw hang.', 'jaw rest position tmj'],
    ['Tongue-Up Opening', 'mob', '2 × 10', 'Keep the tongue on the roof of the mouth and open slowly only as far as it stays there, then close. This trains hinging without sliding.', 'tongue up jaw opening exercise tmj'],
    ['Mirror Opening', 'stab', '2 × 10', 'Facing a mirror, open and close slowly in a straight line, keeping the chin from drifting to one side.', 'tmj mirror exercise straight opening'],
    ['Resisted Opening', 'iso', '3 × 5 × 5 s', 'Place a thumb under the chin and gently resist as you try to open, without the jaw moving.', 'resisted jaw opening tmj exercise'],
    ['Resisted Closing', 'iso', '3 × 5 × 5 s', 'Open slightly, rest two fingers on the lower front teeth and gently resist closing.', 'resisted jaw closing tmj exercise'],
    ['Resisted Side Glide', 'iso', '2 × 5 × 5 s each side', 'Hold a hand against the side of the jaw and gently push into it without letting the jaw move.', 'tmj lateral resistance exercise'],
    ['Chin Tucks', 'stab', '2 × 10', 'Slide the chin straight back to stack the head over the shoulders: a forward head pulls on the jaw.', 'chin tuck posture'],
  ],
});
item({
  id: 'neckjoint', name: 'Neck (Cervical Spine)', kind: 'joint', view: [0.9, 0.1, -0.5], spots: 'cervical', related: 'deepneck',
  structures: 'Seven cervical vertebrae, intervertebral discs, facet joints, ligamentum nuchae',
  about: 'Holds up a 5 kg head all day. The deep neck flexors and the muscles along the back of the neck keep the discs and facets happy.',
  issues: 'Tech neck, disc bulges, stiffness, tension headaches',
  support: 'neck_flexors neck_extensors suboccipitals splenius scm levator upper_trap',
  aliases: 'cervical vertebrae disc neck spine whiplash facet tech neck',
  drills: [
    ['Chin Tuck Hold', 'iso', '3 × 10 × 10 s', 'Lying on your back, nod the chin slightly and flatten the neck toward the floor; hold without lifting the head.', 'deep neck flexor chin tuck hold'],
    ['Four-Way Neck Isometrics', 'iso', '2 × 10 s each direction', 'Press the head into your hand forward, back and to each side at about 30% effort without letting it move.', 'neck isometrics four way'],
    ['Neck CARs', 'mob', '2 × 3 each direction', 'Slowly trace the biggest pain-free circle with the nose: chin to chest, ear to shoulder, look up, other ear.', 'neck CARs'],
    ['Prone Neck Extension', 'hsr', '3 × 10', 'Lie face down with the forehead on a towel, tuck the chin slightly and lift the head an inch, then lower slowly.', 'prone cervical extension exercise'],
    ['Head-Steady Walk', 'stab', '3 × 30 s', 'Walk while keeping your eyes fixed on a target, then add turning the body while the head stays still.', 'gaze stabilization exercise neck'],
  ],
});
item({
  id: 'midback', name: 'Mid-Back (Thoracic Spine)', kind: 'joint', view: [0.3, 0.25, -1], spots: 'thoracic', related: 'traps',
  structures: 'Twelve thoracic vertebrae joined to the ribs, discs and facet joints',
  about: 'The thoracic spine should rotate and extend well; when it stiffens, the neck, shoulders and lower back pick up the slack.',
  issues: 'Rounded upper back, stiffness, rib and facet irritation',
  support: 'erectors multifidus mid_trap lower_trap rhomboids',
  aliases: 'thoracic spine mid back rib cage kyphosis hunch rotation',
  drills: [
    ['Open Book', 'mob', '2 × 8 each side', 'Lie on your side with knees bent and arms out front, then rotate the top arm open toward the floor behind you.', 'open book thoracic rotation'],
    ['Foam Roller Extension', 'mob', '2 × 8', 'With a roller across the upper back and hands behind the head, extend back over it, then move it a little lower.', 'foam roller thoracic extension'],
    ['Prone Y Hold', 'iso', '3 × 20 s', 'Lie face down and lift straight arms into a Y with thumbs up; hold without arching the lower back.', 'prone Y hold'],
    ['Quadruped Thoracic Rotation', 'mob', '2 × 8 each side', 'On hands and knees with one hand behind the head, rotate the elbow down then up toward the ceiling.', 'quadruped thoracic rotation'],
    ['Seated Good Morning', 'hsr', '3 × 10', 'Sit tall holding a light bar or broomstick on the back, hinge forward with a flat spine and return slowly.', 'seated good morning'],
  ],
});
item({
  id: 'lowback', name: 'Lower Back (Lumbar Spine)', kind: 'joint', view: [0.35, 0.1, -1], spots: 'lumbar', related: 'lowerback',
  structures: 'Five lumbar vertebrae, L4–L5 and L5–S1 discs, facet joints, thoracolumbar fascia',
  about: 'Built for stability more than rotation. The goal is a spine that tolerates load in many positions: strong, but not fragile.',
  issues: 'Disc bulges, facet pain, muscle spasm, sciatica',
  support: 'multifidus erectors ql transverse_abs int_oblique ext_oblique glute_max',
  aliases: 'lumbar disc herniated disc bulge sciatica l4 l5 s1 back pain spine',
  drills: [
    ['McGill Curl-Up', 'iso', '3 × 6 × 10 s', 'Lie with one knee bent and hands under the lower back; lift the head and shoulders slightly as one block and hold.', 'mcgill curl up'],
    ['Side Plank', 'iso', '3 × 20–30 s each side', 'Prop up on one forearm with the body in a straight line from head to feet.', 'side plank'],
    ['Bird Dog Hold', 'stab', '3 × 6 × 10 s each side', 'On hands and knees, reach the opposite arm and leg long and level without the hips tipping.', 'bird dog'],
    ['Suitcase Carry', 'stab', '3 × 30 s each side', 'Walk tall holding a heavy weight in one hand without leaning toward it.', 'suitcase carry'],
    ['Back Extension', 'hsr', '3 × 10', 'On a 45° bench, bend at the hips with a long spine and rise until the body is in a straight line.', 'back extension 45 degree'],
    ['Cat-Cow', 'mob', '2 × 10', 'On hands and knees, slowly round then arch the spine, one segment at a time.', 'cat cow'],
  ],
});
item({
  id: 'sijoint', name: 'SI Joint & Pelvis', kind: 'joint', view: [0.3, 0.1, -1], spots: 'si', related: 'glutes',
  structures: 'Sacroiliac joints between the sacrum and pelvis, sacroiliac ligaments, pubic symphysis',
  about: 'A very stiff joint that transfers force from the legs to the spine. The glutes and deep core lock it in place.',
  issues: 'SI joint pain, pelvic girdle pain (often in pregnancy)',
  support: 'glute_max glute_med transverse_abs pelvic_floor piriformis latissimus',
  aliases: 'sacroiliac sacrum pelvis pelvic girdle pubic symphysis tailbone',
  drills: [
    ['Adductor Ball Squeeze', 'iso', '3 × 10 × 10 s', 'Lie with knees bent and squeeze a ball or pillow between the knees.', 'adductor ball squeeze'],
    ['Glute Bridge Hold', 'iso', '3 × 30 s', 'Lift the hips into a bridge and hold with the glutes tight and ribs down.', 'glute bridge hold'],
    ['Banded Clamshell', 'hsr', '3 × 15 each side', 'Lie on your side with a band around the knees and open the top knee without rolling back.', 'banded clamshell'],
    ['Dead Bug', 'stab', '3 × 8 each side', 'On your back with arms and knees up, slowly lower opposite arm and leg while the lower back stays down.', 'dead bug'],
    ['Single-Leg Bridge', 'hsr', '3 × 10 each side', 'Bridge up on one leg keeping the pelvis level.', 'single leg glute bridge'],
  ],
});
item({
  id: 'hipjoint', name: 'Hip Joint', kind: 'joint', view: [0.7, 0.1, 0.8], spots: 'hip', related: 'hiprotators',
  structures: 'Deep ball-and-socket joint, labrum, capsule, strong iliofemoral ligament',
  about: 'Stable by shape and very strong. It needs rotation as much as strength, and loses it quickly with sitting.',
  issues: 'Hip impingement (FAI), labral tears, arthritis, stiffness',
  support: 'glute_max glute_med glute_min psoas iliacus piriformis obturators gemelli quadratus_fem add_magnus',
  aliases: 'hip socket labrum fai impingement arthritis groin hip joint',
  drills: [
    ['Hip CARs', 'mob', '2 × 3 each side', 'On hands and knees, lift one knee and draw the biggest slow circle with it, keeping the trunk still.', 'hip CARs quadruped'],
    ['90/90 Switches', 'mob', '2 × 8', 'Sit with both knees bent at 90°, then rotate both knees to the other side without using the hands.', '90 90 hip switches'],
    ['Copenhagen Plank', 'iso', '3 × 15–20 s each side', 'Side plank with the top leg on a bench and the bottom leg lifted.', 'copenhagen plank'],
    ['Cossack Squat', 'hsr', '3 × 6 each side', 'From a wide stance, sit slowly into one hip with the other leg straight, then return.', 'cossack squat'],
    ['Single-Leg RDL', 'stab', '3 × 8 each side', 'Balance on one leg and hinge forward with the hips level, reaching the free leg back.', 'single leg romanian deadlift'],
    ['Skater Hops', 'plyo', '3 × 10', 'Bound side to side from one leg to the other and stick each landing.', 'skater hops'],
  ],
});
item({
  id: 'knee', name: 'Knee Joint', kind: 'joint', view: [0.55, 0.15, 1], spots: 'knee pfj', related: 'quads',
  structures: 'Femur–tibia joint, kneecap (patellofemoral) joint, menisci, ACL, PCL, MCL, LCL',
  about: 'A hinge that depends on the muscles above and below it. Strong quads, hamstrings and hips are the best protection there is.',
  issues: 'Runner’s knee, meniscus tears, ACL/MCL sprains, arthritis',
  support: `${QUADS} ${HAMS} gastroc popliteus glute_med`,
  aliases: 'acl mcl pcl lcl meniscus menisci cartilage kneecap patellofemoral runners knee arthritis ligament',
  drills: [
    ['Wall Sit', 'iso', '4 × 30–45 s', 'Back against a wall, slide down until the knees are bent about 60–90° and hold.', 'wall sit'],
    ['Spanish Squat', 'iso', '4 × 45 s', 'Loop a heavy band behind both knees and anchor it, then sit back into a squat with upright shins.', 'spanish squat'],
    ['Terminal Knee Extension', 'hsr', '3 × 15 each side', 'Loop a band behind the knee, step back, and straighten the knee fully against it.', 'terminal knee extension band'],
    ['Step-Down', 'ecc', '3 × 10 each side', 'Stand on a step and slowly lower the other heel to the floor, keeping the knee over the toes.', 'eccentric step down'],
    ['Nordic Curl', 'ecc', '3 × 5', 'Kneel with ankles anchored and lower the body forward as slowly as possible.', 'nordic hamstring curl'],
    ['Single-Leg Balance Reach', 'stab', '3 × 6 each side', 'Balance on one leg and reach the other foot forward, sideways and back, tapping lightly.', 'star excursion balance'],
    ['Drop Landing', 'plyo', '3 × 6', 'Step off a low box and land softly on both feet with the knees tracking over the toes; hold the landing.', 'drop landing knee'],
  ],
});
item({
  id: 'anklejoint', name: 'Ankle Joint', kind: 'joint', view: [0.7, 0.2, 0.9], spots: 'ankle', related: 'feet',
  structures: 'Talocrural joint (tibia, fibula, talus), subtalar joint, deltoid ligament',
  about: 'Ankle range of motion, especially the knee-over-toe direction, decides how well you squat, lunge and land.',
  issues: 'Stiffness after sprains, impingement, arthritis',
  support: 'tib_ant gastroc soleus peroneals deep_calf',
  aliases: 'talus tibia talocrural subtalar ankle mobility dorsiflexion deltoid ligament',
  drills: [
    ['Knee-to-Wall Rock', 'mob', '2 × 10 each side', 'Facing a wall, drive the knee forward over the toes until it touches the wall, keeping the heel down.', 'knee to wall ankle mobility'],
    ['Ankle CARs', 'mob', '2 × 5 each direction', 'Lift the foot and slowly trace the biggest circle you can with the toes.', 'ankle CARs'],
    ['Tibialis Raise', 'hsr', '3 × 15', 'Lean against a wall and lift the toes and forefoot up toward the shins.', 'tibialis raise'],
    ['Single-Leg Calf Raise', 'hsr', '3 × 12 each side', 'Rise slowly onto the ball of one foot and lower over 3 s.', 'single leg calf raise'],
    ['Pogo Hops', 'plyo', '3 × 20', 'Bounce on the balls of the feet with stiff ankles and quick ground contacts.', 'pogo hops'],
  ],
});

/* ---------- tendons, ligaments & bands ---------- */
item({
  id: 'itbandt', name: 'IT Band', kind: 'band', view: [1, 0.1, 0.15], spots: 'gtroch', tissue: 'it_band', frame: 'tissue', related: 'itband',
  structures: 'Iliotibial band: a thick strip of fascia from the hip (TFL and glute max) to the outside of the knee',
  about: 'You can’t really stretch or roll the IT band longer. Pain at the outer knee usually responds to stronger hips and smarter mileage.',
  issues: 'IT band syndrome (outer knee pain in runners and cyclists)',
  support: 'tfl glute_max glute_med vastus_lat',
  aliases: 'iliotibial band itbs it band syndrome outer knee fascia lata runners',
  drills: [
    ['Side-Lying Hip Abduction', 'hsr', '3 × 15 each side', 'Lie on your side with the bottom knee bent and raise the straight top leg slightly behind you, toes forward.', 'side lying hip abduction'],
    ['Side Plank with Leg Lift', 'iso', '3 × 20 s each side', 'Hold a side plank on the forearm and lift the top leg and hold.', 'side plank hip abduction'],
    ['Lateral Band Walk', 'hsr', '3 × 12 steps each way', 'Band around the ankles or knees, sit slightly and step sideways without letting the feet snap together.', 'lateral band walk'],
    ['Single-Leg Squat to Box', 'ecc', '3 × 8 each side', 'Stand on one leg and lower slowly to a box, keeping the knee in line with the middle toe.', 'single leg box squat'],
    ['Lateral Bounds', 'plyo', '3 × 8', 'Jump sideways from one foot to the other, landing softly with the hip and knee lined up.', 'lateral bounds'],
  ],
});
item({
  id: 'achillest', name: 'Achilles Tendon', kind: 'tendon', view: [0.45, 0.1, -1], spots: 'heel', tissue: 'achilles', frame: 'tissue', related: 'calves',
  structures: 'The thickest tendon in the body, joining the calf muscles to the heel bone',
  about: 'Tendons respond to load, not rest. Slow, heavy calf work is the best-studied way to get a cranky Achilles back to running.',
  issues: 'Achilles tendinopathy, insertional heel pain, ruptures',
  support: 'gastroc soleus plantaris deep_calf',
  aliases: 'achilles tendon heel tendinopathy tendinitis tendonitis calf tendon',
  drills: [
    ['Isometric Calf Hold', 'iso', '5 × 45 s', 'Rise halfway onto the balls of both feet (or one) and hold steady.', 'isometric calf raise hold achilles'],
    ['Eccentric Heel Drop', 'ecc', '3 × 15 each side', 'Rise on both feet on a step, shift to one foot and lower the heel below the step over 3 s.', 'alfredson eccentric heel drop'],
    ['Bent-Knee Calf Raise', 'hsr', '3 × 12', 'With the knees bent, rise slowly onto the toes to work the soleus.', 'bent knee calf raise soleus'],
    ['Seated Calf Raise', 'hsr', '3 × 10–15', 'Seated with a heavy weight on the knees, raise the heels slowly and lower over 3 s.', 'seated calf raise heavy slow'],
    ['Pogo Hops', 'plyo', '3 × 20', 'Small quick bounces on the balls of the feet. Only once heel raises are pain-free.', 'pogo hops achilles'],
  ],
});
item({
  id: 'patellart', name: 'Patellar Tendon', kind: 'tendon', view: [0.5, 0.1, 1], spots: 'patellar', related: 'quads',
  structures: 'Patellar tendon from the kneecap to the shin; quadriceps tendon above the kneecap',
  about: 'Takes huge loads in jumping and squatting. Isometrics quiet the pain, then slow heavy squats rebuild capacity.',
  issues: 'Jumper’s knee (patellar tendinopathy), Osgood-Schlatter',
  support: QUADS,
  aliases: 'patellar tendon jumpers knee kneecap tendon quad tendon tendinopathy osgood',
  drills: [
    ['Isometric Leg Extension', 'iso', '5 × 45 s', 'On a leg-extension machine (or with a band), hold the knee at about 60° at a hard but pain-free effort.', 'isometric leg extension patellar tendon'],
    ['Decline Squat', 'ecc', '3 × 15', 'Stand on a 25° slant board and squat slowly to about 60–90° of knee bend.', 'decline squat patellar tendinopathy'],
    ['Slow Leg Extension', 'hsr', '4 × 8', 'Lift for 3 s and lower for 3 s through a comfortable range.', 'heavy slow resistance leg extension'],
    ['Split Squat', 'hsr', '3 × 8 each side', 'Lower straight down into a lunge over 3 s and drive back up.', 'split squat'],
    ['Box Jump', 'plyo', '3 × 5', 'Jump onto a low box and step down. Only once loaded squats feel good.', 'box jump'],
  ],
});
item({
  id: 'cufftendons', name: 'Rotator Cuff Tendons', kind: 'tendon', view: [0.8, 0.25, -0.6], spots: 'shoulder', tissue: CUFF, related: 'rotatorcuff',
  structures: 'Supraspinatus, infraspinatus, teres minor and subscapularis tendons, which form a cuff around the ball of the shoulder',
  about: 'The cuff tendons squeeze the ball into the socket. Most cuff pain is a load problem and responds well to progressive strengthening.',
  issues: 'Cuff tendinopathy, partial tears, subacromial pain',
  support: 'side_delt rear_delt lower_trap serratus_ant',
  aliases: 'rotator cuff tendon supraspinatus tear tendinopathy subacromial bursitis impingement',
  drills: [
    ['Isometric Abduction', 'iso', '5 × 30 s each side', 'Stand side-on to a wall and press the back of the hand or elbow outward into it at 50% effort.', 'isometric shoulder abduction'],
    ['Band External Rotation', 'hsr', '3 × 15 each side', 'Elbow at your side and bent 90°, rotate the forearm out against a band and return slowly.', 'band external rotation'],
    ['Full-Can Raise', 'hsr', '3 × 12', 'Thumbs up, raise light dumbbells to shoulder height at 30° in front of the body.', 'full can raise'],
    ['Eccentric External Rotation', 'ecc', '3 × 10 each side', 'Use the other hand to help rotate out, then lower the weight back in over 4 s on your own.', 'eccentric external rotation'],
    ['90/90 Band Rotation', 'stab', '3 × 12 each side', 'Arm at shoulder height, elbow bent 90°, rotate the hand up and back against a band.', '90 90 external rotation band'],
  ],
});
item({
  id: 'tennis', name: 'Tennis Elbow Tendon', kind: 'tendon', view: [1, 0.1, 0.1], spots: 'lat_epi', related: 'forearms',
  structures: 'Common extensor tendon at the outside of the elbow (lateral epicondyle)',
  about: 'Gripping and lifting with the palm down loads this tendon. Slow wrist extension work is the go-to treatment.',
  issues: 'Tennis elbow (lateral epicondylalgia)',
  support: 'wrist_ext finger_ext brachioradialis forearm_deep',
  aliases: 'tennis elbow lateral epicondylitis lateral epicondyle extensor tendon outer elbow',
  drills: [
    ['Isometric Wrist Extension', 'iso', '5 × 45 s', 'Forearm on a table, palm down, press the back of the hand up into your other hand and hold.', 'isometric wrist extension tennis elbow'],
    ['Eccentric Wrist Extension', 'ecc', '3 × 15', 'Lift a light dumbbell with help from the other hand, then lower it over 3–4 s with the palm down.', 'eccentric wrist extension tennis elbow'],
    ['Tyler Twist', 'ecc', '3 × 15', 'Hold a FlexBar upright, twist it with the good hand and slowly untwist it with the sore side.', 'tyler twist flexbar'],
    ['Reverse Curl', 'hsr', '3 × 12', 'Curl a light bar or dumbbells with the palms facing down.', 'reverse curl'],
    ['Band Finger Extension', 'hsr', '3 × 20', 'Put a rubber band around the fingertips and spread the fingers open.', 'rubber band finger extension'],
  ],
});
item({
  id: 'golfers', name: 'Golfer’s Elbow Tendon', kind: 'tendon', view: [0.3, 0.1, 1], spots: 'med_epi', related: 'forearms',
  structures: 'Common flexor tendon at the inside of the elbow (medial epicondyle)',
  about: 'Gripping, pull-ups and throwing load the inner elbow. Build the wrist flexors and pronators gradually.',
  issues: 'Golfer’s elbow (medial epicondylalgia), climber’s elbow',
  support: 'wrist_flex finger_flex forearm_deep',
  aliases: 'golfers elbow medial epicondylitis medial epicondyle flexor tendon inner elbow climbers elbow',
  drills: [
    ['Isometric Wrist Flexion', 'iso', '5 × 45 s', 'Forearm on a table, palm up, press the palm up into your other hand and hold.', 'isometric wrist flexion golfers elbow'],
    ['Eccentric Wrist Flexion', 'ecc', '3 × 15', 'Palm up, lift a light dumbbell with help and lower it over 3–4 s.', 'eccentric wrist flexion golfers elbow'],
    ['Reverse Tyler Twist', 'ecc', '3 × 15', 'The FlexBar twist done in the opposite direction to load the inner elbow.', 'reverse tyler twist golfers elbow'],
    ['Dead Hang', 'iso', '3 × 20–30 s', 'Hang from a bar with straight arms and an active grip.', 'dead hang'],
    ['Pronation with Hammer', 'hsr', '3 × 12', 'Rotate a hammer or end-loaded dumbbell from thumb-up to palm-down slowly.', 'pronation hammer exercise'],
  ],
});
item({
  id: 'gluttendon', name: 'Gluteal Tendons (Outer Hip)', kind: 'tendon', view: [1, 0.1, -0.1], spots: 'gtroch', related: 'glutes',
  structures: 'Gluteus medius and minimus tendons and bursa at the greater trochanter',
  about: 'Pain at the bony point of the hip, often worse lying on that side or standing on one leg. It is a tendon problem, so load it.',
  issues: 'Gluteal tendinopathy, “trochanteric bursitis”',
  tissue: 'glute_med glute_min', support: 'tfl glute_max it_band',
  aliases: 'gluteal tendinopathy trochanteric bursitis greater trochanter outer hip pain bursa',
  drills: [
    ['Isometric Hip Abduction', 'iso', '5 × 45 s', 'Lie on your back with a band around the knees and press them out, or stand side-on to a wall and press the knee out.', 'isometric hip abduction gluteal tendinopathy'],
    ['Bridge with Band', 'hsr', '3 × 12', 'Bridge up with a band just above the knees, keeping it taut.', 'banded glute bridge'],
    ['Step-Up', 'hsr', '3 × 10 each side', 'Step onto a box, keeping the pelvis level and the knee over the foot.', 'step up'],
    ['Side Step-Down', 'ecc', '3 × 8 each side', 'Stand sideways on a step and slowly lower the outer heel to tap the floor.', 'lateral step down'],
    ['Single-Leg Stand', 'stab', '3 × 30 s each side', 'Stand on one leg with the pelvis level: no hitching or dropping the hip.', 'single leg stance hip'],
  ],
});
item({
  id: 'hamtendon', name: 'Hamstring Tendon (Sit Bone)', kind: 'tendon', view: [0.4, 0, -1], spots: 'ischial', related: 'hamstrings',
  structures: 'Proximal hamstring tendons attaching to the ischial tuberosity (sit bone)',
  about: 'A deep ache at the sit bone that is worse with sitting and hill running. Start with hip-hinge isometrics before deep stretches.',
  issues: 'Proximal hamstring tendinopathy, high hamstring strain',
  support: `${HAMS} glute_max add_magnus`,
  aliases: 'proximal hamstring tendinopathy sit bone ischial tuberosity high hamstring',
  drills: [
    ['Isometric Bridge Hold', 'iso', '5 × 30–45 s', 'Heels on a bench, lift the hips into a bridge and hold. Start with the knees bent more and straighten them as it improves.', 'hamstring bridge isometric'],
    ['Long-Lever Bridge', 'hsr', '3 × 10', 'Heels far from the hips, bridge up slowly and lower slowly.', 'long lever bridge'],
    ['Romanian Deadlift', 'hsr', '3 × 8', 'Hinge at the hips with a flat back and soft knees, lowering to mid-shin over 3 s.', 'romanian deadlift'],
    ['Nordic Curl', 'ecc', '3 × 5', 'Kneel with ankles anchored and lower the body forward as slowly as possible.', 'nordic hamstring curl'],
    ['A-Skips', 'plyo', '3 × 20 m', 'Skip with a high knee and pull the foot down to the ground under the hip.', 'a skips running drill'],
  ],
});
item({
  id: 'plantarf', name: 'Plantar Fascia', kind: 'band', view: [0.6, -0.35, -0.75], spots: 'plantar', tissue: 'foot_sole', related: 'feet',
  structures: 'Thick band of fascia along the sole from the heel to the toes, supporting the arch',
  about: 'Classic first-steps-in-the-morning heel pain. Heavy, slow heel raises with the toes lifted load it better than stretching alone.',
  issues: 'Plantar fasciitis / fasciopathy, heel spur pain',
  support: 'gastroc soleus deep_calf foot_top',
  aliases: 'plantar fasciitis fascia heel pain arch flat feet heel spur sole',
  drills: [
    ['Towel Heel Raise', 'hsr', '3 × 12', 'Stand on a step with a rolled towel under the toes so they bend up, rise over 3 s, hold 2 s, lower over 3 s.', 'rathleff heel raise towel plantar fasciitis'],
    ['Short Foot', 'iso', '3 × 10 × 5 s', 'Without curling the toes, pull the ball of the foot toward the heel to lift the arch and hold.', 'short foot exercise'],
    ['Towel Scrunches', 'hsr', '3 × 30 s', 'Scrunch a towel toward you with the toes.', 'towel scrunch'],
    ['Toe Yoga', 'mob', '2 × 10', 'Lift the big toe while the others stay down, then swap.', 'toe yoga'],
    ['Single-Leg Balance', 'stab', '3 × 30 s each side', 'Balance barefoot on one leg with a strong arch; close the eyes to make it harder.', 'single leg balance barefoot'],
  ],
});
item({
  id: 'anklelig', name: 'Ankle Ligaments', kind: 'ligament', view: [1, 0.15, 0.4], spots: 'ankle_lat', related: 'feet',
  structures: 'ATFL, CFL and PTFL on the outside of the ankle; the high-ankle (syndesmosis) ligaments',
  about: 'Sprains are the most common sports injury, and the biggest risk factor is a previous sprain. Balance training cuts that risk a lot.',
  issues: 'Rolled ankle, chronic instability, high-ankle sprain',
  support: 'peroneals tib_ant gastroc soleus',
  aliases: 'atfl ankle sprain rolled ankle lateral ligament instability high ankle syndesmosis',
  drills: [
    ['Single-Leg Balance', 'stab', '3 × 30 s each side', 'Balance on one leg; progress to eyes closed, a pillow, or catching a ball.', 'single leg balance ankle sprain'],
    ['Band Eversion', 'hsr', '3 × 15 each side', 'Loop a band around the forefoot and turn the sole outward against it slowly.', 'ankle eversion band'],
    ['Isometric Eversion', 'iso', '5 × 30 s each side', 'Sit and press the outside of the foot into a wall or the other foot.', 'isometric ankle eversion'],
    ['Clock Reaches', 'stab', '3 × 1 round each side', 'Balance on one leg and tap the other foot to the 12, 3, 6 and 9 o’clock positions.', 'star excursion balance test exercise'],
    ['Lateral Hops', 'plyo', '3 × 10 each side', 'Hop side to side over a line on one leg with quick, controlled landings.', 'single leg lateral hops ankle'],
  ],
});

export const JOINTS = J;
export const JOINT_BY_ID = Object.fromEntries(J.map((j) => [j.id, j]));
export const KIND_LABEL = { joint: 'Joint', tendon: 'Tendon', ligament: 'Ligament', band: 'Band' };

// which item a tapped spot opens (first item listing it)
export const ITEM_FOR_SPOT = {};
for (const j of J) for (const s of j.spots) ITEM_FOR_SPOT[s] ||= j.id;
ITEM_FOR_SPOT.gtroch = 'gluttendon';
ITEM_FOR_SPOT.pfj = 'knee';
ITEM_FOR_SPOT.shoulder = 'shoulder';
ITEM_FOR_SPOT.wrist = 'wrist';
// tapping a tissue that is the structure itself
export const ITEM_FOR_MUSCLE = { it_band: 'itbandt', achilles: 'achillest', hand: 'fingers' };
