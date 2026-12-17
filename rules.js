// Secure internal knowledge assistant
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "Secure internal knowledge assistant",
  technology: "Azure",
  steps: [
    "Question",
    "Who is asking",
    "Search allowed files",
    "Check age",
    "Answer with source",
    "Log",
  ],
  setting: {
    label: "Flag a source older than",
    min: 3,
    max: 36,
    step: 3,
    value: 18,
    unit: " months",
  },
};

const samples = [
  { id: "Q-501", in: "Staff: how many vacation days do I get?", g: "staff" },
  { id: "Q-502", in: "Staff: what are the partner salary bands?", g: "staff" },
  { id: "Q-503", in: "HR: what are the partner salary bands?", g: "hr" },
  { id: "Q-504", in: "Staff: what is the travel expense limit?", g: "staff" },
  { id: "Q-505", in: "Staff: can we sponsor a local race?", g: "staff" },
];

const decide = (r, k) => {
  const D = [
      ["Vacation policy", "vacation days leave", ["staff", "hr"], 4],
      ["Salary bands", "partner salary bands", ["hr"], 6],
      ["Expense policy", "travel expense limit", ["staff", "hr"], 26],
    ],
    w = r.in.toLowerCase().match(/[a-z]+/g),
    h = D.map((d) => ({ d, n: d[1].split(" ").filter((x) => w.includes(x)).length })).sort(
      (a, b) => b.n - a.n,
    )[0];
  if (h.n < 2)
    return review(
      '"I could not find this." Sent to the office manager',
      "No source, so no answer is made up",
    );
  if (!h.d[2].includes(r.g))
    return stop(
      '"I could not find a document you can open."',
      "The file is outside this person's access",
    );
  if (h.d[3] > k)
    return review(
      "Answer held, source: " + h.d[0],
      "Source is " + h.d[3] + " months old; the owner confirms first",
    );
  return done("Answered, source: " + h.d[0], "Allowed for this person, " + h.d[3] + " months old");
};

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };
