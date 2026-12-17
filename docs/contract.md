# Policy library contract

[Overview](../README.md) · [Rules](../rules.js)

## Flag a source older than

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| 3 months | 18 months | 36 months | 3 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "Q-501",
  "in": "Staff: how many vacation days do I get?",
  "g": "staff"
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "Q-501",
  "result": "done",
  "out": "Answered, source: Vacation policy",
  "why": "Allowed for this person, 4 months old"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
