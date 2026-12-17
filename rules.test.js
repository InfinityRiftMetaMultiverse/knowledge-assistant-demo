const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "Q-501": ["done", "Answered, source: Vacation policy"],
  "Q-502": ["stop", '"I could not find a document you can open."'],
  "Q-503": ["done", "Answered, source: Salary bands"],
  "Q-504": ["review", "Answer held, source: Expense policy"],
  "Q-505": ["review", '"I could not find this." Sent to the office manager'],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 36 changes Q-504", () => {
  const row = run(36).find((r) => r.id === "Q-504");
  assert.deepEqual([row.result, row.out], ["done", "Answered, source: Expense policy"]);
});
