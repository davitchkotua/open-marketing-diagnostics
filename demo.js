const assess = require('./engine')
const config = require('./questionnaire')
console.log(JSON.stringify(assess(config,[1,2,0,1,2,2],process.argv[2] || 'ka'),null,2))
