const test = require('node:test')
const assert = require('node:assert/strict')
const run = require('./adapter')
const fixture = {axes:{a:1},items:[{axis:'a',choices:[{id:'x',points:3},{id:'y',points:1}]}],
  bands:[{max:1,key:'low'},{max:3,key:'high'}],reports:{ka:{low:'ა',high:'ბ'},en:{low:'a',high:'b'}}}
test('stable identifiers survive display reordering and language changes',()=>{
  assert.equal(run(fixture,['y']).category,'low')
  fixture.items[0].choices.reverse()
  assert.equal(run(fixture,['x'],'en').feedback,'b')
  assert.equal(run(fixture,['x']).dimensions.a,3)
})
test('invalid choices, incomplete answers and unknown locales fail closed',()=>{
  for (const a of [[],['x','y'],['z'],[null]]) assert.throws(()=>run(fixture,a))
  assert.throws(()=>run(fixture,['x'],'fr'))
})
