// THE EXERCISE LIBRARY
// --------------------
// One exercise per line:   Name | equipment | kind
//
// Kinds:
//   (nothing)  weight and reps
//   body       bodyweight, the weight box is for anything you add
//   assist     machine-assisted, the weight is how much HELP you get
//   time       measured in seconds
//   cardio     measured in minutes
// Add "each" when you do the reps on each side.

const LIBRARY_TEXT = {
  Chest: `
    Bench press | Barbell
    Incline bench press | Barbell
    Dumbbell bench press | Dumbbell
    Incline dumbbell press | Dumbbell
    Machine chest press | Machine
    Push-up | Bodyweight | body
    Cable fly | Cable
    Pec deck fly | Machine
    Dumbbell fly | Dumbbell
    Chest dip | Bodyweight | body
    Decline bench press | Barbell
    Decline dumbbell press | Dumbbell
    Smith machine bench press | Smith machine
    Smith machine incline press | Smith machine
    Machine incline press | Machine
    Incline dumbbell fly | Dumbbell
    Low-to-high cable fly | Cable
    High-to-low cable fly | Cable
    Cable crossover | Cable
    Paused bench press | Barbell
    Wide-grip bench press | Barbell
    Reverse-grip bench press | Barbell
    Floor press | Barbell
    Neutral-grip dumbbell press | Dumbbell
    Close-grip dumbbell bench press | Dumbbell
    Hex dumbbell press | Dumbbell
    Single-arm dumbbell bench press | Dumbbell | each
    Dumbbell floor press | Dumbbell
    Decline dumbbell fly | Dumbbell
    Dumbbell pullover | Dumbbell
    Decline Smith machine press | Smith machine
    Plate-loaded chest press | Machine
    Assisted dip | Machine | assist
    Cable chest press | Cable
    Single-arm cable fly | Cable | each
    Incline push-up | Bodyweight | body
    Decline push-up | Bodyweight | body
    Knee push-up | Bodyweight | body
    Wide push-up | Bodyweight | body
    Deficit push-up | Bodyweight | body
    Single-arm push-up | Bodyweight | body each
    Clapping push-up | Bodyweight | body
    Ring push-up | Rings | body
    Band chest press | Band
    Svend press | Plate`,
  Back: `
    Lat pulldown | Cable
    Pull-up | Bodyweight | body
    Bent-over row | Barbell
    Seated cable row | Cable
    One-arm dumbbell row | Dumbbell | each
    Chin-up | Bodyweight | body
    Machine row | Machine
    T-bar row | Barbell
    Straight-arm pulldown | Cable
    Chest-supported dumbbell row | Dumbbell
    Wide-grip lat pulldown | Cable
    Close-grip lat pulldown | Cable
    Neutral-grip lat pulldown | Cable
    Underhand lat pulldown | Cable
    Single-arm lat pulldown | Cable | each
    Half-kneeling 1-arm pulldown | Cable | each
    Rope straight-arm pulldown | Cable
    Wide-grip pull-up | Bodyweight | body
    Neutral-grip pull-up | Bodyweight | body
    Machine-assisted pull-up | Machine | assist
    Machine-assisted chin-up | Machine | assist
    Band-assisted pull-up | Band | body
    Pull-up negatives | Bodyweight | body
    Foot-assisted pull-up | Bodyweight | body
    Scapular pull-up | Bodyweight | body
    Dead hang | Bodyweight | time
    Muscle-up | Bodyweight | body
    Inverted row | Bodyweight | body
    Smith machine inverted row | Smith machine | body
    Ring row | Rings | body
    TRX row | Suspension | body
    Wide-grip cable row | Cable
    Single-arm cable row | Cable | each
    Chest-supported machine row | Machine
    Single-arm machine row | Machine | each
    High machine row | Machine
    Plate-loaded row | Machine
    Chest-supported T-bar row | Machine
    Machine pullover | Machine
    Cable pullover | Cable
    Underhand barbell row | Barbell
    Pendlay row | Barbell
    Yates row | Barbell
    Seal row | Barbell
    Meadows row | Barbell | each
    Landmine row | Barbell
    Smith machine row | Smith machine
    Two-arm dumbbell row | Dumbbell
    Renegade row | Dumbbell | each
    Kettlebell row | Kettlebell | each
    Resistance band row | Band
    Resistance band pulldown | Band
    Rack pull | Barbell
    Back extension | Bodyweight | body
    Machine back extension | Machine
    Reverse hyperextension | Machine
    Superman | Bodyweight | body
    Barbell shrug | Barbell
    Dumbbell shrug | Dumbbell
    Trap bar shrug | Trap bar
    Smith machine shrug | Smith machine
    Machine shrug | Machine
    Cable shrug | Cable
    Behind-the-back barbell shrug | Barbell`,
  Shoulders: `
    Barbell overhead press | Barbell
    Dumbbell overhead press | Dumbbell
    Dumbbell lateral raise | Dumbbell
    Seated dumbbell press | Dumbbell
    Machine shoulder press | Machine
    Face pull | Cable
    Cable lateral raise | Cable | each
    Reverse pec deck | Machine
    Dumbbell rear delt fly | Dumbbell
    Arnold press | Dumbbell
    Dumbbell front raise | Dumbbell
    Upright row | Barbell
    Seated barbell press | Barbell
    Push press | Barbell
    Smith machine overhead press | Smith machine
    Seated Smith machine overhead press | Smith machine
    Behind-the-neck press | Barbell
    Z press | Barbell
    Landmine press | Barbell
    Half-kneeling landmine press | Barbell | each
    Single-arm dumbbell press | Dumbbell | each
    Seated lateral raise | Dumbbell
    Machine lateral raise | Machine
    Viking press | Machine
    Cable shoulder press | Cable
    Cable front raise | Cable
    Plate front raise | Plate
    Cable rear delt fly | Cable
    Chest-supported rear delt fly | Dumbbell
    Dumbbell upright row | Dumbbell
    Cable upright row | Cable
    Prone Y raise | Dumbbell
    Cable external rotation | Cable | each
    Cable internal rotation | Cable | each
    Side-lying dumbbell external rotation | Dumbbell | each
    Band external rotation | Band | each
    Band pull-apart | Band
    Band face pull | Band
    Band lateral raise | Band
    Kettlebell press | Kettlebell | each
    Pike push-up | Bodyweight | body
    Handstand push-up | Bodyweight | body
    Wall handstand hold | Bodyweight | time
    Scapular push-up | Bodyweight | body
    Log press | Log`,
  Biceps: `
    Dumbbell curl | Dumbbell
    Barbell curl | Barbell
    Hammer curl | Dumbbell
    EZ-bar curl | EZ bar
    Cable curl | Cable
    Preacher curl | EZ bar
    Incline dumbbell curl | Dumbbell
    Concentration curl | Dumbbell | each
    Rope hammer curl | Cable
    Machine biceps curl | Machine
    Machine preacher curl | Machine
    Alternating dumbbell curl | Dumbbell | each
    Seated dumbbell curl | Dumbbell
    Single-arm dumbbell curl | Dumbbell | each
    Dumbbell preacher curl | Dumbbell | each
    Barbell preacher curl | Barbell
    Cross-body hammer curl | Dumbbell | each
    Incline hammer curl | Dumbbell
    Spider curl | Dumbbell
    Zottman curl | Dumbbell
    Single-arm cable curl | Cable | each
    Bayesian cable curl | Cable | each
    High cable curl | Cable
    Cable preacher curl | Cable
    Reverse curl | EZ bar
    Barbell reverse curl | Barbell
    Dumbbell reverse curl | Dumbbell
    Drag curl | Barbell
    Close-grip barbell curl | Barbell
    Wide-grip barbell curl | Barbell
    Strict curl | Barbell
    Barbell curl 21s | Barbell
    Resistance band curl | Band`,
  Triceps: `
    Triceps pushdown | Cable
    Rope pushdown | Cable
    Skull crusher | EZ bar
    Close-grip bench press | Barbell
    Overhead triceps extension | Cable
    Dumbbell overhead extension | Dumbbell
    Triceps dip | Bodyweight | body
    Bench dip | Bodyweight | body
    Dumbbell kickback | Dumbbell | each
    Machine triceps extension | Machine
    Machine triceps dip | Machine
    Diamond push-up | Bodyweight | body
    Close-grip push-up | Bodyweight | body
    Single-arm pushdown | Cable | each
    Reverse-grip pushdown | Cable
    Rope overhead cable extension | Cable
    Single-arm overhead extension | Dumbbell | each
    Cable kickback | Cable | each
    Dumbbell skull crusher | Dumbbell
    EZ-bar overhead triceps extension | EZ bar
    Smith machine close-grip press | Smith machine
    JM press | Barbell
    Assisted triceps dip | Machine | assist
    Ring triceps dip | Rings | body
    Bodyweight triceps extension | Bodyweight | body
    Band pushdown | Band`,
  "Quads and legs": `
    Back squat | Barbell
    Leg press | Machine
    Leg extension | Machine
    Goblet squat | Dumbbell
    Bulgarian split squat | Dumbbell | each
    Front squat | Barbell
    Hack squat | Machine
    Walking lunge | Dumbbell | each
    Smith machine squat | Smith machine
    Hip adduction machine | Machine
    Split squat | Dumbbell | each
    Forward lunge | Dumbbell | each
    Reverse lunge | Dumbbell | each
    Step-up | Dumbbell | each
    Side lunge | Dumbbell | each
    Curtsy lunge | Dumbbell | each
    Dumbbell squat | Dumbbell
    Sumo goblet squat | Dumbbell
    Low-bar squat | Barbell
    High-bar squat | Barbell
    Paused squat | Barbell
    Box squat | Barbell
    Pin squat | Barbell
    Overhead squat | Barbell
    Zercher squat | Barbell
    Hack squat with barbell | Barbell
    Safety bar squat | Safety bar
    Trap bar squat | Trap bar
    Barbell lunge | Barbell | each
    Barbell walking lunge | Barbell | each
    Barbell reverse lunge | Barbell | each
    Barbell step-up | Barbell | each
    Smith machine split squat | Smith machine | each
    Smith machine Bulgarian split squat | Smith machine | each
    Pendulum squat | Machine
    Belt squat | Machine
    V-squat | Machine
    Reverse hack squat | Machine
    Horizontal leg press | Machine
    Vertical leg press | Machine
    Single-leg press | Machine | each
    Single-leg extension | Machine | each
    Kettlebell goblet squat | Kettlebell
    Bodyweight squat | Bodyweight | body
    Bodyweight walking lunge | Bodyweight | body each
    Bodyweight reverse lunge | Bodyweight | body each
    Bodyweight split squat | Bodyweight | body each
    Bodyweight step-up | Bodyweight | body each
    Pistol squat | Bodyweight | body each
    Cossack squat | Bodyweight | body each
    Sissy squat | Bodyweight | body
    Reverse Nordic curl | Bodyweight | body
    Step-down | Bodyweight | body each
    Wall sit | Bodyweight | time
    Copenhagen plank | Bodyweight | time each
    Jump squat | Bodyweight | body
    Jumping lunge | Bodyweight | body each
    Box jump | Bodyweight | body`,
  "Hamstrings and glutes": `
    Deadlift | Barbell
    Romanian deadlift | Barbell
    Barbell hip thrust | Barbell
    Lying leg curl | Machine
    Seated leg curl | Machine
    Hip abduction machine | Machine
    Sumo deadlift | Barbell
    Dumbbell Romanian deadlift | Dumbbell
    Trap bar deadlift | Trap bar
    Stiff-leg deadlift | Barbell
    Cable glute kickback | Cable | each
    Machine hip thrust | Machine
    Good morning | Barbell
    Glute bridge | Bodyweight | body
    Standing leg curl | Machine | each
    Kettlebell swing | Kettlebell
    Smith machine hip thrust | Smith machine
    Barbell glute bridge | Barbell
    Dumbbell hip thrust | Dumbbell
    Dumbbell deadlift | Dumbbell
    Dumbbell stiff-leg deadlift | Dumbbell
    Single-leg Romanian deadlift | Dumbbell | each
    B-stance Romanian deadlift | Dumbbell | each
    Smith machine Romanian deadlift | Smith machine
    Deficit deadlift | Barbell
    Paused deadlift | Barbell
    Snatch-grip deadlift | Barbell
    Block pull | Barbell
    Kettlebell deadlift | Kettlebell
    Cable pull-through | Cable
    Cable leg curl | Cable
    Cable hip abduction | Cable | each
    Machine glute kickback | Machine | each
    Single-leg lying leg curl | Machine | each
    Single-leg seated leg curl | Machine | each
    Dumbbell leg curl | Dumbbell
    Single-leg hip thrust | Bodyweight | body each
    Bodyweight hip thrust | Bodyweight | body
    Single-leg glute bridge | Bodyweight | body each
    Frog pump | Bodyweight | body
    Donkey kick | Bodyweight | body each
    Fire hydrant | Bodyweight | body each
    Clamshell | Band | each
    Banded lateral walk | Band | each
    Nordic curl | Bodyweight | body
    Nordic curl negatives | Bodyweight | body
    Glute-ham raise | Bodyweight | body
    45-degree hip extension | Bodyweight | body
    Stability ball leg curl | Stability ball | body`,
  Calves: `
    Standing calf raise | Machine
    Seated calf raise | Machine
    Leg press calf raise | Machine
    Smith machine calf raise | Smith machine
    Dumbbell calf raise | Dumbbell
    Bodyweight calf raise | Bodyweight | body
    Single-leg calf raise | Dumbbell | each
    Bodyweight single-leg calf raise | Bodyweight | body each
    Donkey calf raise | Machine
    Barbell calf raise | Barbell
    Dumbbell seated calf raise | Dumbbell
    Tibialis raise | Bodyweight | body`,
  Core: `
    Plank | Bodyweight | time
    Crunch | Bodyweight | body
    Hanging leg raise | Bodyweight | body
    Hanging knee raise | Bodyweight | body
    Cable crunch | Cable
    Sit-up | Bodyweight | body
    Russian twist | Plate | each
    Ab wheel rollout | Ab wheel | body
    Lying leg raise | Bodyweight | body
    Side plank | Bodyweight | time each
    Machine crunch | Machine
    Bicycle crunch | Bodyweight | body each
    Captain's chair knee raise | Bodyweight | body
    Decline sit-up | Bodyweight | body
    Decline crunch | Bodyweight | body
    Reverse crunch | Bodyweight | body
    Bodyweight Russian twist | Bodyweight | body each
    Toes-to-bar | Bodyweight | body
    Pallof press | Cable | each
    Cable woodchop | Cable | each
    Machine rotary torso | Machine | each
    Mountain climber | Bodyweight | time
    Flutter kick | Bodyweight | time
    Scissor kick | Bodyweight | time
    V-up | Bodyweight | body
    Dead bug | Bodyweight | body each
    Bird dog | Bodyweight | body each
    Hollow hold | Bodyweight | time
    L-sit | Bodyweight | time
    Dragon flag | Bodyweight | body
    Reverse plank | Bodyweight | time
    Plank with shoulder tap | Bodyweight | body
    Plank up-down | Bodyweight | body
    Oblique crunch | Bodyweight | body
    GHD sit-up | Bodyweight | body
    Dumbbell side bend | Dumbbell | each
    Landmine rotation | Barbell | each
    Stability ball crunch | Stability ball | body
    Stomach vacuum | Bodyweight | time
    Kettlebell windmill | Kettlebell | each`,
  "Forearms and carries": `
    Farmer's carry | Dumbbell | time
    Wrist curl | Dumbbell
    Reverse wrist curl | Dumbbell
    Barbell wrist curl | Barbell
    Barbell reverse wrist curl | Barbell
    Behind-the-back barbell wrist curl | Barbell
    Wrist roller | Plate
    Suitcase carry | Dumbbell | time each
    Overhead carry | Dumbbell | time
    Front rack carry | Kettlebell | time
    Trap bar carry | Trap bar | time
    Yoke carry | Strongman | time
    Plate pinch hold | Plate | time
    Hand gripper | Gripper | each`,
  Neck: `
    Neck curl | Plate
    Neck extension | Plate
    Neck harness extension | Harness
    Side neck raise | Plate`,
  "Full body and power": `
    Power clean | Barbell
    Clean and jerk | Barbell
    Snatch | Barbell
    Clean and press | Barbell
    Thruster | Barbell
    Burpee | Bodyweight | body
    Squat clean | Barbell
    Hang clean | Barbell
    Hang power clean | Barbell
    Power snatch | Barbell
    Push jerk | Barbell
    Split jerk | Barbell
    Clean pull | Barbell
    High pull | Barbell
    Dumbbell thruster | Dumbbell
    Dumbbell snatch | Dumbbell | each
    Man maker | Dumbbell
    Devil press | Dumbbell
    Kettlebell clean | Kettlebell | each
    Kettlebell snatch | Kettlebell | each
    Kettlebell clean and press | Kettlebell | each
    Turkish get-up | Kettlebell | each
    Medicine ball slam | Medicine ball
    Wall ball | Medicine ball
    Battle ropes | Ropes | time
    Sled push | Sled | time
    Sled pull | Sled | time
    Tire flip | Tire
    Atlas stone load | Strongman
    Rope climb | Rope | body
    Bear crawl | Bodyweight | time
    Inchworm | Bodyweight | body
    Broad jump | Bodyweight | body
    Tuck jump | Bodyweight | body
    Skater jump | Bodyweight | body each
    Jumping jack | Bodyweight | time
    High knees | Bodyweight | time`,
  "Stretching and mobility": `
    Standing hamstring stretch | Mat | time each
    Seated hamstring stretch | Mat | time each
    Standing quad stretch | Mat | time each
    Couch stretch | Mat | time each
    Kneeling hip flexor stretch | Mat | time each
    Figure-four stretch | Mat | time each
    Pigeon pose | Mat | time each
    Butterfly stretch | Mat | time
    Frog stretch | Mat | time
    Standing calf stretch | Mat | time each
    Lying knee-to-chest stretch | Mat | time each
    Doorway chest stretch | Mat | time each
    Lat stretch | Mat | time each
    Overhead triceps stretch | Mat | time each
    Cross-body shoulder stretch | Mat | time each
    Wrist flexor stretch | Mat | time each
    Child's pose | Mat | time
    Cobra pose | Mat | time
    Downward dog | Mat | time
    Forward fold | Mat | time
    Supine twist | Mat | time each
    Deep squat hold | Mat | time
    90/90 hip switch | Mat | body each
    Cat-cow | Mat | body
    Thread the needle | Mat | body each
    World's greatest stretch | Mat | body each
    Shoulder pass-through | Mat | body
    Arm circles | Mat | body
    Wall angel | Mat | body
    Foam roll quads | Foam roller | time
    Foam roll hamstrings | Foam roller | time
    Foam roll glutes | Foam roller | time
    Foam roll calves | Foam roller | time
    Foam roll upper back | Foam roller | time
    Foam roll lats | Foam roller | time`,
  Cardio: `
    Cardio | Any | cardio
    Treadmill walk | Machine | cardio
    Incline treadmill walk | Machine | cardio
    Treadmill run | Machine | cardio
    Stationary bike | Machine | cardio
    Elliptical | Machine | cardio
    Stair climber | Machine | cardio
    Rowing machine | Machine | cardio
    Outdoor walk | Outdoors | cardio
    Outdoor run | Outdoors | cardio
    Outdoor cycling | Outdoors | cardio
    Air bike | Machine | cardio
    Recumbent bike | Machine | cardio
    Spin class | Machine | cardio
    Ski erg | Machine | cardio
    Jump rope | Rope | cardio
    Swimming | Pool | cardio
    Hike | Outdoors | cardio
    Rucking | Outdoors | cardio
    Sprint intervals | Outdoors | cardio
    Intervals | Any | cardio
    HIIT class | Any | cardio
    Dance or cardio class | Any | cardio
    Heavy bag | Any | cardio
    Shadow boxing | Any | cardio
    Yoga | Mat | cardio
    Pilates | Any | cardio
    Rock climbing | Any | cardio
    Basketball | Any | cardio
    Soccer | Any | cardio
    Tennis | Any | cardio
    Pickleball | Any | cardio
    Sports | Any | cardio`,
};

// Less common ones. The app still knows them, so old workouts keep working, but they only show up
// in the list if you've done them, planned them or typed the whole name.
// To put one back in the list, move its line up into the list above.
const RARE_TEXT = {
  Chest: `
    Weighted push-up | Bodyweight | body
    Weighted chest dip | Bodyweight | body
    Single-arm cable press | Cable | each
    Banded push-up | Band | body
    Dip negatives | Bodyweight | body
    Tempo bench press | Barbell
    Spoto bench press | Barbell
    Pin bench press | Barbell
    Board bench press | Barbell
    Larsen bench press | Barbell
    Feet-up bench press | Barbell
    Close-grip incline bench press | Barbell
    Wide-grip incline bench press | Barbell
    Reverse-grip incline bench press | Barbell
    Paused incline bench press | Barbell
    Low-incline bench press | Barbell
    Close-grip decline bench press | Barbell
    Guillotine press | Barbell
    Bench press with chains | Barbell
    Bench press with bands | Barbell
    Football bar bench press | Football bar
    Football bar incline press | Football bar
    Cambered bar bench press | Cambered bar
    Alternating dumbbell bench press | Dumbbell | each
    Paused dumbbell bench press | Dumbbell
    Tempo dumbbell bench press | Dumbbell
    Low-incline dumbbell press | Dumbbell
    Neutral-grip incline dumbbell press | Dumbbell
    Paused incline dumbbell press | Dumbbell
    Crush-grip dumbbell press | Dumbbell
    Reverse-grip dumbbell press | Dumbbell
    Incline hex press | Dumbbell
    Single-arm dumbbell fly | Dumbbell | each
    Floor dumbbell fly | Dumbbell
    Kettlebell bench press | Kettlebell
    Kettlebell floor press | Kettlebell
    Single-arm kettlebell bench press | Kettlebell | each
    Single-arm kettlebell floor press | Kettlebell | each
    Kettlebell pullover | Kettlebell
    Wide-grip Smith machine press | Smith machine
    Reverse-grip Smith machine press | Smith machine
    Paused Smith machine press | Smith machine
    Smith machine floor press | Smith machine
    Single-arm machine chest press | Machine | each
    Decline machine chest press | Machine
    Close-grip machine chest press | Machine
    Wide-grip machine chest press | Machine
    Neutral-grip machine chest press | Machine
    Plate-loaded incline press | Machine
    Plate-loaded decline press | Machine
    Single-arm plate-loaded chest press | Machine | each
    Single-arm plate-loaded incline press | Machine | each
    Single-arm plate-loaded decline press | Machine | each
    Machine fly | Machine
    Single-arm pec deck fly | Machine | each
    Seated cable fly | Cable
    Incline cable fly | Cable
    Decline cable fly | Cable
    Lying cable fly | Cable
    Kneeling cable fly | Cable
    Mid-height cable fly | Cable
    Low-to-high single-arm cable fly | Cable | each
    High-to-low single-arm cable fly | Cable | each
    Incline cable press | Cable
    Decline cable press | Cable
    Seated cable press | Cable
    Standing cable press | Cable
    Band fly | Band
    Band crossover | Band
    Incline band press | Band
    Archer push-up | Bodyweight | body
    Spiderman push-up | Bodyweight | body
    Staggered-hand push-up | Bodyweight | body
    Tempo push-up | Bodyweight | body
    Paused push-up | Bodyweight | body
    Explosive push-up | Bodyweight | body
    T push-up | Bodyweight | body
    TRX push-up | Suspension | body
    Medicine ball push-up | Medicine ball | body
    Stability ball push-up | Stability ball | body
    Hindu push-up | Bodyweight | body
    Pseudo planche push-up | Bodyweight | body
    Kettlebell push-up | Kettlebell | body
    Parallette push-up | Bodyweight | body
    Wall push-up | Bodyweight | body
    Weighted decline push-up | Bodyweight | body
    Deficit decline push-up | Bodyweight | body
    Push-up negatives | Bodyweight | body
    Push-up hold | Bodyweight | time
    Ring chest dip | Rings | body
    Band-assisted dip | Band | body
    TRX fly | Suspension | body
    Ring fly | Rings | body
    Standing landmine chest press | Barbell
    Half-kneeling landmine chest press | Barbell | each
    Kneeling landmine chest press | Barbell
    Single-arm landmine chest press | Barbell | each
    Landmine fly | Barbell
    Plate pinch press | Plate
    Medicine ball chest pass | Medicine ball
    Cable fly on bench | Cable
    Dumbbell squeeze press | Dumbbell
    Incline Smith machine bench press, close grip | Smith machine
    Low-incline Smith machine press | Smith machine
    Incline pec deck fly | Machine
    Iso-lateral chest press | Machine
    Dumbbell fly press | Dumbbell
    Incline dumbbell pullover | Dumbbell
    Barbell pullover | Barbell
    Sliding push-up | Sliders | body
    Fingertip push-up | Bodyweight | body
    Knuckle push-up | Bodyweight | body
    Assisted single-arm push-up | Bodyweight | body each
    Dive bomber push-up | Bodyweight | body
    Hand-release push-up | Bodyweight | body
    Bear push-up | Bodyweight | body
    Knee push-up negatives | Bodyweight | body
    Assisted chest dip | Machine | assist
    Kneeling cable press | Cable
    Speed push-up | Bodyweight | body`,
  Back: `
    Weighted back extension | Bodyweight | body
    Weighted chin-up | Bodyweight | body
    Weighted pull-up | Bodyweight | body
    Chin-up negatives | Bodyweight | body
    Close-grip pull-up | Bodyweight | body
    Archer pull-up | Bodyweight | body
    Commando pull-up | Bodyweight | body
    L-sit pull-up | Bodyweight | body
    Towel pull-up | Bodyweight | body
    Ring pull-up | Rings | body
    Paused pull-up | Bodyweight | body
    Tempo pull-up | Bodyweight | body
    Mixed-grip pull-up | Bodyweight | body
    Chest-to-bar pull-up | Bodyweight | body
    Behind-the-neck pull-up | Bodyweight | body
    Explosive pull-up | Bodyweight | body
    Kipping pull-up | Bodyweight | body
    Typewriter pull-up | Bodyweight | body
    Close-grip chin-up | Bodyweight | body
    Wide-grip chin-up | Bodyweight | body
    Ring chin-up | Rings | body
    Paused chin-up | Bodyweight | body
    L-sit chin-up | Bodyweight | body
    Foot-assisted chin-up | Bodyweight | body
    Foot-assisted neutral-grip pull-up | Bodyweight | body
    Band-assisted chin-up | Band | body
    Band-assisted neutral-grip pull-up | Band | body
    Machine-assisted neutral-grip pull-up | Machine | assist
    Neutral-grip pull-up negatives | Bodyweight | body
    Wide-grip pull-up negatives | Bodyweight | body
    Weighted pull-up negatives | Bodyweight | body
    Pull-up top hold | Bodyweight | time
    Chin-up top hold | Bodyweight | time
    Active hang | Bodyweight | time
    Single-arm hang | Bodyweight | time each
    Ring muscle-up | Rings | body
    Behind-the-neck lat pulldown | Cable
    Paused lat pulldown | Cable
    Kneeling lat pulldown | Cable
    Rope lat pulldown | Cable
    V-bar lat pulldown | Cable
    MAG-grip lat pulldown | Cable
    Half-kneeling two-arm pulldown | Cable
    Plate-loaded lat pulldown | Machine
    Single-arm plate-loaded lat pulldown | Machine | each
    Single-arm straight-arm pulldown | Cable | each
    Incline bench straight-arm pulldown | Cable
    Kneeling straight-arm pulldown | Cable
    Lying cable pullover | Cable
    Paused barbell row | Barbell
    Tempo barbell row | Barbell
    Wide-grip barbell row | Barbell
    Deadstop barbell row | Barbell
    Snatch-grip barbell row | Barbell
    Single-arm landmine row | Barbell | each
    Helms row | Dumbbell
    Kroc row | Dumbbell | each
    Incline dumbbell row | Dumbbell
    Single-arm chest-supported dumbbell row | Dumbbell | each
    Deadstop dumbbell row | Dumbbell | each
    Tripod dumbbell row | Dumbbell | each
    Split-stance dumbbell row | Dumbbell | each
    Underhand dumbbell row | Dumbbell
    Dumbbell seal row | Dumbbell
    Elbow-out dumbbell row | Dumbbell | each
    Gorilla row | Kettlebell | each
    Double kettlebell row | Kettlebell
    Single-arm deadstop kettlebell row | Kettlebell | each
    Close-grip cable row | Cable
    Neutral-grip cable row | Cable
    Underhand cable row | Cable
    Rope cable row | Cable
    Paused cable row | Cable
    Standing cable row | Cable
    Half-kneeling cable row | Cable | each
    Kneeling cable row | Cable
    High cable row | Cable
    Low cable row | Cable
    Single-arm standing cable row | Cable | each
    Single-arm half-kneeling cable row | Cable | each
    Single-arm high cable row | Cable | each
    Chest-supported cable row | Cable
    Low machine row | Machine
    Wide-grip machine row | Machine
    Neutral-grip machine row | Machine
    Plate-loaded high row | Machine
    Plate-loaded low row | Machine
    Single-arm plate-loaded row | Machine | each
    Single-arm plate-loaded high row | Machine | each
    Single-arm plate-loaded low row | Machine | each
    Single-arm Smith machine row | Smith machine | each
    Underhand Smith machine row | Smith machine
    Wide-grip Smith machine row | Smith machine
    Underhand inverted row | Bodyweight | body
    Wide-grip inverted row | Bodyweight | body
    Feet-elevated inverted row | Bodyweight | body
    Single-arm inverted row | Bodyweight | body each
    Paused inverted row | Bodyweight | body
    Table inverted row | Bodyweight | body
    Underhand Smith machine inverted row | Smith machine | body
    Feet-elevated Smith machine inverted row | Smith machine | body
    Single-arm TRX row | Suspension | body each
    Feet-elevated TRX row | Suspension | body
    Single-arm band row | Band | each
    Seated band row | Band
    Bent-over band row | Band
    High band row | Band
    Single-arm band pulldown | Band | each
    Kneeling band pulldown | Band
    Straight-arm band pulldown | Band
    Band pullover | Band
    Snatch-grip rack pull | Barbell
    Trap bar rack pull | Trap bar
    Single-leg back extension | Bodyweight | body each
    Seated good morning | Barbell
    Jefferson curl | Dumbbell
    Prone cobra | Bodyweight | time
    Superman hold | Bodyweight | time
    Front lever tuck hold | Bodyweight | time
    Front lever hold | Bodyweight | time
    Front lever row | Bodyweight | body
    Prone lat pull | Bodyweight | body
    Lat pulldown to front, leaning back | Cable
    Single-arm lat pulldown, neutral grip | Cable | each
    Cable lat prayer | Cable
    Kayak row | Cable | each
    Machine T-bar row | Machine
    Wide-grip T-bar row | Barbell
    Close-grip T-bar row | Barbell
    Dumbbell pullover for lats | Dumbbell
    Bear row | Barbell | each
    Batwing row | Dumbbell
    Dumbbell high row | Dumbbell
    Seated cable row, wide neutral grip | Cable
    Iso-lateral high row | Machine
    Iso-lateral low row | Machine
    Assisted wide-grip pull-up | Machine | assist
    Sternum pull-up | Bodyweight | body
    Half pull-up | Bodyweight | body
    Jumping pull-up | Bodyweight | body
    Scapular row | Bodyweight | body
    Scapular pulldown | Cable
    Rhomboid pull | Dumbbell
    45-degree back extension | Bodyweight | body
    Stability ball back extension | Stability ball | body
    Back extension hold | Bodyweight | time
    Bird dog row | Dumbbell | each
    Swimmer | Bodyweight | time
    Snatch-grip barbell shrug | Barbell
    Overhead barbell shrug | Barbell
    Paused barbell shrug | Barbell
    Seated dumbbell shrug | Dumbbell
    Incline dumbbell shrug | Dumbbell
    Single-arm dumbbell shrug | Dumbbell | each
    Kettlebell shrug | Kettlebell
    Plate shrug | Plate
    Single-arm cable shrug | Cable | each
    Kelso shrug | Dumbbell
    Farmer's walk shrug | Dumbbell
    Calf machine shrug | Machine`,
  Shoulders: `
    Leaning lateral raise | Dumbbell | each
    Prone T raise | Dumbbell
    Scaption raise | Dumbbell
    Cuban press | Dumbbell
    Paused overhead press | Barbell
    Tempo overhead press | Barbell
    Overhead pin press | Barbell
    Klokov press | Barbell
    Bradford press | Barbell
    Kneeling barbell press | Barbell
    Football bar overhead press | Football bar
    Axle press | Axle bar
    Neutral-grip dumbbell shoulder press | Dumbbell
    Alternating dumbbell shoulder press | Dumbbell | each
    Half-kneeling dumbbell shoulder press | Dumbbell | each
    Tall-kneeling dumbbell shoulder press | Dumbbell
    Single-arm seated dumbbell shoulder press | Dumbbell | each
    Dumbbell Z press | Dumbbell
    Seated Arnold press | Dumbbell
    Single-arm Arnold press | Dumbbell | each
    Dumbbell push press | Dumbbell
    Dumbbell W press | Dumbbell
    Dumbbell Scott press | Dumbbell
    Double kettlebell shoulder press | Kettlebell
    Half-kneeling kettlebell shoulder press | Kettlebell | each
    Seated kettlebell shoulder press | Kettlebell
    Bottoms-up kettlebell shoulder press | Kettlebell | each
    Kettlebell Z press | Kettlebell
    Kettlebell push press | Kettlebell | each
    Kettlebell halo | Kettlebell | each
    Kettlebell arm bar | Kettlebell | each
    Single-arm Smith machine overhead press | Smith machine | each
    Behind-the-neck Smith machine overhead press | Smith machine
    Single-arm machine shoulder press | Machine | each
    Neutral-grip machine shoulder press | Machine
    Plate-loaded machine shoulder press | Machine
    Standing landmine press | Barbell | each
    Kneeling landmine press | Barbell | each
    Two-arm landmine press | Barbell
    Single-arm cable shoulder press | Cable | each
    Seated cable shoulder press | Cable
    Half-kneeling cable shoulder press | Cable | each
    Band overhead press | Band
    Band front raise | Band
    Band rear delt fly | Band
    Band upright row | Band
    Band Y raise | Band
    Band W raise | Band
    Band internal rotation | Band | each
    Single-arm dumbbell lateral raise | Dumbbell | each
    Incline dumbbell lateral raise | Dumbbell
    Lying dumbbell lateral raise | Dumbbell
    Partial dumbbell lateral raise | Dumbbell
    Paused dumbbell lateral raise | Dumbbell
    Cheat dumbbell lateral raise | Dumbbell
    Bent-arm dumbbell lateral raise | Dumbbell
    Chest-supported dumbbell lateral raise | Dumbbell
    Kettlebell lateral raise | Kettlebell
    Behind-the-back cable lateral raise | Cable | each
    Leaning cable lateral raise | Cable | each
    Two-arm cable lateral raise | Cable
    Cross-body cable lateral raise | Cable | each
    Single-arm machine lateral raise | Machine | each
    Standing machine lateral raise | Machine
    Seated machine lateral raise | Machine
    Alternating dumbbell front raise | Dumbbell | each
    Incline dumbbell front raise | Dumbbell
    Seated dumbbell front raise | Dumbbell
    Neutral-grip dumbbell front raise | Dumbbell
    Barbell front raise | Barbell
    Rope cable front raise | Cable
    Single-arm cable front raise | Cable | each
    Plate halo | Plate
    Plate bus driver | Plate
    Seated rear delt fly | Dumbbell
    Incline rear delt fly | Dumbbell
    Single-arm rear delt fly | Dumbbell | each
    Lying rear delt fly | Dumbbell
    Single-arm cable rear delt fly | Cable | each
    Crossed cable rear delt fly | Cable
    Lying cable rear delt fly | Cable
    Single-arm reverse pec deck | Machine | each
    Rear delt row | Dumbbell
    Barbell rear delt row | Barbell
    Cable rear delt row | Cable
    Machine rear delt row | Machine
    Kneeling face pull | Cable
    Half-kneeling face pull | Cable
    Seated face pull | Cable
    Lying face pull | Cable
    High face pull | Cable
    Low face pull | Cable
    Single-arm face pull | Cable | each
    TRX face pull | Suspension | body
    TRX Y fly | Suspension | body
    TRX T fly | Suspension | body
    Kettlebell upright row | Kettlebell
    EZ-bar upright row | EZ bar
    Smith machine upright row | Smith machine
    Wide-grip barbell upright row | Barbell
    Rope upright row | Cable
    Single-arm dumbbell upright row | Dumbbell | each
    Seated dumbbell external rotation | Dumbbell | each
    Standing dumbbell external rotation | Dumbbell | each
    90/90 cable external rotation | Cable | each
    Prone W raise | Dumbbell
    Prone I raise | Dumbbell
    Incline Y raise | Dumbbell
    Incline T raise | Dumbbell
    Cable Y raise | Cable
    Cable W raise | Cable
    Cable scaption raise | Cable
    Scapular wall slide | Bodyweight | body
    Serratus wall slide | Band | body
    Serratus punch | Band | body
    Prone swimmer | Bodyweight | body
    Elevated pike push-up | Bodyweight | body
    Deficit pike push-up | Bodyweight | body
    Wall handstand push-up | Bodyweight | body
    Freestanding handstand push-up | Bodyweight | body
    Deficit handstand push-up | Bodyweight | body
    Freestanding handstand hold | Bodyweight | time
    Pike hold | Bodyweight | time
    Handstand push-up negatives | Bodyweight | body
    Wall walk | Bodyweight | body
    Handstand shoulder tap | Bodyweight | body
    Bear hold shoulder tap | Bodyweight | body
    Medicine ball overhead throw | Medicine ball
    Around the world | Dumbbell
    Dumbbell lateral raise to front raise | Dumbbell
    Lateral raise 21s | Dumbbell
    Lateral raise hold | Dumbbell | time
    Lu raise | Plate
    Cable Y raise on bench | Cable
    Dumbbell Y press | Dumbbell
    Barbell Z press, seated on floor | Barbell
    Smith machine push press | Smith machine
    Reverse-grip barbell press | Barbell
    Dumbbell high incline press | Dumbbell
    Barbell high incline press | Barbell
    Smith machine high incline press | Smith machine
    Reverse fly on stability ball | Dumbbell
    Powell raise | Dumbbell | each
    Trap-3 raise | Dumbbell | each
    Band external rotation at 90 degrees | Band | each
    Band pull-apart, underhand | Band
    Band pull-apart, overhead | Band
    Band pull-apart, diagonal | Band | each`,
  Biceps: `
    Seated barbell curl | Barbell
    Paused barbell curl | Barbell
    Tempo barbell curl | Barbell
    Cheat barbell curl | Barbell
    Wide-grip EZ-bar curl | EZ bar
    Close-grip EZ-bar curl | EZ bar
    Seated EZ-bar curl | EZ bar
    Lying EZ-bar curl | EZ bar
    Paused dumbbell curl | Dumbbell
    Tempo dumbbell curl | Dumbbell
    Supinating dumbbell curl | Dumbbell
    Wide dumbbell curl | Dumbbell
    Lying dumbbell curl | Dumbbell
    Prone incline dumbbell curl | Dumbbell
    Seated hammer curl | Dumbbell
    Alternating hammer curl | Dumbbell | each
    Single-arm hammer curl | Dumbbell | each
    Incline alternating dumbbell curl | Dumbbell | each
    Seated alternating dumbbell curl | Dumbbell | each
    Waiter curl | Dumbbell
    Pinwheel curl | Dumbbell | each
    Kettlebell curl | Kettlebell
    Single-arm kettlebell curl | Kettlebell | each
    Kettlebell hammer curl | Kettlebell
    Single-arm cable preacher curl | Cable | each
    Hammer preacher curl | Dumbbell
    Reverse preacher curl | EZ bar
    Barbell spider curl | Barbell
    EZ-bar spider curl | EZ bar
    Cable spider curl | Cable
    EZ-bar drag curl | EZ bar
    Dumbbell drag curl | Dumbbell
    Smith machine drag curl | Smith machine
    Cable drag curl | Cable
    EZ-bar cable curl | Cable
    Rope cable curl | Cable
    Straight-bar cable curl | Cable
    Seated cable curl | Cable
    Lying cable curl | Cable
    Kneeling cable curl | Cable
    Incline cable curl | Cable
    Alternating cable curl | Cable | each
    Single-arm high cable curl | Cable | each
    Behind-the-back cable curl | Cable
    Overhead cable curl | Cable
    Single-arm rope hammer curl | Cable | each
    Single-arm cable hammer curl | Cable | each
    Cable reverse curl | Cable
    Machine reverse curl | Machine
    Single-arm machine biceps curl | Machine | each
    Plate-loaded machine biceps curl | Machine
    Cable concentration curl | Cable | each
    Dumbbell curl 21s | Dumbbell
    Band hammer curl | Band
    Band preacher curl | Band
    Single-arm band curl | Band | each
    TRX biceps curl | Suspension | body
    Ring biceps curl | Rings | body
    Biceps curl hold | Dumbbell | time
    Bayesian curl, both arms | Cable
    Dumbbell Bayesian curl | Dumbbell | each
    Dumbbell hammer curl 21s | Dumbbell
    EZ-bar curl 21s | EZ bar
    Rope hammer curl, high pulley | Cable
    Incline cable curl, single-arm | Cable | each
    Towel curl | Kettlebell
    Chin-up curl | Bodyweight | body
    Inverted row curl | Bodyweight | body
    Axle curl | Axle bar
    Football bar hammer curl | Football bar`,
  Triceps: `
    Weighted triceps dip | Bodyweight | body
    Straight-bar pushdown | Cable
    V-bar pushdown | Cable
    EZ-bar pushdown | Cable
    Kneeling pushdown | Cable
    Cross-body cable pushdown | Cable
    Single-arm rope pushdown | Cable | each
    Single-arm reverse-grip pushdown | Cable | each
    Straight-bar overhead cable extension | Cable
    Single-arm overhead cable extension | Cable | each
    Kneeling overhead cable extension | Cable
    Incline overhead cable extension | Cable
    Lying overhead cable extension | Cable
    Cross-body overhead cable extension | Cable | each
    Barbell overhead triceps extension | Barbell
    Seated EZ-bar overhead triceps extension | EZ bar
    Seated dumbbell overhead triceps extension | Dumbbell
    Kettlebell overhead triceps extension | Kettlebell
    Band overhead triceps extension | Band
    Plate overhead triceps extension | Plate
    Seated single-arm dumbbell extension | Dumbbell | each
    Lying single-arm dumbbell extension | Dumbbell | each
    Barbell skull crusher | Barbell
    Incline skull crusher | EZ bar
    Decline skull crusher | EZ bar
    Cable skull crusher | Cable
    Single-arm dumbbell skull crusher | Dumbbell | each
    Kettlebell skull crusher | Kettlebell
    Smith machine skull crusher | Smith machine
    Floor skull crusher | EZ bar
    Neutral-grip skull crusher | Dumbbell
    PJR pullover | Dumbbell
    Tate press | Dumbbell
    Rolling dumbbell extension | Dumbbell
    Cross-body dumbbell extension | Dumbbell | each
    Close-grip floor press | Barbell
    Close-grip pin press | Barbell
    Close-grip board press | Barbell
    Smith machine JM press | Smith machine
    Two-arm dumbbell kickback | Dumbbell
    Band kickback | Band
    Paused triceps dip | Bodyweight | body
    Straight-bar triceps dip | Bodyweight | body
    Weighted bench dip | Bodyweight | body
    Feet-elevated bench dip | Bodyweight | body
    Triceps dip negatives | Bodyweight | body
    Single-arm machine triceps extension | Machine | each
    Overhead machine triceps extension | Machine
    Plate-loaded machine triceps extension | Machine
    Single-arm band pushdown | Band | each
    Reverse-grip band pushdown | Band
    TRX triceps extension | Suspension | body
    Ring triceps extension | Rings | body
    Incline diamond push-up | Bodyweight | body
    Knee diamond push-up | Bodyweight | body
    Decline diamond push-up | Bodyweight | body
    Sphinx push-up | Bodyweight | body
    Katana triceps extension | Cable | each
    JM press with dumbbells | Dumbbell
    Close-grip Smith machine incline press | Smith machine
    French press | EZ bar
    Incline dumbbell triceps extension | Dumbbell
    California press | Barbell
    Football bar skull crusher | Football bar
    Close-grip dumbbell press | Dumbbell
    Triceps pushdown 21s | Cable
    Dip machine, seated | Machine
    Bench dip with bent knees | Bodyweight | body
    Tiger bend push-up | Bodyweight | body
    Korean dip | Bodyweight | body`,
  "Quads and legs": `
    Kettlebell front squat | Kettlebell
    Smith machine front squat | Smith machine
    Barbell split squat | Barbell | each
    Smith machine reverse lunge | Smith machine | each
    Assisted pistol squat | Bodyweight | body each
    Spanish squat | Band
    Tempo squat | Barbell
    Pause box squat | Barbell
    Wide-stance squat | Barbell
    Narrow-stance squat | Barbell
    Heels-elevated squat | Barbell
    Cambered bar squat | Barbell
    1.5-rep squat | Barbell
    Banded squat | Barbell
    Cross-arm front squat | Barbell
    Paused front squat | Barbell
    Heels-elevated front squat | Barbell
    Tempo front squat | Barbell
    Zombie front squat | Barbell
    Anderson squat | Barbell
    Safety bar box squat | Safety bar
    Safety bar split squat | Safety bar | each
    Landmine squat | Barbell
    Landmine goblet squat | Barbell
    Landmine hack squat | Barbell
    Landmine reverse lunge | Barbell | each
    Landmine split squat | Barbell | each
    Heels-elevated goblet squat | Dumbbell
    Paused goblet squat | Dumbbell
    Tempo goblet squat | Dumbbell
    Banded goblet squat | Dumbbell
    Sumo dumbbell squat | Dumbbell
    Front-rack dumbbell squat | Dumbbell
    Heels-elevated dumbbell squat | Dumbbell
    Suitcase dumbbell squat | Dumbbell
    Double kettlebell front squat | Kettlebell
    Kettlebell sumo squat | Kettlebell
    Kettlebell overhead squat | Kettlebell
    Heels-elevated Smith machine squat | Smith machine
    Wide-stance Smith machine squat | Smith machine
    Narrow-stance Smith machine squat | Smith machine
    Paused Smith machine squat | Smith machine
    Smith machine box squat | Smith machine
    Sumo Smith machine squat | Smith machine
    Smith machine hack squat | Smith machine
    Narrow-stance hack squat | Machine
    Paused hack squat | Machine
    Single-leg hack squat | Machine | each
    Reverse V-squat | Machine
    Wide-stance leg press | Machine
    Narrow-stance leg press | Machine
    High-foot leg press | Machine
    Low-foot leg press | Machine
    Paused leg press | Machine
    Paused leg extension | Machine
    Toes-in leg extension | Machine
    Toes-out leg extension | Machine
    Leaning-back leg extension | Machine
    Cable leg extension | Cable | each
    Band leg extension | Band | each
    Dumbbell leg extension | Dumbbell
    Paused split squat | Dumbbell | each
    Heels-elevated split squat | Dumbbell | each
    Front-foot-elevated split squat | Dumbbell | each
    Goblet split squat | Dumbbell | each
    Kettlebell split squat | Kettlebell | each
    TRX split squat | Suspension | body each
    Zercher split squat | Barbell | each
    Cable split squat | Cable | each
    Isometric split squat hold | Bodyweight | time each
    Bodyweight Bulgarian split squat | Bodyweight | body each
    Barbell Bulgarian split squat | Barbell | each
    Kettlebell Bulgarian split squat | Kettlebell | each
    Goblet Bulgarian split squat | Dumbbell | each
    Front-rack Bulgarian split squat | Dumbbell | each
    Paused Bulgarian split squat | Dumbbell | each
    Deficit Bulgarian split squat | Dumbbell | each
    Safety bar Bulgarian split squat | Safety bar | each
    Cable Bulgarian split squat | Cable | each
    TRX Bulgarian split squat | Suspension | body each
    Kettlebell walking lunge | Kettlebell | each
    Goblet walking lunge | Dumbbell | each
    Overhead walking lunge | Plate | each
    Front-rack walking lunge | Dumbbell | each
    Lateral walking lunge | Bodyweight | body each
    Sandbag walking lunge | Sandbag | each
    Zercher walking lunge | Barbell | each
    Deficit reverse lunge | Dumbbell | each
    Goblet reverse lunge | Dumbbell | each
    Front-rack reverse lunge | Dumbbell | each
    Kettlebell reverse lunge | Kettlebell | each
    Cable reverse lunge | Cable | each
    Safety bar reverse lunge | Safety bar | each
    Bodyweight forward lunge | Bodyweight | body each
    Barbell forward lunge | Barbell | each
    Goblet forward lunge | Dumbbell | each
    Kettlebell forward lunge | Kettlebell | each
    TRX forward lunge | Suspension | body each
    Bodyweight side lunge | Bodyweight | body each
    Goblet side lunge | Dumbbell | each
    Kettlebell side lunge | Kettlebell | each
    Sliding side lunge | Sliders | body each
    Landmine side lunge | Barbell | each
    Barbell side lunge | Barbell | each
    Bodyweight curtsy lunge | Bodyweight | body each
    Barbell curtsy lunge | Barbell | each
    Smith machine curtsy lunge | Smith machine | each
    Clock lunge | Bodyweight | body each
    Pendulum lunge | Bodyweight | body each
    Smith machine step-up | Smith machine | each
    Lateral step-up | Dumbbell | each
    Crossover step-up | Dumbbell | each
    Kettlebell step-up | Kettlebell | each
    Goblet step-up | Dumbbell | each
    High-box step-up | Dumbbell | each
    Explosive step-up | Bodyweight | body each
    Lateral step-down | Bodyweight | body each
    Forward step-down | Bodyweight | body each
    Dumbbell step-down | Dumbbell | each
    Heel-tap step-down | Bodyweight | body each
    Peterson step-up | Bodyweight | body each
    Poliquin step-up | Dumbbell | each
    Weighted Cossack squat | Kettlebell | each
    Box pistol squat | Bodyweight | body each
    Weighted pistol squat | Bodyweight | body each
    TRX pistol squat | Suspension | body each
    Counterbalance pistol squat | Dumbbell | each
    Shrimp squat | Bodyweight | body each
    Skater squat | Bodyweight | body each
    Single-leg box squat | Bodyweight | body each
    Single-leg wall sit | Bodyweight | time each
    Weighted sissy squat | Bodyweight | body
    Assisted sissy squat | Bodyweight | body
    Assisted reverse Nordic curl | Band | body
    Bodyweight box squat | Bodyweight | body
    Paused bodyweight squat | Bodyweight | body
    Prisoner squat | Bodyweight | body
    Sumo bodyweight squat | Bodyweight | body
    TRX squat | Suspension | body
    Band squat | Band | body
    Heels-elevated bodyweight squat | Bodyweight | body
    Hindu squat | Bodyweight | body
    Squat hold | Bodyweight | time
    Weighted wall sit | Plate | time
    Cable hip adduction | Cable | each
    Band hip adduction | Band | each
    Side-lying hip adduction | Bodyweight | body each
    Short Copenhagen plank | Bodyweight | time each
    Long Copenhagen plank | Bodyweight | time each
    Copenhagen adduction raise | Bodyweight | body each
    Terminal knee extension | Band | each
    Backward sled drag | Sled | time
    Banded hip flexor raise | Band | each
    Cable hip flexion | Cable | each
    Standing knee raise | Bodyweight | body each
    Belt squat march | Machine | time
    Belt squat with dip belt | Plate
    Belt squat split squat | Machine | each
    Narrow-stance belt squat | Machine
    Wide-stance belt squat | Machine
    Single-leg pendulum squat | Machine | each
    Super squat machine | Machine
    Lever squat machine | Machine
    Dumbbell front squat | Dumbbell
    Dumbbell overhead squat | Dumbbell
    Cyclist squat | Barbell
    Smith machine cyclist squat | Smith machine
    Smith machine sissy squat | Smith machine
    Smith machine walking lunge step | Smith machine | each
    Smith machine forward lunge | Smith machine | each
    Smith machine Zercher squat | Smith machine
    Smith machine side lunge | Smith machine | each
    Front-foot-elevated Smith machine split squat | Smith machine | each
    Front-foot-elevated reverse lunge | Dumbbell | each
    Barbell front-rack lunge | Barbell | each
    Barbell overhead lunge | Barbell | each
    Split squat jump | Bodyweight | body
    Lunge with rotation | Medicine ball | each
    Lunge matrix | Bodyweight | body each
    ATG split squat | Bodyweight | body each
    Hawaiian squat | Bodyweight | body each
    Dragon squat | Bodyweight | body each
    Bodyweight pulse squat | Bodyweight | body
    Squat to stand | Bodyweight | body
    Sit to stand from chair | Bodyweight | body
    Wall squat with ball | Stability ball | body
    Leg press, feet wide and high | Machine
    Leg extension hold | Machine | time
    Leg extension negatives | Machine | each
    Straight-leg raise | Bodyweight | body each
    Standing hip adduction machine | Machine | each
    Ball squeeze | Bodyweight | time
    Slant board step-down | Bodyweight | body each
    Tibial rotation | Band | each`,
  "Hamstrings and glutes": `
    Smith machine deadlift | Smith machine
    Sliding leg curl | Sliders | body
    Band-assisted Nordic curl | Band | body
    Tempo deadlift | Barbell
    Touch-and-go deadlift | Barbell
    Axle deadlift | Axle bar
    Banded deadlift | Barbell
    Jefferson deadlift | Barbell
    Suitcase deadlift | Barbell | each
    Paused sumo deadlift | Barbell
    Deficit sumo deadlift | Barbell
    Semi-sumo deadlift | Barbell
    High-handle trap bar deadlift | Trap bar
    Low-handle trap bar deadlift | Trap bar
    Deficit trap bar deadlift | Trap bar
    Paused trap bar deadlift | Trap bar
    Trap bar Romanian deadlift | Trap bar
    Sumo dumbbell deadlift | Dumbbell
    Single-leg dumbbell deadlift | Dumbbell | each
    Suitcase dumbbell deadlift | Dumbbell
    Sumo kettlebell deadlift | Kettlebell
    Double kettlebell deadlift | Kettlebell
    Suitcase kettlebell deadlift | Kettlebell
    Single-leg kettlebell deadlift | Kettlebell | each
    Sumo Smith machine deadlift | Smith machine
    Stiff-leg Smith machine deadlift | Smith machine
    Landmine deadlift | Barbell
    Landmine Romanian deadlift | Barbell
    Cable deadlift | Cable
    Snatch-grip Romanian deadlift | Barbell
    Paused Romanian deadlift | Barbell
    Deficit Romanian deadlift | Barbell
    Tempo Romanian deadlift | Barbell
    Banded Romanian deadlift | Barbell
    Kettlebell Romanian deadlift | Kettlebell
    Cable Romanian deadlift | Cable
    Single-arm dumbbell Romanian deadlift | Dumbbell | each
    Staggered-stance dumbbell Romanian deadlift | Dumbbell | each
    B-stance Smith machine Romanian deadlift | Smith machine | each
    Barbell single-leg Romanian deadlift | Barbell | each
    Kettlebell single-leg Romanian deadlift | Kettlebell | each
    Cable single-leg Romanian deadlift | Cable | each
    Smith machine single-leg Romanian deadlift | Smith machine | each
    Landmine single-leg Romanian deadlift | Barbell | each
    Bodyweight single-leg Romanian deadlift | Bodyweight | body each
    Assisted single-leg Romanian deadlift | Bodyweight | body each
    Deficit stiff-leg deadlift | Barbell
    Safety bar good morning | Safety bar
    Banded good morning | Band
    Wide-stance good morning | Barbell
    Dumbbell good morning | Dumbbell
    Smith machine good morning | Smith machine
    Cable good morning | Cable
    Paused barbell hip thrust | Barbell
    Banded barbell hip thrust | Barbell
    Feet-elevated barbell hip thrust | Barbell
    B-stance barbell hip thrust | Barbell | each
    1.5-rep barbell hip thrust | Barbell
    Band hip thrust | Band
    Kettlebell hip thrust | Kettlebell
    Cable hip thrust | Cable
    Landmine hip thrust | Barbell
    Paused Smith machine hip thrust | Smith machine
    B-stance Smith machine hip thrust | Smith machine | each
    Banded Smith machine hip thrust | Smith machine
    Single-leg Smith machine hip thrust | Smith machine | each
    Single-leg dumbbell hip thrust | Dumbbell | each
    B-stance dumbbell hip thrust | Dumbbell | each
    Single-leg machine hip thrust | Machine | each
    Paused glute bridge | Bodyweight | body
    Banded glute bridge | Band
    Dumbbell glute bridge | Dumbbell
    Feet-elevated glute bridge | Bodyweight | body
    Stability ball glute bridge | Stability ball | body
    Smith machine glute bridge | Smith machine
    Machine glute bridge | Machine
    Marching glute bridge | Bodyweight | body
    Glute bridge hold | Bodyweight | time
    Single-leg glute bridge hold | Bodyweight | time each
    Weighted frog pump | Dumbbell
    Band pull-through | Band
    Kettlebell pull-through | Kettlebell
    Bent-knee cable glute kickback | Cable | each
    Standing cable glute kickback | Cable | each
    Kneeling cable glute kickback | Cable | each
    Band glute kickback | Band | each
    Smith machine glute kickback | Smith machine | each
    Banded donkey kick | Band | each
    Banded fire hydrant | Band | each
    Leaning-forward hip abduction machine | Machine
    Leaning-back hip abduction machine | Machine
    Standing hip abduction machine | Machine
    Band hip abduction | Band | each
    Seated band hip abduction | Band
    Side-lying hip abduction | Bodyweight | body each
    Standing hip abduction | Bodyweight | body each
    Weighted clamshell | Dumbbell | each
    Banded clamshell | Band | each
    Banded monster walk | Band | body
    Banded squat walk | Band | body
    Cable lateral step | Cable | each
    Single-arm kettlebell swing | Kettlebell | each
    Double kettlebell swing | Kettlebell
    American kettlebell swing | Kettlebell
    Dumbbell swing | Dumbbell
    Banded kettlebell swing | Kettlebell
    Paused lying leg curl | Machine
    Toes-pointed leg curl | Machine
    Plate-loaded leg curl | Machine
    Single-leg cable leg curl | Cable | each
    Band leg curl | Band
    Seated band leg curl | Band
    TRX leg curl | Suspension | body
    Single-leg stability ball leg curl | Stability ball | body each
    Single-leg sliding leg curl | Sliders | body each
    Towel leg curl | Bodyweight | body
    Weighted Nordic curl | Bodyweight | body
    Tempo Nordic curl | Bodyweight | body
    Partial Nordic curl | Bodyweight | body
    Weighted glute-ham raise | Bodyweight | body
    Band-assisted glute-ham raise | Band | body
    Glute-ham raise negatives | Bodyweight | body
    Weighted 45-degree hip extension | Bodyweight | body
    Single-leg 45-degree hip extension | Bodyweight | body each
    Glute-focused 45-degree hip extension | Bodyweight | body
    Banded reverse hyperextension | Band
    Bodyweight reverse hyperextension | Bodyweight | body
    Single-leg reverse hyperextension | Bodyweight | body each
    Hamstring walkout | Bodyweight | body
    Hamstring bridge, feet far | Bodyweight | body
    Long-lever hamstring bridge hold | Bodyweight | time
    Kettlebell Romanian deadlift to row | Kettlebell
    Deadlift from pins | Barbell
    Dimel deadlift | Barbell
    Hex bar single-leg deadlift | Trap bar | each
    Good morning, front foot raised | Barbell
    Zercher good morning | Barbell
    Zercher deadlift | Barbell
    Zercher Romanian deadlift | Barbell
    Hip thrust hold | Barbell | time
    KAS glute bridge | Barbell
    Smith machine KAS glute bridge | Smith machine
    Glute drive machine | Machine
    Pendulum glute kickback | Machine | each
    Quadruped hip extension | Bodyweight | body each
    Curtsy step-down | Bodyweight | body each
    Lateral band walk, ankles | Band | each
    Hip hinge with dowel | Bodyweight | body
    Seated leg curl, leaning forward | Machine
    Leg curl negatives | Machine
    Prone leg curl with ankle weight | Bodyweight | body each
    Hip extension machine | Machine | each
    Cable hip extension | Cable | each
    45-degree hip extension hold | Bodyweight | time
    Hamstring isometric bridge, single-leg | Bodyweight | time each
    Reverse plank bridge | Bodyweight | body
    Hip hike | Bodyweight | body each
    Single-leg squat to bench | Bodyweight | body each`,
  Calves: `
    Paused standing calf raise | Machine
    Single-leg standing calf raise | Machine | each
    Toes-in standing calf raise | Machine
    Toes-out standing calf raise | Machine
    Partial standing calf raise | Machine
    Tempo standing calf raise | Machine
    Deficit standing calf raise | Machine
    Single-leg seated calf raise | Machine | each
    Paused seated calf raise | Machine
    Barbell seated calf raise | Barbell
    Smith machine seated calf raise | Smith machine
    Single-leg Smith machine calf raise | Smith machine | each
    Single-leg leg press calf raise | Machine | each
    Hack squat machine calf raise | Machine
    Trap bar calf raise | Trap bar
    Kettlebell calf raise | Kettlebell
    Cable calf raise | Cable
    Band calf raise | Band
    Safety bar calf raise | Safety bar
    Bent-knee calf raise | Bodyweight | body
    Wall-lean calf raise | Bodyweight | body
    Stair calf raise | Bodyweight | body
    Bodyweight donkey calf raise | Bodyweight | body
    Calf raise hold | Bodyweight | time
    Single-leg calf raise hold | Bodyweight | time each
    Single-leg tibialis raise | Bodyweight | body each
    Weighted tibialis raise | Bodyweight | body
    Machine tibialis raise | Machine
    Band tibialis raise | Band
    Kettlebell tibialis raise | Kettlebell
    Calf jump | Bodyweight | body
    Ankle inversion | Band | each
    Ankle eversion | Band | each
    Toe walk | Bodyweight | time
    Heel walk | Bodyweight | time
    Rotary calf machine | Machine
    Leg press calf raise, toes in | Machine
    Leg press calf raise, toes out | Machine
    Paused leg press calf raise | Machine
    Belt squat calf raise | Machine
    Single-leg calf raise on step | Bodyweight | body each
    Calf raise negatives | Bodyweight | body each
    Seated tibialis raise | Dumbbell
    Bent-knee calf raise hold | Bodyweight | time each
    Short foot exercise | Bodyweight | time each
    Towel toe curl | Bodyweight | body each
    Single-leg balance | Bodyweight | time each`,
  Core: `
    Weighted plank | Bodyweight | time
    Weighted sit-up | Bodyweight | body
    Weighted crunch | Bodyweight | body
    Band Pallof press | Band | each
    Low-to-high woodchop | Cable | each
    Stability ball rollout | Stability ball | body
    Weighted hanging knee raise | Bodyweight | body
    Twisting hanging knee raise | Bodyweight | body
    Straddle hanging knee raise | Bodyweight | body
    Single-leg hanging knee raise | Bodyweight | body each
    Weighted hanging leg raise | Bodyweight | body
    Strict hanging leg raise | Bodyweight | body
    Alternating hanging leg raise | Bodyweight | body each
    Hanging windshield wiper | Bodyweight | body
    Hanging oblique knee raise | Bodyweight | body
    Hanging L-sit | Bodyweight | time
    Captain's chair leg raise | Bodyweight | body
    Captain's chair oblique raise | Bodyweight | body
    Weighted leg raise | Bodyweight | body
    Incline leg raise | Bodyweight | body
    Single-leg lying leg raise | Bodyweight | body
    Leg raise with hip lift | Bodyweight | body
    Decline reverse crunch | Bodyweight | body
    Weighted reverse crunch | Bodyweight | body
    Cable reverse crunch | Cable
    Cross-body crunch | Bodyweight | body
    Long-arm crunch | Bodyweight | body
    Double crunch | Bodyweight | body
    Frog crunch | Bodyweight | body
    Vertical-leg crunch | Bodyweight | body
    Pulse crunch | Bodyweight | body
    Heel-touch crunch | Bodyweight | body
    Side crunch | Bodyweight | body
    Butterfly sit-up | Bodyweight | body
    Decline weighted sit-up | Bodyweight | body
    Straight-leg sit-up | Bodyweight | body
    Standing cable crunch | Cable
    Oblique cable crunch | Cable
    Seated cable crunch | Cable
    Single-arm cable crunch | Cable | each
    Machine side crunch | Machine
    Tuck-up | Bodyweight | body
    Jackknife | Bodyweight | body
    Starfish crunch | Bodyweight | body
    Toe touch crunch | Bodyweight | body
    Hollow rock | Bodyweight | time
    Arch hold | Bodyweight | time
    Boat hold | Bodyweight | time
    Plank jack | Bodyweight | time
    Medicine ball Russian twist | Medicine ball | each
    Kettlebell Russian twist | Kettlebell | each
    Dumbbell Russian twist | Dumbbell | each
    Cable Russian twist | Cable | each
    Decline Russian twist | Bodyweight | body each
    Landmine Russian twist | Barbell | each
    Half-kneeling Pallof press | Cable | each
    Tall-kneeling Pallof press | Cable | each
    Split-stance Pallof press | Cable | each
    Squatting Pallof press | Cable | each
    Overhead Pallof press | Cable | each
    Walking Pallof press | Cable | each
    Pallof hold | Cable | time each
    Half-kneeling woodchop | Cable | each
    Kneeling woodchop | Cable | each
    Band woodchop | Band | each
    Dumbbell woodchop | Dumbbell | each
    Medicine ball woodchop | Medicine ball | each
    Horizontal woodchop | Cable | each
    Half-kneeling cable lift | Cable | each
    Tall-kneeling cable lift | Cable | each
    Cable torso rotation | Cable | each
    Half-kneeling landmine rotation | Barbell | each
    Kneeling landmine rotation | Barbell | each
    Cable side bend | Cable | each
    Kettlebell side bend | Kettlebell | each
    Plate side bend | Plate | each
    Band side bend | Band | each
    RKC plank | Bodyweight | time
    Long-lever plank | Bodyweight | time
    High plank | Bodyweight | time
    Knee plank | Bodyweight | time
    Ring plank | Rings | time
    TRX plank | Suspension | time
    Stability ball plank | Stability ball | time
    Feet-elevated plank | Bodyweight | time
    Single-leg plank | Bodyweight | time each
    Single-arm plank | Bodyweight | time each
    Bear plank | Bodyweight | time
    Plank with leg lift | Bodyweight | body
    Plank with reach | Bodyweight | body
    Plank hip dip | Bodyweight | body
    Plank to pike | Bodyweight | body
    Plank drag | Dumbbell | each
    Weighted side plank | Bodyweight | time each
    Knee side plank | Bodyweight | time each
    Feet-elevated side plank | Bodyweight | time each
    Star side plank | Bodyweight | time each
    Side plank hip dip | Bodyweight | body each
    Side plank with rotation | Bodyweight | body each
    Side plank with leg lift | Bodyweight | body each
    Stir the pot | Stability ball | body
    Body saw | Sliders | body
    TRX pike | Suspension | body
    TRX knee tuck | Suspension | body
    Stability ball pike | Stability ball | body
    Stability ball knee tuck | Stability ball | body
    Slider pike | Sliders | body
    Slider knee tuck | Sliders | body
    Ring pike | Rings | body
    Ring knee tuck | Rings | body
    Tuck hollow hold | Bodyweight | time
    Weighted hollow hold | Bodyweight | time
    Tuck L-sit | Bodyweight | time
    Straddle L-sit | Bodyweight | time
    Ring L-sit | Rings | time
    Weighted dead bug | Bodyweight | body each
    Banded dead bug | Band | body each
    Stability ball dead bug | Stability ball | body each
    Straight-leg dead bug | Bodyweight | body each
    Weighted bird dog | Bodyweight | body each
    Standing ab wheel rollout | Ab wheel | body
    Band-assisted ab wheel rollout | Ab wheel | body
    Barbell rollout | Barbell
    TRX rollout | Suspension | body
    Slider rollout | Sliders | body
    Ring rollout | Rings | body
    Cross-body mountain climber | Bodyweight | time
    Slow mountain climber | Bodyweight | body each
    Dragon flag negatives | Bodyweight | body
    Tuck dragon flag | Bodyweight | body
    Lying windshield wiper | Bodyweight | body each
    Turkish sit-up | Kettlebell | each
    Suitcase march | Dumbbell | time each
    McGill curl-up | Bodyweight | body
    Landmine 180 | Barbell | each
    Barbell floor wiper | Barbell | each
    Reverse crunch on incline bench | Bodyweight | body
    Knees-to-elbows | Bodyweight | body
    Hanging knee raise hold | Bodyweight | time
    Around-the-world hanging leg raise | Bodyweight | body each
    Bicycle kick | Bodyweight | time
    Flutter kick, face down | Bodyweight | time
    Dead bug with band pull | Band | body each
    Dumbbell pullover crunch | Dumbbell
    Stability ball pass | Stability ball | body
    Side plank row | Cable | each
    Plank row | Dumbbell | each
    Plank jack hold | Bodyweight | time
    Bear plank shoulder tap | Bodyweight | body
    Copenhagen side plank dip | Bodyweight | body each
    Seated knee tuck | Bodyweight | body
    Bench knee tuck | Bodyweight | body
    Rope climb crunch | Bodyweight | body
    Side jackknife | Bodyweight | body each
    Hip lift | Bodyweight | body
    Candlestick | Bodyweight | body
    Superman to hollow roll | Bodyweight | body
    Roman chair sit-up | Bodyweight | body
    Roman chair side bend | Bodyweight | body each
    Medicine ball sit-up throw | Medicine ball
    Landmine side bend | Barbell | each
    Low-to-high cable rotation | Cable | each
    High-to-low cable rotation | Cable | each
    Pelvic tilt | Bodyweight | body
    Glute bridge march | Bodyweight | body each
    Marching dead bug | Bodyweight | body each`,
  "Forearms and carries": `
    Barbell hold | Barbell | time
    Towel hang | Bodyweight | time
    Kettlebell farmer's hold | Kettlebell | time
    Trap bar hold | Trap bar | time
    Plate farmer's hold | Plate | time
    Single-arm farmer's hold | Dumbbell | time each
    Kettlebell farmer's carry | Kettlebell | time
    Plate carry | Plate | time
    Zercher carry | Barbell | time
    Sandbag bear hug carry | Sandbag | time
    Sandbag shoulder carry | Sandbag | time
    Mixed rack and suitcase carry | Dumbbell | time
    Bottoms-up kettlebell carry | Kettlebell | time each
    Goblet carry | Dumbbell | time
    Waiter carry | Dumbbell | time each
    Double overhead carry | Dumbbell | time
    Keg carry | Strongman | time
    Husafell carry | Strongman | time
    Farmer's march | Dumbbell | time
    Cable wrist curl | Cable
    Single-arm wrist curl | Dumbbell | each
    Kettlebell wrist curl | Kettlebell
    EZ-bar wrist curl | EZ bar
    Band wrist curl | Band
    Machine wrist curl | Machine
    Cable reverse wrist curl | Cable
    EZ-bar reverse wrist curl | EZ bar
    Single-arm reverse wrist curl | Dumbbell | each
    Band reverse wrist curl | Band
    Finger curl | Barbell
    Hand gripper hold | Gripper | time each
    Grip squeeze | Gripper | each
    Fat bar dead hang | Bodyweight | time
    Two-finger dead hang | Bodyweight | time
    Towel dead hang | Bodyweight | time
    Rope dead hang | Rope | time
    Mixed-grip dead hang | Bodyweight | time
    Hub pinch hold | Plate | time each
    Block pinch hold | Plate | time each
    Plate flip | Plate | each
    Dumbbell wrist pronation | Dumbbell | each
    Dumbbell wrist supination | Dumbbell | each
    Dumbbell wrist radial deviation | Dumbbell | each
    Dumbbell wrist ulnar deviation | Dumbbell | each
    Band wrist pronation | Band | each
    Band wrist supination | Band | each
    Hammer lever pronation | Dumbbell | each
    Hammer lever supination | Dumbbell | each
    Wrist push-up | Bodyweight | body
    Finger extension | Band | each
    Rice bucket | Bucket | time
    Barbell finger roll | Barbell
    Dumbbell finger curl | Dumbbell
    Thick-grip dumbbell hold | Dumbbell | time
    Barbell hold, one hand | Barbell | time each
    Fingertip hang | Bodyweight | time
    Hangboard hang | Hangboard | time
    Towel wring | Bodyweight | time
    Front rack kettlebell march | Kettlebell | time
    Single-arm overhead carry | Dumbbell | time each
    Single-arm front rack carry | Kettlebell | time each
    Sandbag front carry | Sandbag | time
    Medicine ball carry | Medicine ball | time
    Backpack carry | Bodyweight | time
    Barbell overhead carry | Barbell | time`,
  Neck: `
    Lying neck raise | Plate
    Band neck flexion | Band
    Band neck extension | Band
    Cable neck flexion | Cable
    Cable neck extension | Cable
    Machine neck flexion | Machine
    Machine neck extension | Machine
    Neck side bend | Plate | each
    Machine neck side bend | Machine | each
    Chin tuck | Bodyweight | body
    Neck isometric hold, front | Bodyweight | time
    Neck isometric hold, side | Bodyweight | time each
    Wrestler's bridge | Bodyweight | time`,
  "Full body and power": `
    Barbell thruster | Barbell
    Kettlebell thruster | Kettlebell
    Single-arm dumbbell thruster | Dumbbell | each
    Single-arm kettlebell thruster | Kettlebell | each
    Sandbag thruster | Sandbag
    Landmine thruster | Barbell
    Dumbbell burpee | Dumbbell
    Barbell complex | Barbell
    Kettlebell complex | Kettlebell
    Burpee broad jump | Bodyweight | body
    Burpee pull-up | Bodyweight | body
    Burpee box jump-over | Bodyweight | body
    Half burpee | Bodyweight | body
    Burpee over bar | Bodyweight | body
    Half Turkish get-up | Kettlebell | each
    Dumbbell Turkish get-up | Dumbbell | each
    Kettlebell figure 8 | Kettlebell
    Kettlebell swing to squat | Kettlebell
    Squat to press | Dumbbell
    Lunge to press | Dumbbell | each
    Deadlift to row | Dumbbell
    Curl to press | Dumbbell
    Renegade row to push-up | Dumbbell | each
    Atlas stone over shoulder | Strongman
    Sandbag load | Strongman
    Sandbag over shoulder | Strongman
    Keg load | Strongman
    Keg over shoulder | Strongman
    Sledgehammer swing | Sledgehammer | each
    Sandbag squat | Sandbag
    Sandbag deadlift | Sandbag
    Sandbag lunge | Sandbag | each
    Sandbag get-up | Sandbag
    Low-handle sled push | Sled | time
    High-handle sled push | Sled | time
    Single-leg sled push | Sled | time each
    Hand-over-hand sled pull | Sled | time
    Rope sled pull | Sled | time
    Lateral sled pull | Sled | time
    Alternating battle rope waves | Ropes | time
    Battle rope circles | Ropes | time
    Kneeling battle rope waves | Ropes | time
    Lateral bear crawl | Bodyweight | time
    Crab crawl | Bodyweight | time
    Army crawl | Bodyweight | time
    Lizard crawl | Bodyweight | time
    Leopard crawl | Bodyweight | time
    Duck crawl | Bodyweight | time
    Legless rope climb | Rope | body
    Block clean | Barbell
    Muscle clean | Barbell
    High-hang clean | Barbell
    Low-hang clean | Barbell
    Dumbbell clean | Dumbbell
    Dumbbell hang clean | Dumbbell
    Double kettlebell clean | Kettlebell
    Sandbag clean | Sandbag
    Medicine ball clean | Medicine ball
    Trap bar clean | Trap bar
    Hang snatch | Barbell
    Hang power snatch | Barbell
    Block snatch | Barbell
    Muscle snatch | Barbell
    Squat snatch | Barbell
    High-hang snatch | Barbell
    Double kettlebell snatch | Kettlebell
    Dumbbell hang snatch | Dumbbell
    Snatch-grip high pull | Barbell
    Hang high pull | Barbell
    Dumbbell high pull | Dumbbell
    Kettlebell high pull | Kettlebell
    Clean-grip high pull | Barbell
    Snatch pull | Barbell
    Block clean pull | Barbell
    Hang clean pull | Barbell
    Clean deadlift | Barbell
    Snatch deadlift | Barbell
    Snatch balance | Barbell
    Snatch-grip push press | Barbell
    Power jerk | Barbell
    Squat jerk | Barbell
    Behind-the-neck jerk | Barbell
    Dumbbell jerk | Dumbbell
    Dumbbell clean and press | Dumbbell
    Single-arm dumbbell clean and press | Dumbbell | each
    Sandbag clean and press | Sandbag
    Log clean and press | Log
    Kettlebell clean and jerk | Kettlebell
    Dumbbell clean and jerk | Dumbbell
    Single-arm kettlebell clean and jerk | Kettlebell | each
    Long cycle | Kettlebell
    Dumbbell hang clean to press | Dumbbell
    Barbell hang clean to press | Barbell
    Jump shrug | Barbell
    Trap bar jump squat | Trap bar
    Barbell jump squat | Barbell
    Dumbbell jump squat | Dumbbell
    Kettlebell jump squat | Kettlebell
    Speed bench press | Barbell
    Speed squat | Barbell
    Seated box jump | Bodyweight | body
    Single-leg box jump | Bodyweight | body each
    Lateral box jump | Bodyweight | body
    Weighted box jump | Bodyweight | body
    Step-down box jump | Bodyweight | body
    Rotational box jump | Bodyweight | body
    Depth jump | Bodyweight | body
    Depth drop | Bodyweight | body
    Vertical jump | Bodyweight | body
    Star jump | Bodyweight | body
    Split jump | Bodyweight | body
    Lateral jump | Bodyweight | body
    Hurdle jump | Bodyweight | body
    Countermovement jump | Bodyweight | body
    Pogo jump | Bodyweight | body
    180-degree jump | Bodyweight | body
    Single-leg broad jump | Bodyweight | body each
    Single-leg hop | Bodyweight | body each
    Single-leg lateral hop | Bodyweight | body each
    Single-leg pogo | Bodyweight | body each
    Bounding | Bodyweight | body
    Medicine ball rotational throw | Medicine ball
    Medicine ball scoop throw | Medicine ball
    Medicine ball side throw | Medicine ball
    Medicine ball overhead back throw | Medicine ball
    Rotational medicine ball slam | Medicine ball
    Side medicine ball slam | Medicine ball
    Single-arm medicine ball slam | Medicine ball | each
    Plyometric push-up | Bodyweight | body
    Depth push-up | Bodyweight | body
    A-skip | Bodyweight | time
    Butt kicks | Bodyweight | time
    Ladder drill | Bodyweight | time
    Cone drill | Bodyweight | time
    Box jump, step down | Bodyweight | body
    Drop push-up | Bodyweight | body
    Kneeling jump | Bodyweight | body
    Lateral bound | Bodyweight | body each
    Line hop | Bodyweight | time
    Scissor jump | Bodyweight | body
    Squat jack | Bodyweight | time
    Skipping | Bodyweight | time
    Carioca | Bodyweight | time each
    Shuttle run | Bodyweight | time
    Agility dot drill | Bodyweight | time
    Depth jump to broad jump | Bodyweight | body
    Band-resisted jump | Band | body
    Tuck planche hold | Bodyweight | time
    Advanced tuck planche hold | Bodyweight | time
    Straddle planche hold | Bodyweight | time
    Full planche hold | Bodyweight | time
    Planche lean | Bodyweight | time
    Tuck back lever hold | Bodyweight | time
    Straddle back lever hold | Bodyweight | time
    Full back lever hold | Bodyweight | time
    Advanced tuck front lever hold | Bodyweight | time
    Straddle front lever hold | Bodyweight | time
    Skin the cat | Rings | body
    German hang | Rings | time
    Ring support hold | Rings | time
    Dip support hold | Bodyweight | time
    Human flag hold | Bodyweight | time each
    Crow pose | Bodyweight | time
    Headstand | Bodyweight | time
    Muscle-up negatives | Bodyweight | body
    Band-assisted muscle-up | Band | body
    Kip swing | Bodyweight | body
    Press to handstand | Bodyweight | body
    Handstand walk | Bodyweight | time
    Iron cross hold | Rings | time`,
  "Stretching and mobility": `
    Lying hamstring stretch | Mat | time each
    Banded hamstring stretch | Mat | time each
    Side-lying quad stretch | Mat | time each
    Seated glute stretch | Mat | time each
    Bent-knee calf stretch | Mat | time each
    Downward dog calf pedal | Mat | time each
    IT band stretch | Mat | time each
    Side-lying lat stretch | Mat | time each
    Tibialis stretch | Mat | time
    Half split | Mat | time each
    Lizard pose | Mat | time each
    World's greatest stretch hold | Mat | time each
    90/90 hip hold | Mat | time each
    Thread the needle hold | Mat | time each
    Straddle stretch | Mat | time
    Wide-leg forward fold | Mat | time
    Happy baby stretch | Mat | time
    Pancake stretch | Mat | time
    Pike stretch | Mat | time
    Middle splits stretch | Mat | time
    Double knee-to-chest stretch | Mat | time
    Wall chest stretch | Mat | time each
    Behind-the-back chest stretch | Mat | time each
    Upper back stretch | Mat | time each
    Biceps wall stretch | Mat | time each
    Sleeper stretch | Mat | time each
    Wrist extensor stretch | Mat | time each
    Neck side stretch | Mat | time each
    Upper trap stretch | Mat | time each
    Levator scapulae stretch | Mat | time each
    Child's pose lat stretch | Mat | time each
    Bench lat stretch | Mat | time each
    Puppy pose | Mat | time
    Bridge pose | Mat | time
    Sphinx pose | Mat | time
    Camel pose | Mat | time
    Legs up the wall | Mat | time
    Garland pose | Mat | time
    Upward dog | Mat | time
    Band dislocate | Mat | body
    Foam roller chest opener | Mat | body
    Hip circles | Mat | body
    Deep squat rock | Mat | body
    Jefferson roll-down | Mat | body
    Segmental spine roll | Mat | body
    Bench thoracic extension | Mat | body
    Open book | Mat | body each
    Quadruped thoracic rotation | Mat | body each
    Ankle rock | Mat | body each
    Banded ankle mobilization | Mat | body each
    Front leg swing | Mat | body each
    Side leg swing | Mat | body each
    Hip airplane | Mat | body each
    Adductor rock back | Mat | body each
    Leg cradle | Mat | body each
    Walking quad stretch | Mat | body each
    Knee hug walk | Mat | body each
    Hip controlled rotation | Mat | body each
    Shoulder controlled rotation | Mat | body each
    Wrist circles | Mat | body each
    Neck circles | Mat | body each
    Foam roll IT band | Foam roller | time
    Foam roll adductors | Foam roller | time
    Foam roll hip flexors | Foam roller | time
    Foam roll chest | Foam roller | time
    Lacrosse ball glutes | Ball | time each
    Lacrosse ball chest | Ball | time each
    Lacrosse ball foot | Ball | time each
    Lacrosse ball upper back | Ball | time each
    Lacrosse ball shoulder | Ball | time each
    Dead hang stretch | Bodyweight | time
    Jefferson curl, light | Mat | body
    Scorpion stretch | Mat | body each
    Cossack stretch | Mat | body each
    Windmill stretch | Mat | body each
    Elephant walk | Mat | body each
    Prone press-up | Mat | body
    Nerve glide, sciatic | Mat | body each
    Nerve glide, median | Mat | body each
    Hip flexor stretch with side reach | Mat | time each
    Standing side bend stretch | Mat | time each
    Triangle pose | Mat | time each
    Warrior one | Mat | time each
    Warrior two | Mat | time each
    Warrior three | Mat | time each
    Tree pose | Mat | time each
    Chair pose | Mat | time
    Eagle pose | Mat | time each
    Boat pose | Mat | time
    Fish pose | Mat | time
    Plow pose | Mat | time
    Shoulder stand | Mat | time
    Bow pose | Mat | time
    Locust pose | Mat | time
    Seated twist | Mat | time each
    Corpse pose | Mat | time
    Sun salutation | Mat | body
    Foam roll lower legs | Foam roller | time
    Massage gun | Any | time`,
  Cardio: `
    Stretching | Mat | cardio
    Foam rolling | Mat | cardio
    Treadmill intervals | Machine | cardio
    Treadmill incline intervals | Machine | cardio
    Treadmill sprint | Machine | cardio
    Treadmill jog | Machine | cardio
    Backward treadmill walk | Machine | cardio
    Curved treadmill run | Machine | cardio
    Outdoor jog | Outdoors | cardio
    Hill sprints | Outdoors | cardio
    Track intervals | Outdoors | cardio
    Trail run | Outdoors | cardio
    Tempo run | Outdoors | cardio
    Easy run | Outdoors | cardio
    Long run | Outdoors | cardio
    Fartlek run | Outdoors | cardio
    Stair running | Outdoors | cardio
    Walk and run intervals | Outdoors | cardio
    Backward walk | Outdoors | cardio
    Weighted vest walk | Outdoors | cardio
    Nordic walking | Outdoors | cardio
    Stroller walk | Outdoors | cardio
    Dog walk | Outdoors | cardio
    Beach walk | Outdoors | cardio
    Snowshoeing | Outdoors | cardio
    Bike intervals | Machine | cardio
    Arm bike | Machine | cardio
    Air bike intervals | Machine | cardio
    Virtual cycling | Machine | cardio
    Mountain biking | Outdoors | cardio
    Road cycling | Outdoors | cardio
    E-bike ride | Outdoors | cardio
    Commute cycling | Outdoors | cardio
    Rowing intervals | Machine | cardio
    Outdoor rowing | Outdoors | cardio
    Ski erg intervals | Machine | cardio
    Arc trainer | Machine | cardio
    Jacob's ladder | Machine | cardio
    VersaClimber | Machine | cardio
    Elliptical intervals | Machine | cardio
    Incline walk 12-3-30 | Machine | cardio
    Freestyle swimming | Pool | cardio
    Breaststroke swimming | Pool | cardio
    Backstroke swimming | Pool | cardio
    Water aerobics | Pool | cardio
    Pool running | Pool | cardio
    Treading water | Pool | cardio
    Double unders | Any | cardio
    Jump rope intervals | Any | cardio
    Boxing class | Any | cardio
    Kickboxing | Any | cardio
    Muay Thai | Any | cardio
    Jiu-jitsu | Any | cardio
    Wrestling | Any | cardio
    Karate | Any | cardio
    Judo | Any | cardio
    Taekwondo | Any | cardio
    Fencing | Any | cardio
    Tabata | Any | cardio
    Circuit training | Any | cardio
    CrossFit workout | Any | cardio
    EMOM | Any | cardio
    AMRAP | Any | cardio
    Step aerobics | Any | cardio
    Zumba | Any | cardio
    Barre | Any | cardio
    Reformer Pilates | Any | cardio
    Hot yoga | Any | cardio
    Power yoga | Any | cardio
    Yin yoga | Any | cardio
    Tai chi | Any | cardio
    Badminton | Any | cardio
    Squash | Any | cardio
    Racquetball | Any | cardio
    Table tennis | Any | cardio
    Volleyball | Any | cardio
    Football | Any | cardio
    Flag football | Any | cardio
    Baseball | Any | cardio
    Softball | Any | cardio
    Hockey | Any | cardio
    Lacrosse | Any | cardio
    Rugby | Any | cardio
    Ultimate frisbee | Any | cardio
    Golf | Any | cardio
    Disc golf | Any | cardio
    Bowling | Any | cardio
    Cricket | Any | cardio
    Bouldering | Any | cardio
    Indoor climbing | Any | cardio
    Skateboarding | Any | cardio
    Longboarding | Any | cardio
    Inline skating | Any | cardio
    Ice skating | Any | cardio
    Skiing | Any | cardio
    Cross-country skiing | Any | cardio
    Snowboarding | Any | cardio
    Surfing | Any | cardio
    Paddleboarding | Any | cardio
    Kayaking | Any | cardio
    Canoeing | Any | cardio
    Horseback riding | Any | cardio
    Trampoline | Any | cardio
    Yard work | Any | cardio
    Shoveling snow | Any | cardio
    Gardening | Any | cardio
    Chopping wood | Any | cardio
    Moving boxes | Any | cardio
    Playing with kids | Any | cardio
    Sauna | Any | cardio
    Breathing exercises | Any | cardio
    Meditation | Any | cardio
    Mobility session | Any | cardio
    Warm-up | Any | cardio
    Cool-down | Any | cardio
    Assault runner | Machine | cardio
    Stair climber intervals | Machine | cardio
    Butterfly swimming | Pool | cardio
    Swim intervals | Pool | cardio
    Aqua cycling | Pool | cardio
    Parkour | Any | cardio
    Gymnastics class | Any | cardio
    Pole fitness | Any | cardio
    Hula hoop | Any | cardio
    Roller skating | Any | cardio
    Handball | Any | cardio
    Netball | Any | cardio
    Padel | Any | cardio
    Water polo | Pool | cardio
    Capoeira | Any | cardio
    MMA | Any | cardio
    Archery | Any | cardio
    Motocross | Any | cardio
    Windsurfing | Any | cardio
    Wakeboarding | Any | cardio
    Snorkeling | Any | cardio
    Scuba diving | Any | cardio
    House cleaning | Any | cardio
    Mowing the lawn | Any | cardio
    Active video game | Any | cardio`,
};

// Shown instead of "add weight" when you're ready to make one of these harder.
const HARDER_TIPS = {
  "Tire flip": "Use a heavier tire.",
  "Atlas stone load": "Use a heavier stone.",
  "Hand gripper": "Use a stronger gripper.",
  "Pull-up negatives": "Lower more slowly, or hold a light dumbbell between your feet.",
  "Chin-up negatives": "Lower more slowly, or hold a light dumbbell between your feet.",
  "Foot-assisted pull-up": "Use less help from your feet.",
  "Band-assisted pull-up": "Switch to a lighter band.",
  "Smith machine inverted row": "Lower the bar one notch, or raise your feet.",
  "Inverted row": "Lower the bar, or raise your feet.",
  "Hanging knee raise": "Straighten your legs more, or hold a light dumbbell between your feet.",
  "Nordic curl negatives": "Lower more slowly, or use less help from your hands.",
};

// These start with a 2.5 lb jump, because 5 lb is a lot for a small muscle.
// You can change the jump for any exercise in the app, from its ••• button.
const SMALL_STEPS = /lateral raise|front raise|scaption|rear delt fly|reverse fly|(external|internal) rotation|(prone|incline|cable) [ytwi] raise|cuban|wrist|\bneck (curl|flexion|extension|side|raise|harness)|powell|trap-3|lu raise|around the world|tibialis/i;

// Gym shorthand and other spellings. Typing the left side finds the right side.
const SHORTHAND = {
  db: "dumbbell", bb: "barbell", kb: "kettlebell", bw: "bodyweight", ez: "ez-bar",
  rdl: "romanian deadlift", sldl: "stiff-leg deadlift", dl: "deadlift", ohp: "overhead press",
  bss: "bulgarian split squat", ghr: "glute-ham raise", ghd: "glute-ham raise", cgbp: "close-grip bench press",
  tgu: "turkish get-up", hspu: "handstand push-up", ttb: "toes-to-bar", military: "overhead press",
  flye: "fly", flies: "fly", flyes: "fly", hex: "trap bar", hammies: "hamstrings", abs: "core",
  delts: "shoulders", lats: "lat", pecs: "chest", quad: "quads", glute: "glutes", tricep: "triceps", bicep: "biceps",
  traps: "shrug", nosebreaker: "skull crusher", unilateral: "single", "1": "single", one: "single", walk: "carry",
};

// Other names people use for the same exercise. Typing one of these finds it.
const ALSO = {
  "Bent-over row": "barbell row, bent over barbell row, upper back",
  "Barbell overhead press": "shoulder press, military press, standing press, strict press",
  "Dumbbell overhead press": "dumbbell shoulder press, dumbbell press",
  "Seated dumbbell press": "seated dumbbell shoulder press",
  "Machine shoulder press": "shoulder press machine",
  "Dumbbell bench press": "dumbbell press, dumbbell chest press",
  "Incline bench press": "upper chest, incline barbell press",
  "Incline dumbbell press": "upper chest",
  "Low-to-high cable fly": "upper chest",
  "Decline bench press": "lower chest",
  "Chest dip": "lower chest, weighted chest dip",
  "High-to-low cable fly": "lower chest",
  "Pec deck fly": "butterfly, chest fly machine, machine fly, pec fly, chest fly",
  "Reverse pec deck": "reverse fly machine, rear delt machine, machine rear delt fly",
  "Dumbbell rear delt fly": "reverse fly, bent over reverse fly, bent over fly",
  "Machine chest press": "chest press machine",
  "Plate-loaded chest press": "hammer strength press, iso-lateral chest press",
  "Plate-loaded row": "hammer strength row, iso-lateral row",
  "Push-up": "press up, weighted push up",
  "Lat pulldown": "pull down",
  "Machine row": "seated row machine, row machine",
  "High machine row": "hammer strength high row, iso-lateral high row",
  "Seated cable row": "low row, seated row, upper back",
  "Rack pull": "upper back",
  "Back extension": "hyperextension, lower back, roman chair, weighted back extension",
  "Machine back extension": "lower back machine",
  "Superman": "lower back",
  "Dumbbell lateral raise": "side raise, side lateral raise, lat raise, lateral raises, shoulder fly",
  "Cable external rotation": "rotator cuff",
  "Cable internal rotation": "rotator cuff",
  "Side-lying dumbbell external rotation": "rotator cuff",
  "Band external rotation": "rotator cuff",
  "Skull crusher": "lying triceps extension, french press",
  "Dumbbell skull crusher": "lying dumbbell triceps extension",
  "Triceps pushdown": "triceps cable, cable triceps, triceps press down",
  "Triceps dip": "dips, weighted triceps dip",
  "Machine triceps dip": "seated dip machine",
  "Barbell curl": "biceps curl",
  "Dumbbell curl": "biceps curl",
  "Machine biceps curl": "biceps curl machine",
  "Hip adduction machine": "adductor machine, inner thigh machine, good girl machine",
  "Hip abduction machine": "abductor machine, outer thigh machine, bad girl machine",
  "Cable hip abduction": "outer thigh",
  "Barbell hip thrust": "hip thruster",
  "Leg extension": "quad extension",
  "Lying leg curl": "hamstring curl",
  "Seated leg curl": "hamstring curl",
  "Nordic curl": "nordic hamstring curl",
  "Glute-ham raise": "glute ham developer",
  "Trap bar deadlift": "hex bar deadlift",
  "Deadlift": "conventional deadlift, lower back",
  "Machine crunch": "ab machine, ab crunch machine",
  "Ab wheel rollout": "ab roller",
  "Lying leg raise": "leg lifts, lower abs",
  "Hanging leg raise": "leg lifts, lower abs",
  "Reverse crunch": "lower abs",
  "Side plank": "obliques",
  "Russian twist": "obliques",
  "Cable woodchop": "obliques",
  "Dumbbell side bend": "obliques",
  "Machine rotary torso": "obliques, torso rotation machine",
  "Stair climber": "stairmaster, stair master, stairs, stepper",
  "Air bike": "assault bike, fan bike, echo bike",
  "Stationary bike": "peloton, exercise bike, cycling",
  "Spin class": "peloton, cycling class",
  "Rowing machine": "rower, erg, concept 2",
  "Treadmill run": "running, jogging, jog",
  "Outdoor run": "running, jogging, jog",
  "Treadmill walk": "walking",
  "Outdoor walk": "walking",
  "Outdoor cycling": "biking, bike ride",
  "Jump rope": "skipping rope, skipping",
  "Hike": "hiking",
  "Heavy bag": "boxing, punching bag",
  "Shadow boxing": "boxing",
  "Burpee": "burpees",
  "Pull-up": "weighted pull up",
  "Chin-up": "weighted chin up",
  "Crunch": "weighted crunch",
  "Sit-up": "weighted sit up",
  "Plank": "weighted plank",
};
// Typing just one of these shows whole muscle groups.
const GROUPS_FOR = {
  arms: ["Biceps", "Triceps"],
  legs: ["Quads and legs", "Hamstrings and glutes", "Calves"],
  "lower body": ["Quads and legs", "Hamstrings and glutes", "Calves"],
  "upper body": ["Chest", "Back", "Shoulders", "Biceps", "Triceps"],
};

// Only our own words count in these lists, not the ones built into JavaScript, like "constructor".
for (const words of [HARDER_TIPS, SHORTHAND, ALSO, GROUPS_FOR]) Object.setPrototypeOf(words, null);

// Turn the text above into a list the app can use.
const LIBRARY = [];
for (const [groups, rare] of [[LIBRARY_TEXT, false], [RARE_TEXT, true]]) {
  for (const group in groups) {
    for (const line of groups[group].trim().split("\n")) {
      const [name, gear, tags = ""] = line.split("|").map((part) => part.trim());
      const kind = ["body", "assist", "time", "cardio"].find((k) => tags.includes(k)) || "weight";
      LIBRARY.push({ name, group, gear, kind, each: tags.includes("each"), rare });
    }
  }
}

// What you can choose for an exercise you add yourself.
const LIBRARY_GROUPS = [...new Set(LIBRARY.map((e) => e.group))];
const OWN_GEAR = ["Barbell", "Dumbbell", "Cable", "Machine", "Smith machine", "Bodyweight", "Kettlebell", "Band", "EZ bar", "Trap bar", "Plate"];
