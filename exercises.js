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
    Decline bench press | Barbell
    Close-grip bench press | Barbell
    Paused bench press | Barbell
    Floor press | Barbell
    Dumbbell bench press | Dumbbell
    Incline dumbbell press | Dumbbell
    Decline dumbbell press | Dumbbell
    Neutral-grip dumbbell press | Dumbbell
    Dumbbell floor press | Dumbbell
    Dumbbell fly | Dumbbell
    Incline dumbbell fly | Dumbbell
    Dumbbell pullover | Dumbbell
    Smith machine bench press | Smith machine
    Smith machine incline press | Smith machine
    Machine chest press | Machine
    Machine incline press | Machine
    Pec deck fly | Machine
    Cable fly | Cable
    Low-to-high cable fly | Cable
    High-to-low cable fly | Cable
    Cable chest press | Cable
    Single-arm cable press | Cable | each
    Push-up | Bodyweight | body
    Incline push-up | Bodyweight | body
    Decline push-up | Bodyweight | body
    Knee push-up | Bodyweight | body
    Diamond push-up | Bodyweight | body
    Wide push-up | Bodyweight | body
    Deficit push-up | Bodyweight | body
    Banded push-up | Band | body
    Chest dip | Bodyweight | body
    Assisted dip | Machine | assist
    Dip negatives | Bodyweight | body
    Landmine press | Barbell
    Svend press | Plate`,
  Back: `
    Pull-up | Bodyweight | body
    Chin-up | Bodyweight | body
    Neutral-grip pull-up | Bodyweight | body
    Wide-grip pull-up | Bodyweight | body
    Pull-up negatives | Bodyweight | body
    Chin-up negatives | Bodyweight | body
    Foot-assisted pull-up | Bodyweight | body
    Band-assisted pull-up | Band | body
    Machine-assisted pull-up | Machine | assist
    Scapular pull-up | Bodyweight | body
    Dead hang | Bodyweight | time
    Lat pulldown | Cable
    Wide-grip lat pulldown | Cable
    Close-grip lat pulldown | Cable
    Neutral-grip lat pulldown | Cable
    Underhand lat pulldown | Cable
    Half-kneeling 1-arm pulldown | Cable | each
    Straight-arm pulldown | Cable
    Bent-over row | Barbell
    Underhand barbell row | Barbell
    Pendlay row | Barbell
    T-bar row | Barbell
    Landmine row | Barbell
    Seal row | Barbell
    One-arm dumbbell row | Dumbbell | each
    Two-arm dumbbell row | Dumbbell
    Chest-supported dumbbell row | Dumbbell
    Renegade row | Dumbbell | each
    Kettlebell row | Kettlebell | each
    Seated cable row | Cable
    Wide-grip cable row | Cable
    Single-arm cable row | Cable | each
    Machine row | Machine
    Chest-supported machine row | Machine
    Smith machine row | Smith machine
    Smith machine inverted row | Smith machine | body
    Inverted row | Bodyweight | body
    Ring row | Rings | body
    TRX row | Suspension | body
    Resistance band row | Band
    Resistance band pulldown | Band
    Rack pull | Barbell
    Back extension | Bodyweight | body
    Reverse hyperextension | Machine
    Superman | Bodyweight | body`,
  Shoulders: `
    Barbell overhead press | Barbell
    Seated barbell press | Barbell
    Push press | Barbell
    Behind-the-neck press | Barbell
    Dumbbell overhead press | Dumbbell
    Seated dumbbell press | Dumbbell
    Arnold press | Dumbbell
    Single-arm dumbbell press | Dumbbell | each
    Kettlebell press | Kettlebell | each
    Smith machine overhead press | Smith machine
    Machine shoulder press | Machine
    Half-kneeling landmine press | Barbell | each
    Cable shoulder press | Cable
    Dumbbell lateral raise | Dumbbell
    Seated lateral raise | Dumbbell
    Leaning lateral raise | Dumbbell | each
    Cable lateral raise | Cable | each
    Machine lateral raise | Machine
    Dumbbell front raise | Dumbbell
    Cable front raise | Cable
    Plate front raise | Plate
    Dumbbell rear delt fly | Dumbbell
    Cable rear delt fly | Cable
    Reverse pec deck | Machine
    Face pull | Cable
    Band face pull | Band
    Band pull-apart | Band
    Upright row | Barbell
    Cable upright row | Cable
    Barbell shrug | Barbell
    Dumbbell shrug | Dumbbell
    Trap bar shrug | Trap bar
    Cable external rotation | Cable | each
    Cable internal rotation | Cable | each
    Band external rotation | Band | each
    Prone Y raise | Dumbbell
    Prone T raise | Dumbbell
    Scaption raise | Dumbbell
    Cuban press | Dumbbell
    Pike push-up | Bodyweight | body
    Wall handstand hold | Bodyweight | time
    Handstand push-up | Bodyweight | body`,
  Biceps: `
    Dumbbell curl | Dumbbell
    Barbell curl | Barbell
    EZ-bar curl | EZ bar
    Alternating dumbbell curl | Dumbbell | each
    Hammer curl | Dumbbell
    Cross-body hammer curl | Dumbbell | each
    Incline dumbbell curl | Dumbbell
    Concentration curl | Dumbbell | each
    Preacher curl | EZ bar
    Dumbbell preacher curl | Dumbbell | each
    Machine preacher curl | Machine
    Spider curl | Dumbbell
    Zottman curl | Dumbbell
    Cable curl | Cable
    Rope hammer curl | Cable
    Single-arm cable curl | Cable | each
    Bayesian cable curl | Cable | each
    High cable curl | Cable
    Reverse curl | EZ bar
    Drag curl | Barbell
    Resistance band curl | Band`,
  Triceps: `
    Triceps pushdown | Cable
    Rope pushdown | Cable
    Single-arm pushdown | Cable | each
    Reverse-grip pushdown | Cable
    Overhead triceps extension | Cable
    Dumbbell overhead extension | Dumbbell
    Single-arm overhead extension | Dumbbell | each
    Skull crusher | EZ bar
    Dumbbell skull crusher | Dumbbell
    JM press | Barbell
    Dumbbell kickback | Dumbbell | each
    Cable kickback | Cable | each
    Triceps dip | Bodyweight | body
    Bench dip | Bodyweight | body
    Machine triceps dip | Machine
    Machine triceps extension | Machine
    Smith machine close-grip press | Smith machine
    Band pushdown | Band`,
  "Quads and legs": `
    Back squat | Barbell
    Front squat | Barbell
    Paused squat | Barbell
    Box squat | Barbell
    Low-bar squat | Barbell
    Zercher squat | Barbell
    Overhead squat | Barbell
    Safety bar squat | Safety bar
    Goblet squat | Dumbbell
    Dumbbell squat | Dumbbell
    Kettlebell front squat | Kettlebell
    Smith machine squat | Smith machine
    Smith machine front squat | Smith machine
    Hack squat | Machine
    Pendulum squat | Machine
    Belt squat | Machine
    Leg press | Machine
    Single-leg press | Machine | each
    Leg extension | Machine
    Single-leg extension | Machine | each
    Split squat | Dumbbell | each
    Bulgarian split squat | Dumbbell | each
    Smith machine split squat | Smith machine | each
    Barbell split squat | Barbell | each
    Walking lunge | Dumbbell | each
    Forward lunge | Dumbbell | each
    Reverse lunge | Dumbbell | each
    Side lunge | Dumbbell | each
    Curtsy lunge | Dumbbell | each
    Barbell lunge | Barbell | each
    Smith machine reverse lunge | Smith machine | each
    Step-up | Dumbbell | each
    Step-down | Bodyweight | body each
    Bodyweight squat | Bodyweight | body
    Box jump | Bodyweight | body
    Jump squat | Bodyweight | body
    Pistol squat | Bodyweight | body each
    Assisted pistol squat | Bodyweight | body each
    Sissy squat | Bodyweight | body
    Wall sit | Bodyweight | time
    Spanish squat | Band
    Hip adduction machine | Machine
    Copenhagen plank | Bodyweight | time each`,
  "Hamstrings and glutes": `
    Deadlift | Barbell
    Sumo deadlift | Barbell
    Trap bar deadlift | Trap bar
    Deficit deadlift | Barbell
    Dumbbell deadlift | Dumbbell
    Kettlebell deadlift | Kettlebell
    Smith machine deadlift | Smith machine
    Romanian deadlift | Barbell
    Dumbbell Romanian deadlift | Dumbbell
    Smith machine Romanian deadlift | Smith machine
    Single-leg Romanian deadlift | Dumbbell | each
    Stiff-leg deadlift | Barbell
    Good morning | Barbell
    Barbell hip thrust | Barbell
    Smith machine hip thrust | Smith machine
    Dumbbell hip thrust | Dumbbell
    Machine hip thrust | Machine
    Single-leg hip thrust | Bodyweight | body each
    Glute bridge | Bodyweight | body
    Barbell glute bridge | Barbell
    Single-leg glute bridge | Bodyweight | body each
    Cable pull-through | Cable
    Cable glute kickback | Cable | each
    Cable hip abduction | Cable | each
    Hip abduction machine | Machine
    Banded lateral walk | Band | each
    Clamshell | Band | each
    Kettlebell swing | Kettlebell
    Lying leg curl | Machine
    Seated leg curl | Machine
    Standing leg curl | Machine | each
    Cable leg curl | Cable
    Dumbbell leg curl | Dumbbell
    Stability ball leg curl | Stability ball | body
    Sliding leg curl | Sliders | body
    Nordic curl | Bodyweight | body
    Nordic curl negatives | Bodyweight | body
    Band-assisted Nordic curl | Band | body
    Glute-ham raise | Bodyweight | body
    45-degree hip extension | Bodyweight | body`,
  Calves: `
    Standing calf raise | Machine
    Seated calf raise | Machine
    Smith machine calf raise | Smith machine
    Leg press calf raise | Machine
    Dumbbell calf raise | Dumbbell
    Barbell calf raise | Barbell
    Single-leg calf raise | Dumbbell | each
    Donkey calf raise | Machine
    Bodyweight calf raise | Bodyweight | body
    Tibialis raise | Bodyweight | body`,
  Core: `
    Hanging knee raise | Bodyweight | body
    Hanging leg raise | Bodyweight | body
    Toes-to-bar | Bodyweight | body
    Captain's chair knee raise | Bodyweight | body
    Lying leg raise | Bodyweight | body
    Reverse crunch | Bodyweight | body
    Crunch | Bodyweight | body
    Sit-up | Bodyweight | body
    Decline sit-up | Bodyweight | body
    Bicycle crunch | Bodyweight | body each
    V-up | Bodyweight | body
    Flutter kick | Bodyweight | time
    Russian twist | Plate | each
    Cable crunch | Cable
    Machine crunch | Machine
    Pallof press | Cable | each
    Band Pallof press | Band | each
    Cable woodchop | Cable | each
    Low-to-high woodchop | Cable | each
    Landmine rotation | Barbell | each
    Dumbbell side bend | Dumbbell | each
    Plank | Bodyweight | time
    Side plank | Bodyweight | time each
    Hollow hold | Bodyweight | time
    L-sit | Bodyweight | time
    Dead bug | Bodyweight | body each
    Bird dog | Bodyweight | body each
    Ab wheel rollout | Ab wheel | body
    Stability ball rollout | Stability ball | body
    Stability ball crunch | Stability ball | body
    Mountain climber | Bodyweight | time
    Dragon flag | Bodyweight | body`,
  "Forearms and carries": `
    Farmer's carry | Dumbbell | time
    Suitcase carry | Dumbbell | time each
    Overhead carry | Dumbbell | time
    Front rack carry | Kettlebell | time
    Trap bar carry | Trap bar | time
    Wrist curl | Dumbbell
    Reverse wrist curl | Dumbbell
    Wrist roller | Plate
    Plate pinch hold | Plate | time
    Barbell hold | Barbell | time
    Towel hang | Bodyweight | time`,
  "Full body": `
    Power clean | Barbell
    Hang clean | Barbell
    Clean and press | Barbell
    Clean and jerk | Barbell
    Snatch | Barbell
    High pull | Barbell
    Thruster | Barbell
    Dumbbell thruster | Dumbbell
    Dumbbell snatch | Dumbbell | each
    Kettlebell clean | Kettlebell | each
    Kettlebell snatch | Kettlebell | each
    Turkish get-up | Kettlebell | each
    Medicine ball slam | Medicine ball
    Wall ball | Medicine ball
    Burpee | Bodyweight | body
    Bear crawl | Bodyweight | time
    Sled push | Sled | time
    Sled pull | Sled | time
    Battle ropes | Ropes | time`,
  Cardio: `
    Cardio | Any | cardio
    Treadmill walk | Machine | cardio
    Incline treadmill walk | Machine | cardio
    Treadmill run | Machine | cardio
    Outdoor walk | Outdoors | cardio
    Outdoor run | Outdoors | cardio
    Hike | Outdoors | cardio
    Rucking | Outdoors | cardio
    Stationary bike | Machine | cardio
    Outdoor cycling | Outdoors | cardio
    Air bike | Machine | cardio
    Elliptical | Machine | cardio
    Rowing machine | Machine | cardio
    Ski erg | Machine | cardio
    Stair climber | Machine | cardio
    Swimming | Pool | cardio
    Jump rope | Rope | cardio
    Intervals | Any | cardio
    Dance or cardio class | Any | cardio
    Sports | Any | cardio
    Yoga | Mat | cardio
    Stretching | Mat | cardio
    Foam rolling | Mat | cardio`,
};

// What to do when a bodyweight exercise gets too easy.
const HARDER_TIPS = {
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
const SMALL_STEP_EXERCISES = [
  "Dumbbell lateral raise", "Seated lateral raise", "Leaning lateral raise", "Cable lateral raise",
  "Dumbbell front raise", "Cable front raise", "Dumbbell rear delt fly", "Cable rear delt fly",
  "Cable external rotation", "Cable internal rotation", "Prone Y raise", "Prone T raise",
  "Scaption raise", "Cuban press",
];

// Turn the text above into a list the app can use.
const LIBRARY = [];
for (const group in LIBRARY_TEXT) {
  for (const line of LIBRARY_TEXT[group].trim().split("\n")) {
    const [name, gear, tags = ""] = line.split("|").map((part) => part.trim());
    const kind = ["body", "assist", "time", "cardio"].find((k) => tags.includes(k)) || "weight";
    LIBRARY.push({ name, group, gear, kind, each: tags.includes("each") });
  }
}
