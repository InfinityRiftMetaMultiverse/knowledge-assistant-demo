# Secure internal knowledge assistant

Answers were buried in email, SharePoint and policy files. Employees ask in plain words and get a cited answer from documents they are allowed to see.

**What it changes:** Employees get answers without digging through files or interrupting coworkers.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/knowledge-assistant)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A recreation of a project I delivered to a client. The code and data here were written for this demo. The client is not named, and none of their code or data is included.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["Question"] --> S1
  S1["Who is asking"] --> S2
  S2["Search allowed files"] --> S3
  S3["Check age"] --> S4
  S4["Answer with source"] --> S5
  S5["Log"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Flag a source older than" set to 18 months:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| Q-501 | Staff: how many vacation days do I get? | Done | Answered, source: Vacation policy | Allowed for this person, 4 months old |
| Q-502 | Staff: what are the partner salary bands? | Stopped | "I could not find a document you can open." | The file is outside this person's access |
| Q-503 | HR: what are the partner salary bands? | Done | Answered, source: Salary bands | Allowed for this person, 6 months old |
| Q-504 | Staff: what is the travel expense limit? | Needs a person | Answer held, source: Expense policy | Source is 26 months old; the owner confirms first |
| Q-505 | Staff: can we sponsor a local race? | Needs a person | "I could not find this." Sent to the office manager | No source, so no answer is made up |

Move the slider on the page and the results change.

## Rules it never breaks

- Access is checked before the search, not after
- Every answer names its source
- No source means no answer

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version used Azure OpenAI, Azure AI Search, Microsoft Entra ID, Microsoft Graph, Azure Functions, Key Vault. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
