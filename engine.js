function assess(config, answers, language = 'ka') {
  const {version, scale, bands, areas} = config
  const lang = ['en','ka'].indexOf(language)
  const valid = condition => {
    if (!condition) throw new TypeError('Invalid questionnaire, language or answers')
  }
  function label(pair) {
    valid(Array.isArray(pair) && pair.length === 2 &&
      [0,1].every(i => typeof pair[i] === 'string' && pair[i].trim()))
    return pair[lang]
  }
  valid(lang >= 0 && typeof version === 'string' && version.trim())
  for (const list of [scale,bands,areas,answers]) valid(Array.isArray(list) && list.length)
  valid(scale.length >= 2 && bands[0][0] === 0)
  for (const option of scale) label(option)
  let last = -1
  for (const [min,...names] of bands) {
    valid(Number.isInteger(min) && min > last && min <= 100)
    label(names)
    last = min
  }
  const ids = new Set()
  let index = 0
  const results = areas.map(([id,name,action,...items]) => {
    valid(typeof id === 'string' && /^[a-z][a-z0-9-]*$/.test(id) && !ids.has(id) && items.length)
    ids.add(id)
    let points = 0
    for (const item of items) {
      label(item)
      const answer = answers[index++]
      valid(Number.isInteger(answer) && answer >= 0 && answer < scale.length)
      points += answer
    }
    const maximum = items.length * (scale.length - 1)
    return {id, name:label(name), points, maximum, percent:100*points/maximum, action:label(action)}
  })
  valid(index === answers.length)
  const score = Math.round(results.reduce((sum,r) => sum+r.percent,0)/results.length)
  const minimum = Math.min(...results.map(r => r.percent))
  return {version, language, score, band:bands.findLast(b => b[0] <= score)[lang+1],
    areas:results, priorities:results.filter(r => r.percent === minimum && minimum < 100).map(r => r.id)}
}
if (typeof module !== 'undefined') module.exports = assess
