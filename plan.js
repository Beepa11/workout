// READY-MADE SPLITS
// -----------------
// The app starts with an empty week. These are the splits you can load from
// Settings > My split. Once loaded, everything about them can be changed in the app.
//
// Each line is one exercise:
//   ["Exercise name", sets, lowest reps, highest reps, rest in seconds]
//
// The name must match a name in exercises.js exactly. Days you leave out are rest days.
// For cardio the "reps" are minutes, and for holds they are seconds.
// Changing this file does not change a split you already loaded.

const SPLITS = [
  {
    name: "Upper, lower and cardio, 5 days",
    about: "The plan this app was first made for.",
    days: {
      mon: {
        title: "Upper body",
        list: [
          ["Pull-up negatives", 4, 3, 3, 120],
          ["Bench press", 4, 5, 5, 150],
          ["Bent-over row", 4, 6, 8, 120],
          ["Dumbbell overhead press", 3, 8, 12, 90],
          ["Half-kneeling 1-arm pulldown", 3, 10, 10, 60],
          ["Dumbbell curl", 2, 12, 12, 60],
          ["Triceps pushdown", 2, 12, 12, 60],
        ],
      },
      tue: {
        title: "Lower body",
        list: [
          ["Back squat", 4, 5, 8, 150],
          ["Smith machine hip thrust", 3, 8, 10, 120],
          ["Split squat", 3, 8, 8, 90],
          ["Cable leg curl", 3, 12, 12, 60],
          ["Standing calf raise", 3, 12, 15, 60],
        ],
      },
      wed: {
        title: "Cardio and core",
        list: [
          ["Cardio", 1, 20, 20, 60],
          ["Hanging knee raise", 3, 8, 12, 60],
          ["Cable crunch", 3, 10, 15, 60],
          ["Pallof press", 3, 10, 12, 60],
        ],
      },
      thu: {
        title: "Upper body",
        list: [
          ["Foot-assisted pull-up", 4, 5, 8, 120],
          ["Incline bench press", 3, 8, 12, 120],
          ["Smith machine inverted row", 3, 8, 12, 90],
          ["Straight-arm pulldown", 3, 12, 15, 60],
          ["Dumbbell lateral raise", 3, 12, 20, 60],
          ["Face pull", 2, 15, 15, 60],
          ["Dumbbell curl", 2, 12, 12, 60],
          ["Overhead triceps extension", 2, 12, 12, 60],
        ],
      },
      fri: {
        title: "Lower body",
        list: [
          ["Smith machine squat", 3, 8, 12, 120],
          ["Cable pull-through", 3, 12, 12, 90],
          ["Walking lunge", 3, 10, 10, 90],
          ["Nordic curl negatives", 3, 5, 5, 120],
          ["Standing calf raise", 3, 15, 15, 60],
        ],
      },
    },
  },
  {
    name: "Full body, 2 days",
    about: "The least time in the gym.",
    days: {
      mon: {
        title: "Full body A",
        list: [
          ["Back squat", 3, 5, 8, 150],
          ["Bench press", 3, 5, 8, 150],
          ["Bent-over row", 3, 6, 10, 120],
          ["Dumbbell lateral raise", 2, 12, 20, 60],
          ["Plank", 3, 30, 60, 60],
        ],
      },
      thu: {
        title: "Full body B",
        list: [
          ["Romanian deadlift", 3, 8, 10, 120],
          ["Dumbbell overhead press", 3, 8, 12, 90],
          ["Lat pulldown", 3, 8, 12, 90],
          ["Dumbbell curl", 2, 8, 12, 60],
          ["Triceps pushdown", 2, 10, 15, 60],
        ],
      },
    },
  },
  {
    name: "Full body, 3 days",
    about: "Everything three times a week. Good for beginners.",
    days: {
      mon: {
        title: "Full body A",
        list: [
          ["Back squat", 3, 5, 8, 150],
          ["Bench press", 3, 5, 8, 150],
          ["Bent-over row", 3, 6, 10, 120],
          ["Dumbbell lateral raise", 2, 12, 20, 60],
          ["Plank", 3, 30, 60, 60],
        ],
      },
      wed: {
        title: "Full body B",
        list: [
          ["Romanian deadlift", 3, 8, 10, 120],
          ["Dumbbell overhead press", 3, 8, 12, 90],
          ["Lat pulldown", 3, 8, 12, 90],
          ["Dumbbell curl", 2, 8, 12, 60],
          ["Triceps pushdown", 2, 10, 15, 60],
        ],
      },
      fri: {
        title: "Full body C",
        list: [
          ["Leg press", 3, 10, 15, 120],
          ["Incline dumbbell press", 3, 8, 12, 120],
          ["Seated cable row", 3, 8, 12, 90],
          ["Lying leg curl", 3, 10, 15, 60],
          ["Standing calf raise", 3, 10, 15, 60],
          ["Hanging knee raise", 3, 8, 15, 60],
        ],
      },
    },
  },
  {
    name: "Push pull legs, 3 days",
    about: "Pushing, pulling and legs once each.",
    days: {
      mon: {
        title: "Push",
        list: [
          ["Bench press", 4, 5, 8, 150],
          ["Incline dumbbell press", 3, 8, 12, 120],
          ["Seated dumbbell press", 3, 8, 12, 90],
          ["Dumbbell lateral raise", 3, 12, 20, 60],
          ["Triceps pushdown", 3, 10, 15, 60],
          ["Overhead triceps extension", 2, 10, 15, 60],
        ],
      },
      wed: {
        title: "Pull",
        list: [
          ["Lat pulldown", 4, 8, 12, 120],
          ["Bent-over row", 4, 6, 10, 120],
          ["Seated cable row", 3, 8, 12, 90],
          ["Face pull", 3, 12, 20, 60],
          ["Dumbbell curl", 3, 8, 12, 60],
          ["Hammer curl", 2, 10, 15, 60],
        ],
      },
      fri: {
        title: "Legs",
        list: [
          ["Back squat", 4, 5, 8, 180],
          ["Romanian deadlift", 3, 8, 10, 120],
          ["Leg press", 3, 10, 15, 120],
          ["Lying leg curl", 3, 10, 15, 60],
          ["Standing calf raise", 4, 10, 15, 60],
          ["Hanging knee raise", 3, 8, 15, 60],
        ],
      },
    },
  },
  {
    name: "Push pull legs, 6 days",
    about: "The same, twice a week.",
    days: {
      mon: {
        title: "Push",
        list: [
          ["Bench press", 4, 5, 8, 150],
          ["Incline dumbbell press", 3, 8, 12, 120],
          ["Seated dumbbell press", 3, 8, 12, 90],
          ["Dumbbell lateral raise", 3, 12, 20, 60],
          ["Triceps pushdown", 3, 10, 15, 60],
          ["Overhead triceps extension", 2, 10, 15, 60],
        ],
      },
      tue: {
        title: "Pull",
        list: [
          ["Lat pulldown", 4, 8, 12, 120],
          ["Bent-over row", 4, 6, 10, 120],
          ["Seated cable row", 3, 8, 12, 90],
          ["Face pull", 3, 12, 20, 60],
          ["Dumbbell curl", 3, 8, 12, 60],
          ["Hammer curl", 2, 10, 15, 60],
        ],
      },
      wed: {
        title: "Legs",
        list: [
          ["Back squat", 4, 5, 8, 180],
          ["Romanian deadlift", 3, 8, 10, 120],
          ["Leg press", 3, 10, 15, 120],
          ["Lying leg curl", 3, 10, 15, 60],
          ["Standing calf raise", 4, 10, 15, 60],
          ["Hanging knee raise", 3, 8, 15, 60],
        ],
      },
      thu: {
        title: "Push",
        list: [
          ["Bench press", 4, 5, 8, 150],
          ["Incline dumbbell press", 3, 8, 12, 120],
          ["Seated dumbbell press", 3, 8, 12, 90],
          ["Dumbbell lateral raise", 3, 12, 20, 60],
          ["Triceps pushdown", 3, 10, 15, 60],
          ["Overhead triceps extension", 2, 10, 15, 60],
        ],
      },
      fri: {
        title: "Pull",
        list: [
          ["Lat pulldown", 4, 8, 12, 120],
          ["Bent-over row", 4, 6, 10, 120],
          ["Seated cable row", 3, 8, 12, 90],
          ["Face pull", 3, 12, 20, 60],
          ["Dumbbell curl", 3, 8, 12, 60],
          ["Hammer curl", 2, 10, 15, 60],
        ],
      },
      sat: {
        title: "Legs",
        list: [
          ["Back squat", 4, 5, 8, 180],
          ["Romanian deadlift", 3, 8, 10, 120],
          ["Leg press", 3, 10, 15, 120],
          ["Lying leg curl", 3, 10, 15, 60],
          ["Standing calf raise", 4, 10, 15, 60],
          ["Hanging knee raise", 3, 8, 15, 60],
        ],
      },
    },
  },
  {
    name: "Upper lower, 4 days",
    about: "Upper body and lower body twice each.",
    days: {
      mon: {
        title: "Upper body A",
        list: [
          ["Bench press", 4, 5, 8, 150],
          ["Bent-over row", 4, 6, 10, 120],
          ["Dumbbell overhead press", 3, 8, 12, 90],
          ["Lat pulldown", 3, 8, 12, 90],
          ["Dumbbell curl", 3, 8, 12, 60],
          ["Triceps pushdown", 3, 10, 15, 60],
        ],
      },
      tue: {
        title: "Lower body A",
        list: [
          ["Back squat", 4, 5, 8, 180],
          ["Romanian deadlift", 3, 8, 10, 120],
          ["Walking lunge", 3, 10, 12, 90],
          ["Lying leg curl", 3, 10, 15, 60],
          ["Standing calf raise", 4, 10, 15, 60],
        ],
      },
      thu: {
        title: "Upper body B",
        list: [
          ["Incline dumbbell press", 4, 8, 12, 120],
          ["Seated cable row", 4, 8, 12, 90],
          ["Dumbbell lateral raise", 3, 12, 20, 60],
          ["Pull-up", 3, 5, 10, 120],
          ["Hammer curl", 3, 10, 15, 60],
          ["Overhead triceps extension", 3, 10, 15, 60],
        ],
      },
      fri: {
        title: "Lower body B",
        list: [
          ["Deadlift", 3, 3, 6, 180],
          ["Leg press", 4, 10, 15, 120],
          ["Bulgarian split squat", 3, 8, 12, 90],
          ["Seated leg curl", 3, 10, 15, 60],
          ["Seated calf raise", 4, 12, 20, 60],
          ["Cable crunch", 3, 10, 15, 60],
        ],
      },
    },
  },
  {
    name: "Push pull legs upper lower, 5 days",
    about: "Everything twice in five days.",
    days: {
      mon: {
        title: "Push",
        list: [
          ["Bench press", 4, 5, 8, 150],
          ["Incline dumbbell press", 3, 8, 12, 120],
          ["Seated dumbbell press", 3, 8, 12, 90],
          ["Dumbbell lateral raise", 3, 12, 20, 60],
          ["Triceps pushdown", 3, 10, 15, 60],
          ["Overhead triceps extension", 2, 10, 15, 60],
        ],
      },
      tue: {
        title: "Pull",
        list: [
          ["Lat pulldown", 4, 8, 12, 120],
          ["Bent-over row", 4, 6, 10, 120],
          ["Seated cable row", 3, 8, 12, 90],
          ["Face pull", 3, 12, 20, 60],
          ["Dumbbell curl", 3, 8, 12, 60],
          ["Hammer curl", 2, 10, 15, 60],
        ],
      },
      wed: {
        title: "Legs",
        list: [
          ["Back squat", 4, 5, 8, 180],
          ["Romanian deadlift", 3, 8, 10, 120],
          ["Leg press", 3, 10, 15, 120],
          ["Lying leg curl", 3, 10, 15, 60],
          ["Standing calf raise", 4, 10, 15, 60],
          ["Hanging knee raise", 3, 8, 15, 60],
        ],
      },
      fri: {
        title: "Upper body",
        list: [
          ["Incline dumbbell press", 4, 8, 12, 120],
          ["Seated cable row", 4, 8, 12, 90],
          ["Dumbbell lateral raise", 3, 12, 20, 60],
          ["Pull-up", 3, 5, 10, 120],
          ["Hammer curl", 3, 10, 15, 60],
          ["Overhead triceps extension", 3, 10, 15, 60],
        ],
      },
      sat: {
        title: "Lower body",
        list: [
          ["Deadlift", 3, 3, 6, 180],
          ["Leg press", 4, 10, 15, 120],
          ["Bulgarian split squat", 3, 8, 12, 90],
          ["Seated leg curl", 3, 10, 15, 60],
          ["Seated calf raise", 4, 12, 20, 60],
          ["Cable crunch", 3, 10, 15, 60],
        ],
      },
    },
  },
  {
    name: "One muscle a day, 5 days",
    about: "Chest, back, legs, shoulders, arms.",
    days: {
      mon: {
        title: "Chest",
        list: [
          ["Bench press", 4, 5, 8, 150],
          ["Incline dumbbell press", 3, 8, 12, 120],
          ["Machine chest press", 3, 10, 15, 90],
          ["Cable fly", 3, 12, 15, 60],
        ],
      },
      tue: {
        title: "Back",
        list: [
          ["Pull-up", 4, 5, 10, 120],
          ["Bent-over row", 4, 6, 10, 120],
          ["Lat pulldown", 3, 8, 12, 90],
          ["Seated cable row", 3, 10, 15, 90],
        ],
      },
      wed: {
        title: "Legs",
        list: [
          ["Back squat", 4, 5, 8, 180],
          ["Romanian deadlift", 3, 8, 10, 120],
          ["Leg press", 3, 10, 15, 120],
          ["Lying leg curl", 3, 10, 15, 60],
          ["Standing calf raise", 4, 10, 15, 60],
          ["Hanging knee raise", 3, 8, 15, 60],
        ],
      },
      thu: {
        title: "Shoulders",
        list: [
          ["Seated dumbbell press", 4, 6, 10, 120],
          ["Dumbbell lateral raise", 4, 12, 20, 60],
          ["Dumbbell rear delt fly", 3, 12, 20, 60],
          ["Face pull", 3, 12, 20, 60],
          ["Barbell shrug", 3, 8, 12, 90],
        ],
      },
      fri: {
        title: "Arms",
        list: [
          ["Barbell curl", 3, 8, 12, 90],
          ["Skull crusher", 3, 8, 12, 90],
          ["Hammer curl", 3, 10, 15, 60],
          ["Triceps pushdown", 3, 10, 15, 60],
          ["Preacher curl", 2, 10, 15, 60],
          ["Overhead triceps extension", 2, 10, 15, 60],
        ],
      },
    },
  },
  {
    name: "Arnold split, 6 days",
    about: "Chest and back, shoulders and arms, legs.",
    days: {
      mon: {
        title: "Chest and back",
        list: [
          ["Bench press", 4, 5, 8, 150],
          ["Incline dumbbell press", 3, 8, 12, 120],
          ["Machine chest press", 3, 10, 15, 90],
          ["Pull-up", 4, 5, 10, 120],
          ["Bent-over row", 4, 6, 10, 120],
          ["Lat pulldown", 3, 8, 12, 90],
        ],
      },
      tue: {
        title: "Shoulders and arms",
        list: [
          ["Seated dumbbell press", 4, 6, 10, 120],
          ["Dumbbell lateral raise", 4, 12, 20, 60],
          ["Dumbbell rear delt fly", 3, 12, 20, 60],
          ["Barbell curl", 3, 8, 12, 90],
          ["Skull crusher", 3, 8, 12, 90],
          ["Hammer curl", 3, 10, 15, 60],
          ["Triceps pushdown", 3, 10, 15, 60],
        ],
      },
      wed: {
        title: "Legs",
        list: [
          ["Back squat", 4, 5, 8, 180],
          ["Romanian deadlift", 3, 8, 10, 120],
          ["Leg press", 3, 10, 15, 120],
          ["Lying leg curl", 3, 10, 15, 60],
          ["Standing calf raise", 4, 10, 15, 60],
          ["Hanging knee raise", 3, 8, 15, 60],
        ],
      },
      thu: {
        title: "Chest and back",
        list: [
          ["Bench press", 4, 5, 8, 150],
          ["Incline dumbbell press", 3, 8, 12, 120],
          ["Machine chest press", 3, 10, 15, 90],
          ["Pull-up", 4, 5, 10, 120],
          ["Bent-over row", 4, 6, 10, 120],
          ["Lat pulldown", 3, 8, 12, 90],
        ],
      },
      fri: {
        title: "Shoulders and arms",
        list: [
          ["Seated dumbbell press", 4, 6, 10, 120],
          ["Dumbbell lateral raise", 4, 12, 20, 60],
          ["Dumbbell rear delt fly", 3, 12, 20, 60],
          ["Barbell curl", 3, 8, 12, 90],
          ["Skull crusher", 3, 8, 12, 90],
          ["Hammer curl", 3, 10, 15, 60],
          ["Triceps pushdown", 3, 10, 15, 60],
        ],
      },
      sat: {
        title: "Legs",
        list: [
          ["Back squat", 4, 5, 8, 180],
          ["Romanian deadlift", 3, 8, 10, 120],
          ["Leg press", 3, 10, 15, 120],
          ["Lying leg curl", 3, 10, 15, 60],
          ["Standing calf raise", 4, 10, 15, 60],
          ["Hanging knee raise", 3, 8, 15, 60],
        ],
      },
    },
  },
  {
    name: "Dumbbells only, 3 days",
    about: "Full body with just dumbbells.",
    days: {
      mon: {
        title: "Full body A",
        list: [
          ["Goblet squat", 3, 8, 12, 90],
          ["Dumbbell bench press", 3, 8, 12, 90],
          ["One-arm dumbbell row", 3, 8, 12, 60],
          ["Dumbbell lateral raise", 3, 12, 20, 60],
          ["Dumbbell curl", 2, 8, 12, 60],
        ],
      },
      wed: {
        title: "Full body B",
        list: [
          ["Dumbbell Romanian deadlift", 3, 8, 12, 90],
          ["Dumbbell overhead press", 3, 8, 12, 90],
          ["Chest-supported dumbbell row", 3, 8, 12, 90],
          ["Reverse lunge", 3, 8, 12, 60],
          ["Dumbbell overhead extension", 2, 10, 15, 60],
        ],
      },
      fri: {
        title: "Full body C",
        list: [
          ["Bulgarian split squat", 3, 8, 12, 90],
          ["Incline dumbbell press", 3, 8, 12, 90],
          ["Two-arm dumbbell row", 3, 8, 12, 90],
          ["Dumbbell hip thrust", 3, 10, 15, 60],
          ["Dumbbell calf raise", 3, 12, 20, 60],
        ],
      },
    },
  },
  {
    name: "No equipment, 3 days",
    about: "Bodyweight only, at home.",
    days: {
      mon: {
        title: "Full body A",
        list: [
          ["Push-up", 3, 8, 15, 90],
          ["Bodyweight squat", 3, 15, 25, 60],
          ["Glute bridge", 3, 12, 20, 60],
          ["Plank", 3, 30, 60, 60],
        ],
      },
      wed: {
        title: "Full body B",
        list: [
          ["Pike push-up", 3, 6, 12, 90],
          ["Bodyweight reverse lunge", 3, 10, 15, 60],
          ["Superman", 3, 10, 15, 60],
          ["Dead bug", 3, 8, 12, 60],
        ],
      },
      fri: {
        title: "Full body C",
        list: [
          ["Diamond push-up", 3, 6, 12, 90],
          ["Bodyweight split squat", 3, 10, 15, 60],
          ["Single-leg glute bridge", 3, 10, 15, 60],
          ["Side plank", 3, 20, 40, 60],
        ],
      },
    },
  },
];
