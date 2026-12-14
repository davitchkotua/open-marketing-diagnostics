# Architecture and customization

Both ui.js and demo.js call the synchronous, side-effect-free assess(config, answers, language) in engine.js. The browser uses classic scripts so the files work offline. Node loads the same modules via CommonJS. Only the UI accesses the DOM.

Edit questionnaire.js as trusted source code. Bump version whenever wording, order, scale or thresholds change. Each translation pair is [English, Georgian]. Use a unique lowercase slug per area. Example replacement for one area:

```js
['follow-up', ['Follow-up','უკუკავშირი'],
 ['Review five recent replies.','გადაამოწმეთ ბოლო ხუთი პასუხი.'],
 ['Do you review replies weekly?','ყოველკვირეულად ამოწმებთ პასუხებს?']]
```

Supply one zero-based integer per question in area order. All practices must be positively keyed. Scale order runs from least to most frequent. No missing answers or reverse coding. Update fixtures and expectations after editing. For another language extend the pair validator, language mapping, controls, UI copy and parity tests.

Each area's percentage equals 100 × sum / (item count × highest index). Average areas equally, round once to the nearest integer, then select the highest inclusive band threshold reached (0, 40, 80 by default). Flag every weakest area except at full marks. Actions are fixed suggestions for each area. Stable IDs support comparisons across languages within one version.

## Future extension boundary

Keep model providers outside assess. A future adapter could accept {report, consentedContext, locale} and return {suggestions, evidence, uncertainty, modelVersion, promptVersion}. Validate output separately, preserve the base report on failure and require a human decision. Store expert judgments against pseudonymous case IDs separately from prompts. No adapter, storage or model evaluation is implemented.

## Additive adapter

The public browser example continues to use engine.js and the synthetic questionnaire. For a separate additive scale, call adapter.js with your own trusted definition. See [the synthetic test](adapter.test.js) for a minimal example. Provide axes keyed by ID, ordered items with an axis and unique choice IDs, finite points, ascending inclusive upper bounds and localized reports keyed by category. Pass one choice ID per item in item order. The result contains a raw total, dimension totals, category and localized feedback. No normalization occurs.

Keep private definitions outside this repository, its history, test fixtures, CI logs and release archives. Anything loaded by a public browser is readable by visitors.
