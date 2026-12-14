# Open Marketing Diagnostics

[Live demo](https://davitchkotua.github.io/open-marketing-diagnostics/) · [Product history](PRODUCT-HISTORY.md) · [Adoption](ADOPTION.md) · [Research](RESEARCH.md)

**ქართული** · ეს არის ღია ძრავის სასწავლო მაგალითი. წიგნის ორიგინალური ქვიზი ცალკე ინსტრუმენტია. · გახსენით `index.html`, გაიხსენეთ ბოლო 90 დღე და უპასუხეთ ექვს კითხვას. ნახავთ, რომელი მიმართულებით ღირს მუშაობის დაწყება და რა შეგიძლიათ სცადოთ. ანგარიშის შექმნა საჭირო არ არის.

A Georgian-first, offline tool for small businesses, teachers and researchers. Georgian is the default language throughout the questionnaire and report. Switch to English to discuss the same answers with an adviser. Scores come from shared rules, so switching languages needs no translation service, API credits or model.

## Provenance and version boundaries

[Davit Chkotua](https://marketingarchitect.net/#about) is a Marketing Architect, author and Associate Professor at BTU. He developed the original business diagnostic using his Marketing Architecture methodology at [Marketing Architect Studio](https://marketingarchitect.net/). A QR code in his [marketing book](https://marketingarchitect.net/#service-book) takes readers through the [book entry point](https://marketingarchitect.net/book/quiz) to the [original Georgian assessment](https://marketingarchitect.net/quiz). Businesses use it for an initial review of their marketing systems.

Open Marketing Diagnostics is the independent public software project derived from that workflow. Its purpose is to let developers and researchers build transparent assessments in Georgian and other low-resource languages using their own instruments. **The public demo uses six synthetic questions.** Its scores cannot be compared with book results. Version 0.2.0 includes a [generic scoring adapter](ARCHITECTURE.md#additive-adapter) for independently supplied definitions. The book questionnaire, translations, scoring configuration and narrative feedback are excluded from the MIT distribution. No proprietary content is needed for the public example or tests.

The longer-term goal is AI-assisted deeper diagnostics and marketing decision support. The [research protocol](RESEARCH.md) distinguishes deterministic scoring from expert judgments. No model evaluation has been conducted. Original product usage is separate from repository adoption.

## What works today in the public v0.2.0 example

Six questions cover customer insight, offer testing and repeat business. The report shows raw points, a score out of 100, the weakest areas and a fixed action for each area. Answers stay in the browser. No email, sign-in or analytics.

**Planned research** includes optional AI suggestions, expert review and multilingual reliability studies. No AI runs in this version. The instrument has not been validated for business outcomes.

## How scoring works

Choose Never (0), Sometimes (1) or Consistently (2). Each area earns a percentage of its possible points. Average the three percentages with equal weight and round once. Scores of 0–39 suggest starting a routine, 40–79 improving consistency and 80–100 reviewing and refining. Stars mark all areas tied for the lowest percentage, except at a perfect score. These cutoffs are design choices.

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

## Research and contributions

In low-resource language settings, a small, inspectable bilingual instrument lets a class compare wording and decisions without buying access to a model. The tests check every default response pattern in both languages. Numerical parity alone cannot establish translation quality. The [proposed study](RESEARCH.md) describes how to test those questions separately.

- **Georgian speakers** can flag ambiguous wording with a proposed alternative and its intended meaning.
- **Educators and business owners** can contribute synthetic examples where a suggested action is impractical.
- **Developers** can adapt the [instrument](ARCHITECTURE.md), extend language support or improve keyboard access. Start with [open issues](https://github.com/davitchkotua/open-marketing-diagnostics/issues) and the [contribution guide](CONTRIBUTING.md).

## Static demo

[Open the live demo](https://davitchkotua.github.io/open-marketing-diagnostics/). The [Pages guide](PAGES.md) explains hosting and privacy. Local use works without deployment.

[Roadmap](ROADMAP.md) · [Security](SECURITY.md) · [Release notes](RELEASE.md)

Founder: Davit Chkotua · Licensed under the [MIT License](LICENSE).
