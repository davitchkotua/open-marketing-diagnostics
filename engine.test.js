const test = require('node:test')
const assert = require('node:assert/strict')
const assess = require('./engine')
const q = require('./questionnaire')
test('all 729 profiles in both languages', () => {
  for (let n=0;n<729;n++) {
    const answers = n.toString(3).padStart(6,'0').split('').map(Number)
    const score = Math.round(100*answers.reduce((a,b)=>a+b)/12)
    const ka = assess(q,answers)
    const en = assess(q,answers,'en')
    for (const report of [ka,en]) {
      assert.equal(report.score,score)
      assert.equal(report.band,q.bands[score>=80?2:score>=40?1:0][report===ka?2:1])
    }
    assert.deepEqual(ka.priorities,en.priorities)
    assert.notEqual(ka.areas[0].action,en.areas[0].action)
  }
})
test('ties and ceiling',()=>{
  assert.equal(assess(q,Array(6).fill(0)).priorities.length,3)
  assert.deepEqual(assess(q,Array(6).fill(2)).priorities,[])
  assert.deepEqual(assess(q,[1,2,0,1,2,2]).priorities,['testing'])
})
test('reject invalid input',()=>{
  for (const value of [-1,3,null,NaN,0.5,'1',true]) assert.throws(()=>assess(q,[1,1,1,1,1,value]))
  for (const size of [5,7]) assert.throws(()=>assess(q,Array(size).fill(1)))
  assert.throws(()=>assess(q,Array(6).fill(1),'fr'))
})
test('configuration integrity',()=>{
  for (const patch of [{areas:[q.areas[0],q.areas[0]]},{scale:[['a',''],['b','c']]},{bands:q.bands.slice(1)}])
    assert.throws(()=>assess({...q,...patch},Array(6).fill(1)))
})
test('unequal lengths retain equal area weights',()=>{
  const areas = [q.areas[0],q.areas[1].slice(0,4)]
  assert.equal(assess({...q,areas},[2,2,0]).score,50)
})
