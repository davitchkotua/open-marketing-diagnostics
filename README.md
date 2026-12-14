# Open Marketing Diagnostics

A local, bilingual marketing self-assessment for small businesses and classrooms. A Georgian-speaking owner and an English-speaking adviser can review the same six answers, see which practices need attention and discuss a concrete next step.

**Prototype · Georgian and English · No account, analytics, network service or AI required**

## Installation and first assessment

Download or copy this folder intact. Open [index.html](index.html) in a current Chrome browser. Choose a language, answer every question about the last 90 days and select View assessment. Changing language keeps answers. Submit again to refresh the report. Reload to clear the session (browser form restoration may vary).

For a reproducible synthetic case, use Node.js 22+ in this directory. No package installation is required.

```sh
node demo.js ka
node demo.js en
node --test
```

The example uses 1, 2, 0, 1, 2, 2. Customer insight earns 3/4, offer testing 1/4 and repeat business 4/4. The overall score is 67/100. Try changing only the third answer to 2. Offer testing then ties with customer insight at 3/4.

```js
const assess = require('./engine')
const questionnaire = require('./questionnaire')
const report = assess(questionnaire, [1,2,2,1,2,2], 'en')
console.log(report.score, report.priorities) // 83, ['listening', 'testing']
```

These prompts support reflection. Scores have no established predictive validity or population benchmarks. Repeat purchases may be irrelevant to one-off services. Adapt the instrument before use.

## Project scope

This independent implementation grew from a book-linked diagnostic workflow. It uses original prompts and feedback. It does not collect leads or connect to commercial systems. The goal is to make transparent diagnostics accessible in Georgian and provide a reproducible starting point for decision-support research in low-resource languages.

See [architecture and configuration](ARCHITECTURE.md), [research protocol](RESEARCH.md), [roadmap](ROADMAP.md), [contributing](CONTRIBUTING.md) and [security](SECURITY.md).

Founder: Davit Chkotua · Proposed license: [MIT](LICENSE), pending rights confirmation before public release.
