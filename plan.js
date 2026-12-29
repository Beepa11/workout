// YOUR WEEKLY PLAN
// ----------------
// This is the easiest file to edit. Each line is one exercise:
//
//   ["Exercise name", sets, lowest reps, highest reps, rest in seconds]
//
// The name must match a name in exercises.js exactly.
// For cardio, the "reps" are minutes.
// (You can also change the plan inside the app, without touching this file.)

const PLAN = {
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
  sat: { title: "Rest day", list: [] },
  sun: { title: "Rest day", list: [] },
};
