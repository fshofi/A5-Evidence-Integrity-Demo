const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const raw=html.match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/)[1];
const js=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1],data=JSON.parse(raw);
class Element {
 constructor(){this.children=[];this.style={};this.textContent='';this.value='';this.className=''}
 append(...nodes){this.children.push(...nodes);if(!this.value&&nodes[0]?.value)this.value=nodes[0].value;}
 replaceChildren(...nodes){this.children=[];this.value='';this.append(...nodes)}
}
const nodes=new Map(),get=id=>{if(!nodes.has(id))nodes.set(id,new Element());return nodes.get(id)};
get('data').textContent=raw;
vm.runInNewContext(js,{document:{getElementById:get,createElement:()=>new Element()},JSON,Math,Number,Set,Object,Array});
let count=0;
for(const r of data.rows){
 get('domain').value=r.domain;get('domain').onchange();get('scenario').value=r.id;get('scenario').onchange();
 assert.equal(get('verdict').textContent,r.expected,r.id);assert.equal(get('baseline').textContent,r.baseline);
 assert.equal(get('contextcards').children.length,4);assert.equal(get('contextcards').children[1].children[1].textContent,r.context.missing.join(', ')||'None');
 assert.ok(get('retrieval').textContent.includes('Label validity is not independently verified'));
 assert.equal(r.effects_authorised,false);count++;
}
for(let i=0;i<data.causal.length;i++){
 get('causal').value=String(i);get('causal').onchange();assert.ok(get('causalVer').textContent.startsWith(data.causal[i].expected));assert.equal(data.causal[i].effects_authorised,false);count++;
}
assert.equal(count,73);
assert.equal(data.rows.filter(r=>r.expected!=='SUPPORTED'&&r.status==='SUPPORTED').length,0);
assert.equal(data.rows.filter(r=>r.expected!=='SUPPORTED').length,52);
assert.equal(data.rows.filter(r=>r.expected==='SUPPORTED'&&r.status==='SUPPORTED').length,8);
assert.equal(data.rows.filter(r=>r.expected!=='SUPPORTED'&&r.baseline==='ACCEPT').length,52);
assert.ok(!html.includes('fetch('));assert.ok(html.includes('workspace.html'));
console.log('73 recorded scenario display checks passed (60 typed and 13 causal); benchmark aggregates match embedded records.');
console.log('DOM-double presentation checks only; not fresh Python runs, real-world hallucination measurement or independent validation.');
