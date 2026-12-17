# Policy library verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | 3 months | 18 months | 36 months |
|---|---|---|---|---|
| Q-501 | Staff: how many vacation days do I get? | review | done | done |
| Q-502 | Staff: what are the partner salary bands? | stop | stop | stop |
| Q-503 | HR: what are the partner salary bands? | review | done | done |
| Q-504 | Staff: what is the travel expense limit? | review | review | done |
| Q-505 | Staff: can we sponsor a local race? | review | review | review |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **access by role** panel fits.
2. Set **Flag a source older than** to **36 months**. Confirm **Q-501** shows “Answered, source: Vacation policy”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **18 months**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Require travel guidance published in the last two years. Apply each setting, then compare the highlighted Q-504 record with its corresponding card. Reset the batch before performing the next check.
