// Generic additive assessment. Definitions are supplied separately by the owner.
function evaluateInstrument(definition, answers, locale = 'ka') {
  const {items, axes, bands, reports} = definition
  if (!Object.hasOwn(reports,locale) || !Array.isArray(answers) || answers.length !== items.length)
    throw new TypeError('Invalid language or response count')
  const dimensions = Object.fromEntries(Object.keys(axes).map(k=>[k,0]))
  let total = 0
  for (const [i,item] of items.entries()) {
    const choice = item.choices.find(c=>c.id===answers[i])
    if (!choice || !Number.isFinite(choice.points) || !Object.hasOwn(dimensions,item.axis))
      throw new TypeError('Invalid choice or axis')
    dimensions[item.axis] += choice.points
    total += choice.points
  }
  const category = bands.find(b=>total<=b.max)?.key
  const feedback = reports[locale][category]
  if (!feedback) throw new TypeError('Incomplete report')
  return {total, dimensions, category, feedback}
}
if (typeof module !== 'undefined') module.exports = evaluateInstrument
