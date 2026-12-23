// Cold Chain Clock — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==3 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  if(c<0)throw Error("Negative time");
  let d=Math.max(0,a-b);
  s.t=(s.t||0)+(d?c:0);
  s.x=(s.x||0)+d*c;
  return [d,s.t,s.x]
}
if(typeof module!=='undefined')module.exports=score
