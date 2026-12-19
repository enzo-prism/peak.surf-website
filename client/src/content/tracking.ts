// Shown on Features and included verbatim in the plain-text reference.
export const tracking = {
  question: "Can I track surfing with just an iPhone?",
  answer: "Yes. Peak lets you log a surf by hand or time it on your iPhone. To estimate waves and ride speeds, Peak needs a surfing workout with a usable GPS route from Apple Health.",
  options: [
    {
      method: "Log a finished surf",
      records: "Start with a spot name. Add the board, time, rating and notes you remember.",
      needs: "iPhone or iPad. No GPS or Health access required.",
    },
    {
      method: "Start a timer",
      records: "Elapsed time from start to finish, including paddling and waiting between sets.",
      needs: "Start and stop the phone timer yourself. It doesn’t record a GPS route.",
    },
    {
      method: "Import a workout",
      records: "Workout times plus editable estimates of waves, speed, longest ride and paddle distance when a route is available.",
      needs: "A separate workout app, such as one on Apple Watch, and permission to read Apple Health on iPhone.",
    },
  ],
};
