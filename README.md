# Policy library

**Infinity Rift**  ·  Secure internal knowledge assistant

[Interactive demo](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/knowledge-assistant) &nbsp; · &nbsp; [Walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/knowledge-assistant#v) &nbsp; · &nbsp; [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

![Access by role at the default setting](docs/preview.png)

Compare the same salary question from staff and HR.

## Try a decision

Set **Flag a source older than** to **3 months**, then **36 months**. Follow **Q-501** in the results.

| Setting | Decision | Reason |
|---|---|---|
| 3 months | Answer held, source: Vacation policy | Source is 4 months old; the owner confirms first |
| 36 months | Answered, source: Vacation policy | Allowed for this person, 4 months old |

## Publication history

Published as a public recreation during the week of December 14, 2026. The commit history starts with this portfolio release. Recreated from a delivered client workflow. To respect client NDAs, original repositories, identities, operational records and credentials stay private.

This edition runs JavaScript rules on synthetic records. Model scores and third-party responses are fixtures. No client account or live integration is required.

## Run locally

Open [index.html](index.html) in a browser. Use Node.js 20 or later for the tests. No dependencies or API keys are required.

```sh
npm test
node -e "console.table(require('./rules.js').run())"
```

## Engineering guide

- [Architecture, workflow and integration boundaries](docs/architecture.md)
- [Input samples, outputs and parameter contract](docs/contract.md)
- [Verification matrix and release checklist](docs/verification.md)
- [Confidentiality and security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Release history](CHANGELOG.md)

Built by [Ethan Paulson, MBA](https://www.linkedin.com/in/ethan-paulson-mba/) · [Infinity Rift](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)
