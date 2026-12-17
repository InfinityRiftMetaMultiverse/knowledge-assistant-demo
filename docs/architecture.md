# Policy library architecture

[Overview](../README.md) · [Parameter contract](contract.md) · [Verification](verification.md)

## Workflow represented

Answers were buried in email, SharePoint and policy files. Employees ask in plain words and get a cited answer from documents they are allowed to see.

```mermaid
flowchart LR
  S0["Question"] --> S1
  S1["Who is asking"] --> S2
  S2["Search allowed files"] --> S3
  S3["Check age"] --> S4
  S4["Answer with source"] --> S5
  S5["Log"]
```

## Executable boundary

[The rules module](../rules.js) defines the example records, the adjustable policy and the decision function. The browser reads the selected limit, constructs fresh per-run state, processes records in order and renders **access by role** alongside the decision queue. Node uses the same decision function. Review buttons update only the browser session. Reset or reload to return to the starting state.

## Design constraints

- Access is checked before the search, not after
- Every answer names its source
- No source means no answer

## Integration boundary

The broader architecture involves Azure OpenAI, Azure AI Search, Microsoft Entra ID, Microsoft Graph, Azure Functions, Key Vault. Those names describe the system context. They are not runtime dependencies of this example. The diagram shows business steps, including simulated stages. The repository contains no production adapters, secrets, model weights or customer records.

Before connecting a similar policy to live systems, validate incoming records against an explicit schema, authorize each action on the server, deduplicate retries and retain an audit trail with the policy version. Test failures in a staging account. Stop writes and restore the last verified policy if decisions diverge from reviewed examples.
