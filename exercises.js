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
    Svend press | Plate
    Wide-grip bench press | Barbell
    Reverse-grip bench press | Barbell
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
    Single-arm dumbbell bench press | Dumbbell | each
    Alternating dumbbell bench press | Dumbbell | each
    Paused dumbbell bench press | Dumbbell
    Tempo dumbbell bench press | Dumbbell
    Close-grip dumbbell bench press | Dumbbell
    Low-incline dumbbell press | Dumbbell
    Neutral-grip incline dumbbell press | Dumbbell
    Paused incline dumbbell press | Dumbbell
    Hex dumbbell press | Dumbbell
    Crush-grip dumbbell press | Dumbbell
    Reverse-grip dumbbell press | Dumbbell
    Incline hex press | Dumbbell
    Decline dumbbell fly | Dumbbell
    Single-arm dumbbell fly | Dumbbell | each
    Floor dumbbell fly | Dumbbell
    Kettlebell bench press | Kettlebell
    Kettlebell floor press | Kettlebell
    Single-arm kettlebell bench press | Kettlebell | each
    Single-arm kettlebell floor press | Kettlebell | each
    Kettlebell pullover | Kettlebell
    Decline Smith machine press | Smith machine
    Wide-grip Smith machine press | Smith machine
    Reverse-grip Smith machine press | Smith machine
    Paused Smith machine press | Smith machine
    Smith machine floor press | Smith machine
    Single-arm machine chest press | Machine | each
    Decline machine chest press | Machine
    Close-grip machine chest press | Machine
    Wide-grip machine chest press | Machine
    Neutral-grip machine chest press | Machine
    Plate-loaded chest press | Machine
    Plate-loaded incline press | Machine
    Plate-loaded decline press | Machine
    Single-arm plate-loaded chest press | Machine | each
    Single-arm plate-loaded incline press | Machine | each
    Single-arm plate-loaded decline press | Machine | each
    Machine fly | Machine
    Single-arm pec deck fly | Machine | each
    Machine pullover | Machine
    Single-arm cable fly | Cable | each
    Seated cable fly | Cable
    Incline cable fly | Cable
    Decline cable fly | Cable
    Lying cable fly | Cable
    Kneeling cable fly | Cable
    Mid-height cable fly | Cable
    Low-to-high single-arm cable fly | Cable | each
    High-to-low single-arm cable fly | Cable | each
    Cable crossover | Cable
    Incline cable press | Cable
    Decline cable press | Cable
    Seated cable press | Cable
    Standing cable press | Cable
    Band chest press | Band
    Band fly | Band
    Band crossover | Band
    Incline band press | Band
    Archer push-up | Bodyweight | body
    Spiderman push-up | Bodyweight | body
    Staggered-hand push-up | Bodyweight | body
    Single-arm push-up | Bodyweight | body each
    Weighted push-up | Bodyweight | body
    Close-grip push-up | Bodyweight | body
    Tempo push-up | Bodyweight | body
    Paused push-up | Bodyweight | body
    Explosive push-up | Bodyweight | body
    Clapping push-up | Bodyweight | body
    T push-up | Bodyweight | body
    Ring push-up | Rings | body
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
    Weighted chest dip | Bodyweight | body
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
    Superman | Bodyweight | body
    Weighted pull-up | Bodyweight | body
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
    Weighted chin-up | Bodyweight | body
    Close-grip chin-up | Bodyweight | body
    Wide-grip chin-up | Bodyweight | body
    Ring chin-up | Rings | body
    Paused chin-up | Bodyweight | body
    L-sit chin-up | Bodyweight | body
    Foot-assisted chin-up | Bodyweight | body
    Foot-assisted neutral-grip pull-up | Bodyweight | body
    Band-assisted chin-up | Band | body
    Band-assisted neutral-grip pull-up | Band | body
    Machine-assisted chin-up | Machine | assist
    Machine-assisted neutral-grip pull-up | Machine | assist
    Neutral-grip pull-up negatives | Bodyweight | body
    Wide-grip pull-up negatives | Bodyweight | body
    Weighted pull-up negatives | Bodyweight | body
    Pull-up top hold | Bodyweight | time
    Chin-up top hold | Bodyweight | time
    Active hang | Bodyweight | time
    Single-arm hang | Bodyweight | time each
    Muscle-up | Bodyweight | body
    Ring muscle-up | Rings | body
    Single-arm lat pulldown | Cable | each
    Behind-the-neck lat pulldown | Cable
    Paused lat pulldown | Cable
    Kneeling lat pulldown | Cable
    Rope lat pulldown | Cable
    V-bar lat pulldown | Cable
    MAG-grip lat pulldown | Cable
    Half-kneeling two-arm pulldown | Cable
    Plate-loaded lat pulldown | Machine
    Single-arm plate-loaded lat pulldown | Machine | each
    Rope straight-arm pulldown | Cable
    Single-arm straight-arm pulldown | Cable | each
    Incline bench straight-arm pulldown | Cable
    Kneeling straight-arm pulldown | Cable
    Cable pullover | Cable
    Lying cable pullover | Cable
    Paused barbell row | Barbell
    Tempo barbell row | Barbell
    Wide-grip barbell row | Barbell
    Deadstop barbell row | Barbell
    Snatch-grip barbell row | Barbell
    Yates row | Barbell
    Meadows row | Barbell | each
    Single-arm landmine row | Barbell | each
    Chest-supported T-bar row | Machine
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
    High machine row | Machine
    Low machine row | Machine
    Wide-grip machine row | Machine
    Single-arm machine row | Machine | each
    Neutral-grip machine row | Machine
    Plate-loaded row | Machine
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
    Block pull | Barbell
    Weighted back extension | Bodyweight | body
    Single-leg back extension | Bodyweight | body each
    Machine back extension | Machine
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
    Swimmer | Bodyweight | time`,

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
    Handstand push-up | Bodyweight | body
    Paused overhead press | Barbell
    Tempo overhead press | Barbell
    Overhead pin press | Barbell
    Z press | Barbell
    Klokov press | Barbell
    Bradford press | Barbell
    Push jerk | Barbell
    Split jerk | Barbell
    Kneeling barbell press | Barbell
    Football bar overhead press | Football bar
    Log press | Log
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
    Kettlebell windmill | Kettlebell | each
    Kettlebell arm bar | Kettlebell | each
    Seated Smith machine overhead press | Smith machine
    Single-arm Smith machine overhead press | Smith machine | each
    Behind-the-neck Smith machine overhead press | Smith machine
    Single-arm machine shoulder press | Machine | each
    Neutral-grip machine shoulder press | Machine
    Plate-loaded machine shoulder press | Machine
    Viking press | Machine
    Standing landmine press | Barbell | each
    Kneeling landmine press | Barbell | each
    Two-arm landmine press | Barbell
    Single-arm cable shoulder press | Cable | each
    Seated cable shoulder press | Cable
    Half-kneeling cable shoulder press | Cable | each
    Band overhead press | Band
    Band lateral raise | Band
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
    Chest-supported rear delt fly | Dumbbell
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
    Dumbbell upright row | Dumbbell
    Kettlebell upright row | Kettlebell
    EZ-bar upright row | EZ bar
    Smith machine upright row | Smith machine
    Wide-grip barbell upright row | Barbell
    Rope upright row | Cable
    Single-arm dumbbell upright row | Dumbbell | each
    Behind-the-back barbell shrug | Barbell
    Snatch-grip barbell shrug | Barbell
    Overhead barbell shrug | Barbell
    Paused barbell shrug | Barbell
    Seated dumbbell shrug | Dumbbell
    Incline dumbbell shrug | Dumbbell
    Single-arm dumbbell shrug | Dumbbell | each
    Smith machine shrug | Smith machine
    Cable shrug | Cable
    Machine shrug | Machine
    Kettlebell shrug | Kettlebell
    Plate shrug | Plate
    Single-arm cable shrug | Cable | each
    Side-lying dumbbell external rotation | Dumbbell | each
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
    Scapular push-up | Bodyweight | body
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
    Kelso shrug | Dumbbell
    Farmer's walk shrug | Dumbbell
    Calf machine shrug | Machine
    Band external rotation at 90 degrees | Band | each
    Band pull-apart, underhand | Band
    Band pull-apart, overhead | Band
    Band pull-apart, diagonal | Band | each`,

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
    Resistance band curl | Band
    Wide-grip barbell curl | Barbell
    Close-grip barbell curl | Barbell
    Seated barbell curl | Barbell
    Paused barbell curl | Barbell
    Tempo barbell curl | Barbell
    Cheat barbell curl | Barbell
    Wide-grip EZ-bar curl | EZ bar
    Close-grip EZ-bar curl | EZ bar
    Seated EZ-bar curl | EZ bar
    Lying EZ-bar curl | EZ bar
    Seated dumbbell curl | Dumbbell
    Single-arm dumbbell curl | Dumbbell | each
    Paused dumbbell curl | Dumbbell
    Tempo dumbbell curl | Dumbbell
    Supinating dumbbell curl | Dumbbell
    Wide dumbbell curl | Dumbbell
    Lying dumbbell curl | Dumbbell
    Prone incline dumbbell curl | Dumbbell
    Seated hammer curl | Dumbbell
    Alternating hammer curl | Dumbbell | each
    Incline hammer curl | Dumbbell
    Single-arm hammer curl | Dumbbell | each
    Incline alternating dumbbell curl | Dumbbell | each
    Seated alternating dumbbell curl | Dumbbell | each
    Waiter curl | Dumbbell
    Pinwheel curl | Dumbbell | each
    Kettlebell curl | Kettlebell
    Single-arm kettlebell curl | Kettlebell | each
    Kettlebell hammer curl | Kettlebell
    Barbell preacher curl | Barbell
    Cable preacher curl | Cable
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
    Barbell reverse curl | Barbell
    Dumbbell reverse curl | Dumbbell
    Cable reverse curl | Cable
    Machine reverse curl | Machine
    Machine biceps curl | Machine
    Single-arm machine biceps curl | Machine | each
    Plate-loaded machine biceps curl | Machine
    Cable concentration curl | Cable | each
    Barbell curl 21s | Barbell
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
    Strict curl | Barbell
    Rope hammer curl, high pulley | Cable
    Incline cable curl, single-arm | Cable | each
    Towel curl | Kettlebell
    Chin-up curl | Bodyweight | body
    Inverted row curl | Bodyweight | body
    Axle curl | Axle bar
    Football bar hammer curl | Football bar`,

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
    Band pushdown | Band
    Straight-bar pushdown | Cable
    V-bar pushdown | Cable
    EZ-bar pushdown | Cable
    Kneeling pushdown | Cable
    Cross-body cable pushdown | Cable
    Single-arm rope pushdown | Cable | each
    Single-arm reverse-grip pushdown | Cable | each
    Rope overhead cable extension | Cable
    Straight-bar overhead cable extension | Cable
    Single-arm overhead cable extension | Cable | each
    Kneeling overhead cable extension | Cable
    Incline overhead cable extension | Cable
    Lying overhead cable extension | Cable
    Cross-body overhead cable extension | Cable | each
    Barbell overhead triceps extension | Barbell
    EZ-bar overhead triceps extension | EZ bar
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
    Weighted triceps dip | Bodyweight | body
    Ring triceps dip | Rings | body
    Paused triceps dip | Bodyweight | body
    Straight-bar triceps dip | Bodyweight | body
    Assisted triceps dip | Machine | assist
    Weighted bench dip | Bodyweight | body
    Feet-elevated bench dip | Bodyweight | body
    Triceps dip negatives | Bodyweight | body
    Single-arm machine triceps extension | Machine | each
    Overhead machine triceps extension | Machine
    Plate-loaded machine triceps extension | Machine
    Single-arm band pushdown | Band | each
    Reverse-grip band pushdown | Band
    TRX triceps extension | Suspension | body
    Bodyweight triceps extension | Bodyweight | body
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
    Copenhagen plank | Bodyweight | time each
    High-bar squat | Barbell
    Tempo squat | Barbell
    Pin squat | Barbell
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
    Trap bar squat | Trap bar
    Hack squat with barbell | Barbell
    Landmine squat | Barbell
    Landmine goblet squat | Barbell
    Landmine hack squat | Barbell
    Landmine reverse lunge | Barbell | each
    Landmine split squat | Barbell | each
    Heels-elevated goblet squat | Dumbbell
    Paused goblet squat | Dumbbell
    Tempo goblet squat | Dumbbell
    Banded goblet squat | Dumbbell
    Sumo goblet squat | Dumbbell
    Kettlebell goblet squat | Kettlebell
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
    Reverse hack squat | Machine
    Narrow-stance hack squat | Machine
    Paused hack squat | Machine
    Single-leg hack squat | Machine | each
    V-squat | Machine
    Reverse V-squat | Machine
    Wide-stance leg press | Machine
    Narrow-stance leg press | Machine
    High-foot leg press | Machine
    Low-foot leg press | Machine
    Paused leg press | Machine
    Horizontal leg press | Machine
    Vertical leg press | Machine
    Paused leg extension | Machine
    Toes-in leg extension | Machine
    Toes-out leg extension | Machine
    Leaning-back leg extension | Machine
    Cable leg extension | Cable | each
    Band leg extension | Band | each
    Dumbbell leg extension | Dumbbell
    Bodyweight split squat | Bodyweight | body each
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
    Smith machine Bulgarian split squat | Smith machine | each
    Kettlebell Bulgarian split squat | Kettlebell | each
    Goblet Bulgarian split squat | Dumbbell | each
    Front-rack Bulgarian split squat | Dumbbell | each
    Paused Bulgarian split squat | Dumbbell | each
    Deficit Bulgarian split squat | Dumbbell | each
    Safety bar Bulgarian split squat | Safety bar | each
    Cable Bulgarian split squat | Cable | each
    TRX Bulgarian split squat | Suspension | body each
    Bodyweight walking lunge | Bodyweight | body each
    Barbell walking lunge | Barbell | each
    Kettlebell walking lunge | Kettlebell | each
    Goblet walking lunge | Dumbbell | each
    Overhead walking lunge | Plate | each
    Front-rack walking lunge | Dumbbell | each
    Lateral walking lunge | Bodyweight | body each
    Sandbag walking lunge | Sandbag | each
    Zercher walking lunge | Barbell | each
    Bodyweight reverse lunge | Bodyweight | body each
    Barbell reverse lunge | Barbell | each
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
    Jumping lunge | Bodyweight | body each
    Bodyweight step-up | Bodyweight | body each
    Barbell step-up | Barbell | each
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
    Cossack squat | Bodyweight | body each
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
    Reverse Nordic curl | Bodyweight | body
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
    45-degree hip extension | Bodyweight | body
    Paused deadlift | Barbell
    Tempo deadlift | Barbell
    Snatch-grip deadlift | Barbell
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
    B-stance Romanian deadlift | Dumbbell | each
    Staggered-stance dumbbell Romanian deadlift | Dumbbell | each
    B-stance Smith machine Romanian deadlift | Smith machine | each
    Barbell single-leg Romanian deadlift | Barbell | each
    Kettlebell single-leg Romanian deadlift | Kettlebell | each
    Cable single-leg Romanian deadlift | Cable | each
    Smith machine single-leg Romanian deadlift | Smith machine | each
    Landmine single-leg Romanian deadlift | Barbell | each
    Bodyweight single-leg Romanian deadlift | Bodyweight | body each
    Assisted single-leg Romanian deadlift | Bodyweight | body each
    Dumbbell stiff-leg deadlift | Dumbbell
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
    Bodyweight hip thrust | Bodyweight | body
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
    Frog pump | Bodyweight | body
    Weighted frog pump | Dumbbell
    Band pull-through | Band
    Kettlebell pull-through | Kettlebell
    Bent-knee cable glute kickback | Cable | each
    Standing cable glute kickback | Cable | each
    Kneeling cable glute kickback | Cable | each
    Machine glute kickback | Machine | each
    Band glute kickback | Band | each
    Smith machine glute kickback | Smith machine | each
    Donkey kick | Bodyweight | body each
    Banded donkey kick | Band | each
    Fire hydrant | Bodyweight | body each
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
    Single-leg lying leg curl | Machine | each
    Single-leg seated leg curl | Machine | each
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
    Standing calf raise | Machine
    Seated calf raise | Machine
    Smith machine calf raise | Smith machine
    Leg press calf raise | Machine
    Dumbbell calf raise | Dumbbell
    Barbell calf raise | Barbell
    Single-leg calf raise | Dumbbell | each
    Donkey calf raise | Machine
    Bodyweight calf raise | Bodyweight | body
    Tibialis raise | Bodyweight | body
    Paused standing calf raise | Machine
    Single-leg standing calf raise | Machine | each
    Toes-in standing calf raise | Machine
    Toes-out standing calf raise | Machine
    Partial standing calf raise | Machine
    Tempo standing calf raise | Machine
    Deficit standing calf raise | Machine
    Single-leg seated calf raise | Machine | each
    Paused seated calf raise | Machine
    Dumbbell seated calf raise | Dumbbell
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
    Bodyweight single-leg calf raise | Bodyweight | body each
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
    Dragon flag | Bodyweight | body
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
    Weighted crunch | Bodyweight | body
    Decline crunch | Bodyweight | body
    Oblique crunch | Bodyweight | body
    Cross-body crunch | Bodyweight | body
    Long-arm crunch | Bodyweight | body
    Double crunch | Bodyweight | body
    Frog crunch | Bodyweight | body
    Vertical-leg crunch | Bodyweight | body
    Pulse crunch | Bodyweight | body
    Heel-touch crunch | Bodyweight | body
    Side crunch | Bodyweight | body
    Weighted sit-up | Bodyweight | body
    Butterfly sit-up | Bodyweight | body
    Decline weighted sit-up | Bodyweight | body
    GHD sit-up | Bodyweight | body
    Straight-leg sit-up | Bodyweight | body
    Standing cable crunch | Cable
    Oblique cable crunch | Cable
    Seated cable crunch | Cable
    Single-arm cable crunch | Cable | each
    Machine rotary torso | Machine | each
    Machine side crunch | Machine
    Tuck-up | Bodyweight | body
    Jackknife | Bodyweight | body
    Starfish crunch | Bodyweight | body
    Toe touch crunch | Bodyweight | body
    Scissor kick | Bodyweight | time
    Hollow rock | Bodyweight | time
    Arch hold | Bodyweight | time
    Boat hold | Bodyweight | time
    Plank jack | Bodyweight | time
    Bodyweight Russian twist | Bodyweight | body each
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
    Weighted plank | Bodyweight | time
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
    Reverse plank | Bodyweight | time
    Bear plank | Bodyweight | time
    Plank with shoulder tap | Bodyweight | body
    Plank with leg lift | Bodyweight | body
    Plank with reach | Bodyweight | body
    Plank hip dip | Bodyweight | body
    Plank up-down | Bodyweight | body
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
    Stomach vacuum | Bodyweight | time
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
    Yoke carry | Strongman | time
    Husafell carry | Strongman | time
    Farmer's march | Dumbbell | time
    Barbell wrist curl | Barbell
    Cable wrist curl | Cable
    Behind-the-back barbell wrist curl | Barbell
    Single-arm wrist curl | Dumbbell | each
    Kettlebell wrist curl | Kettlebell
    EZ-bar wrist curl | EZ bar
    Band wrist curl | Band
    Machine wrist curl | Machine
    Barbell reverse wrist curl | Barbell
    Cable reverse wrist curl | Cable
    EZ-bar reverse wrist curl | EZ bar
    Single-arm reverse wrist curl | Dumbbell | each
    Band reverse wrist curl | Band
    Finger curl | Barbell
    Hand gripper | Gripper | each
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
    Neck curl | Plate
    Neck extension | Plate
    Lying neck raise | Plate
    Side neck raise | Plate
    Neck harness extension | Harness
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

  "Full body and strongman": `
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
    Battle ropes | Ropes | time
    Barbell thruster | Barbell
    Kettlebell thruster | Kettlebell
    Single-arm dumbbell thruster | Dumbbell | each
    Single-arm kettlebell thruster | Kettlebell | each
    Sandbag thruster | Sandbag
    Landmine thruster | Barbell
    Man maker | Dumbbell
    Devil press | Dumbbell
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
    Atlas stone load | Strongman
    Atlas stone over shoulder | Strongman
    Sandbag load | Strongman
    Sandbag over shoulder | Strongman
    Keg load | Strongman
    Keg over shoulder | Strongman
    Tire flip | Tire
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
    Inchworm | Bodyweight | body
    Rope climb | Rope | body
    Legless rope climb | Rope | body`,

  "Olympic and power": `
    Hang power clean | Barbell
    Block clean | Barbell
    Muscle clean | Barbell
    Squat clean | Barbell
    High-hang clean | Barbell
    Low-hang clean | Barbell
    Dumbbell clean | Dumbbell
    Dumbbell hang clean | Dumbbell
    Double kettlebell clean | Kettlebell
    Sandbag clean | Sandbag
    Medicine ball clean | Medicine ball
    Trap bar clean | Trap bar
    Power snatch | Barbell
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
    Clean pull | Barbell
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
    Kettlebell clean and press | Kettlebell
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
    Speed squat | Barbell`,

  Plyometrics: `
    Seated box jump | Bodyweight | body
    Single-leg box jump | Bodyweight | body each
    Lateral box jump | Bodyweight | body
    Weighted box jump | Bodyweight | body
    Step-down box jump | Bodyweight | body
    Rotational box jump | Bodyweight | body
    Depth jump | Bodyweight | body
    Depth drop | Bodyweight | body
    Broad jump | Bodyweight | body
    Vertical jump | Bodyweight | body
    Tuck jump | Bodyweight | body
    Star jump | Bodyweight | body
    Split jump | Bodyweight | body
    Lateral jump | Bodyweight | body
    Hurdle jump | Bodyweight | body
    Countermovement jump | Bodyweight | body
    Pogo jump | Bodyweight | body
    180-degree jump | Bodyweight | body
    Single-leg broad jump | Bodyweight | body each
    Skater jump | Bodyweight | body each
    Single-leg hop | Bodyweight | body each
    Single-leg lateral hop | Bodyweight | body each
    Single-leg pogo | Bodyweight | body each
    Bounding | Bodyweight | body
    Jumping jack | Bodyweight | time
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
    High knees | Bodyweight | time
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
    Band-resisted jump | Band | body`,

  Gymnastics: `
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
    Standing hamstring stretch | Mat | time each
    Seated hamstring stretch | Mat | time each
    Lying hamstring stretch | Mat | time each
    Banded hamstring stretch | Mat | time each
    Standing quad stretch | Mat | time each
    Side-lying quad stretch | Mat | time each
    Couch stretch | Mat | time each
    Kneeling hip flexor stretch | Mat | time each
    Figure-four stretch | Mat | time each
    Seated glute stretch | Mat | time each
    Standing calf stretch | Mat | time each
    Bent-knee calf stretch | Mat | time each
    Downward dog calf pedal | Mat | time each
    IT band stretch | Mat | time each
    Lying knee-to-chest stretch | Mat | time each
    Side-lying lat stretch | Mat | time each
    Tibialis stretch | Mat | time
    Pigeon pose | Mat | time each
    Half split | Mat | time each
    Lizard pose | Mat | time each
    World's greatest stretch hold | Mat | time each
    90/90 hip hold | Mat | time each
    Thread the needle hold | Mat | time each
    Butterfly stretch | Mat | time
    Frog stretch | Mat | time
    Straddle stretch | Mat | time
    Wide-leg forward fold | Mat | time
    Happy baby stretch | Mat | time
    Pancake stretch | Mat | time
    Pike stretch | Mat | time
    Middle splits stretch | Mat | time
    Double knee-to-chest stretch | Mat | time
    Doorway chest stretch | Mat | time each
    Wall chest stretch | Mat | time each
    Behind-the-back chest stretch | Mat | time each
    Lat stretch | Mat | time each
    Upper back stretch | Mat | time each
    Overhead triceps stretch | Mat | time each
    Biceps wall stretch | Mat | time each
    Cross-body shoulder stretch | Mat | time each
    Sleeper stretch | Mat | time each
    Wrist flexor stretch | Mat | time each
    Wrist extensor stretch | Mat | time each
    Neck side stretch | Mat | time each
    Upper trap stretch | Mat | time each
    Levator scapulae stretch | Mat | time each
    Child's pose lat stretch | Mat | time each
    Bench lat stretch | Mat | time each
    Child's pose | Mat | time
    Cobra pose | Mat | time
    Downward dog | Mat | time
    Puppy pose | Mat | time
    Bridge pose | Mat | time
    Sphinx pose | Mat | time
    Camel pose | Mat | time
    Forward fold | Mat | time
    Deep squat hold | Mat | time
    Supine twist | Mat | time each
    Legs up the wall | Mat | time
    Garland pose | Mat | time
    Upward dog | Mat | time
    Cat-cow | Mat | body
    Shoulder pass-through | Mat | body
    Arm circles | Mat | body
    Band dislocate | Mat | body
    Foam roller chest opener | Mat | body
    Hip circles | Mat | body
    Deep squat rock | Mat | body
    Jefferson roll-down | Mat | body
    Segmental spine roll | Mat | body
    Bench thoracic extension | Mat | body
    90/90 hip switch | Mat | body each
    Thread the needle | Mat | body each
    Open book | Mat | body each
    World's greatest stretch | Mat | body each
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
    Foam roll quads | Foam roller | time
    Foam roll hamstrings | Foam roller | time
    Foam roll glutes | Foam roller | time
    Foam roll calves | Foam roller | time
    Foam roll IT band | Foam roller | time
    Foam roll upper back | Foam roller | time
    Foam roll lats | Foam roller | time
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
    Wall angel | Mat | body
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
    Recumbent bike | Machine | cardio
    Spin class | Machine | cardio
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
    Shadow boxing | Any | cardio
    Heavy bag | Any | cardio
    Boxing class | Any | cardio
    Kickboxing | Any | cardio
    Muay Thai | Any | cardio
    Jiu-jitsu | Any | cardio
    Wrestling | Any | cardio
    Karate | Any | cardio
    Judo | Any | cardio
    Taekwondo | Any | cardio
    Fencing | Any | cardio
    HIIT class | Any | cardio
    Tabata | Any | cardio
    Circuit training | Any | cardio
    CrossFit workout | Any | cardio
    EMOM | Any | cardio
    AMRAP | Any | cardio
    Step aerobics | Any | cardio
    Zumba | Any | cardio
    Barre | Any | cardio
    Pilates | Any | cardio
    Reformer Pilates | Any | cardio
    Hot yoga | Any | cardio
    Power yoga | Any | cardio
    Yin yoga | Any | cardio
    Tai chi | Any | cardio
    Basketball | Any | cardio
    Soccer | Any | cardio
    Tennis | Any | cardio
    Pickleball | Any | cardio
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
    Rock climbing | Any | cardio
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
    Sprint intervals | Outdoors | cardio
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
  tgu: "turkish get-up", hspu: "handstand push-up", ttb: "toes-to-bar", military: "overhead",
  flye: "fly", flies: "fly", flyes: "fly", hex: "trap bar", hammies: "hamstrings", abs: "core",
  delts: "shoulders", lats: "lat", pecs: "chest", quad: "quads", glute: "glutes", tricep: "triceps", bicep: "biceps",
  nosebreaker: "skull crusher", unilateral: "single", "1": "single", one: "single", walk: "carry",
};

// The same move under a second name, or not really an exercise. Kept so old workouts
// still work, but left out of the list you pick from.
const RETIRED = new Set([
  "Barbell Z press, seated on floor",
  "Barbell thruster",
  "Towel dead hang",
  "Plank jack hold",
  "Staggered-stance dumbbell Romanian deadlift",
  "Dip machine, seated",
  "Box jump, step down",
  "Squat to press",
  "Dumbbell squeeze press",
  "Crush-grip dumbbell press",
  "Cable fly on bench",
  "Glute bridge march",
  "Front-rack dumbbell squat",
  "Smith machine walking lunge step",
  "Massage gun",
  "Bear plank shoulder tap",
  "Quadruped hip extension",
  "Leg press, feet wide and high",
  "Assisted chest dip",
  "Lat pulldown to front, leaning back",
  "Neck side bend",
  "Jefferson curl, light",
  "Deadlift from pins"
]);

// Turn the text above into a list the app can use.
const LIBRARY = [];
for (const group in LIBRARY_TEXT) {
  for (const line of LIBRARY_TEXT[group].trim().split("\n")) {
    const [name, gear, tags = ""] = line.split("|").map((part) => part.trim());
    const kind = ["body", "assist", "time", "cardio"].find((k) => tags.includes(k)) || "weight";
    LIBRARY.push({ name, group, gear, kind, each: tags.includes("each") });
  }
}
