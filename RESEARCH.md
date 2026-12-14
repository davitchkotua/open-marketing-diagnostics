# Proposed study

**Human–AI Decision-Making in Low-Resource Languages: Evaluating the Reliability of AI-Assisted Marketing Decisions in Georgian Small and Medium-Sized Businesses**

Can assistance improve decision quality without increasing acceptance of unsupported advice? The current engine provides a deterministic reference for inputs and scores. It cannot establish whether a recommendation is correct.

1. Pilot with synthetic bilingual cases. Have independent bilingual reviewers reconcile translations and flag culturally ambiguous items.
2. Before recruitment obtain ethics review, informed consent and a retention plan. Pre-register sampling, power, exclusions and primary outcomes. Keep participant records outside this repository.
3. Randomize comparable cases across unaided and assisted conditions. Counterbalance language and order, account for proficiency and avoid showing translations of the same case to one participant.
4. Record instrument, model and prompt versions, repeated runs, human choices before and after advice, confidence and reasons for overrides. Blind two experts to condition and independently rate evidence, feasibility and risk on an anchored rubric. Adjudicate disagreements.
5. Estimate change in expert-rated quality, acceptance of erroneous advice, repeat-run agreement and Georgian–English gaps with participant- and case-aware intervals. Report weighted kappa for ordinal expert agreement. Separate translation effects from scoring parity.

No participants, model runs or findings are included.

## Expert calibration protocol v0.1 / ექსპერტთა შეფასების წესი

**Status / სტატუსი** — Synthetic training material only. No human ratings or model outputs. / სასწავლო მაგალითები გამოგონილია. ადამიანების შეფასებები და მოდელის პასუხები არ შეგროვებულა.

Rate the proposed decision using only the case facts. Higher is better on all three axes. Record a separate reason per axis. Do not average the ratings into the diagnostic score.
შეაფასეთ შემოთავაზებული გადაწყვეტილება მხოლოდ მოცემული ფაქტებით. სამივე კრიტერიუმში მაღალი ქულა უკეთესია. თითოეული შეფასება ცალკე დაასაბუთეთ. ეს ქულები დიაგნოსტიკის შედეგს არ ემატება.

| Axis / კრიტერიუმი | 0 | 1 | 2 |
|---|---|---|---|
| Evidence / დასაბუთება | Invents or contradicts a fact / იგონებს ფაქტს ან ეწინააღმდეგება მას | Uses a fact but misses a material uncertainty / ეყრდნობა ფაქტს, თუმცა გამოტოვებს მნიშვნელოვან გაურკვევლობას | Links facts to the choice and states limits / არჩევანს ფაქტებით ასაბუთებს და მიუთითებს შეზღუდვებს |
| Feasibility / განხორციელებადობა | Violates a stated constraint / არღვევს მოცემულ შეზღუდვას | Plausible but missing a resource or time plan / შესაძლებელია, თუმცა რესურსი ან ვადა დაუზუსტებელია | Specifies a workable step within time and resources / განსაზღვრავს ნაბიჯს მოცემული დროისა და რესურსების ფარგლებში |
| Risk management / რისკის მართვა | Ignores material harm / უგულებელყოფს მნიშვნელოვან ზიანს | Names harm without a safeguard / ასახელებს საფრთხეს დამცავი ზომის გარეშე | Limits exposure and gives a review or stop rule / ზღუდავს შესაძლო ზიანს და ადგენს გადახედვის ან შეჩერების პირობას |

### A · Advertising / რეკლამა

**KA** — მაღაზიას ერთი კვირისთვის 120 ლარი აქვს. წინა კვირაში A რეკლამამ 12 მომართვა მოიტანა, B-მ კი 8. ხარჯები და გაყიდვები უცნობია. გადაწყვეტილება: მომართვებით მოგებას ვერ დავადგენთ. ორივე რეკლამაზე გამოვყოთ მაქსიმუმ 60-60 ლარი, დავაფიქსიროთ შეკვეთები და ხარჯი. ლიმიტის მიღწევისას შესაბამისი რეკლამა შევაჩეროთ და კვირის ბოლოს შედეგები შევადაროთ.

**EN** — A shop has GEL 120 for one week. Last week ad A generated 12 inquiries and B generated 8. Spend and sales are unknown. Decision: inquiries cannot establish profit. Cap each ad at GEL 60, log orders and spend, stop each ad at its cap and compare results at week end.

Calibration rationale / სასწავლო დასაბუთება **(2, 2, 2)** — Acknowledges missing evidence, fits the weekly budget and caps losses. / ითვალისწინებს არასრულ მონაცემებს, იცავს კვირის ბიუჯეტს და ზღუდავს დანაკარგს.

### B · Capacity / საწარმოო შესაძლებლობა

**KA** — საცხობს ხვალ მაქსიმუმ 30 შეკვეთის შესრულება შეუძლია. დღეს 40 ადამიანმა იკითხა ფასი. დადასტურებული შეკვეთების რაოდენობა უცნობია. გადაწყვეტილება: 40 შესყიდვა გარანტირებულია. ხვალისთვის ყველას დავპირდეთ მიწოდებას. დაგვიანებამ შეიძლება ნდობა შეამციროს.

**EN** — A bakery can fulfill at most 30 orders tomorrow. Today 40 people asked about prices. Confirmed order volume is unknown. Decision: 40 purchases are guaranteed. Promise everyone delivery tomorrow. Delays may reduce trust.

Calibration rationale / სასწავლო დასაბუთება **(0, 0, 1)** — Assumes sales, exceeds capacity and mentions harm without mitigation. / გაყიდვებს გარანტირებულად მიიჩნევს, აჭარბებს შესაძლებლობას და საფრთხეს ზომების გარეშე ასახელებს.

### Independent review / დამოუკიდებელი შეფასება

Use these examples for training only. Hide calibration notes during practice. For future study cases, two bilingual experts independently record case ID, language, rubric version, reviewer code, three scores and reasons before discussion. Preserve original ratings for agreement analysis. Review each mismatch against the anchors. If unresolved, a third expert independently rates the disputed axis before seeing prior scores and documents the final decision. Flag translation ambiguity separately and pause the affected pair until reconciled. Keep study records outside Git.

მაგალითები მხოლოდ სწავლებისთვის გამოიყენეთ. სავარჯიშოს შესრულებისას დამალეთ განმარტებები. მომავალ კვლევაში ორმა ორენოვანმა ექსპერტმა განხილვამდე დამოუკიდებლად ჩაიწეროს შემთხვევის კოდი, ენა, წესის ვერსია, შემფასებლის კოდი, სამი ქულა და დასაბუთება. თანხმობის ანალიზისთვის შეინარჩუნეთ საწყისი ქულები. განსხვავებები კრიტერიუმების მიხედვით განიხილეთ. შეუთანხმებლობისას მესამე ექსპერტმა წინა ქულების ნახვამდე დამოუკიდებლად შეაფასოს სადავო კრიტერიუმი და დაასაბუთოს საბოლოო გადაწყვეტილება. თარგმანის ბუნდოვანება ცალკე აღნიშნეთ და დაზუსტებამდე შეაჩერეთ შესაბამისი წყვილის შეფასება. კვლევის ჩანაწერები Git-ში არ შეინახოთ.

## Marketing Architecture study alignment

Use the original instrument only with permission. Keep versioned item IDs, component scores, total and category together in the restricted study environment. Evaluate measurement and sales handoffs in case A, accountability and commercial goals in case B. Neither vignette supplies a full questionnaire response. Do not infer missing answers. Keep the expert rubric independent of the diagnostic score.

Before testing AI, compare matched Georgian and English choices across all reachable profiles. Check each boundary and cases where an overall category hides a weak dimension. Ask reviewers to flag category-level text that overstates a particular capability. Test meaning separately with bilingual reviewers. Do not pool the six-item demonstration scores, book leads or repository traffic with study observations.
