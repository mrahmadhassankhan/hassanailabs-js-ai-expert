const reply={role:"model",text:'Hello there',tokens:[1,2,3]}
function show(r){return r.role+": "+r.text}
console.log( show(reply) )
