const fs=require('fs'), assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const nodes={snapshot:{textContent:html.split('id="snapshot" type="application/json">')[1].split('</script>')[0]}};
const storage={};
global.window={addEventListener(){}};
global.localStorage={getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v};
global.document={getElementById:id=>nodes[id]??={}};
eval(fs.readFileSync('engine.js','utf8')+'\n'+html.split('<script>')[1].split("let mode='day'")[0]+`
syncMeals();
assert.deepEqual(data.meals,JSON.parse(fs.readFileSync('meals.json')));
assert.equal(data.meals.length,24);
const cfg={date:'2026-12-16',conditional:true,region:'city'};
const ubc=()=>candidates(data,cfg).find(x=>x.id==='ubc');
assert.equal(ubc().fixed,540);
assert.equal(ubc().duration,30);
assert.equal(fit(ubc(),541,900),null);
cfg.conditional=false;assert.equal(ubc(),undefined);
cfg.conditional=true;
const saved=BASE.find(x=>x.id==='ubc');
const newMeal={...saved,id:'lead-test',name:'Sample',address:'1234 Test Street'};
storage['meal-custom-nh-v2']=JSON.stringify([{...saved,name:'Corrected'},newMeal,{...saved,id:'pgm'}]);
syncMeals();syncMeals();assert.equal(data.meals.length,25);assert.equal(ubc().name,'Corrected');
storage['meal-custom-nh-v2']='[]';syncMeals();assert.equal(data.meals.length,24);
put('mealImport',[newMeal]);syncMeals();assert.equal(data.meals.length,25);
console.log('Planner timing, access, local sync, exclusions, removal and backup passed');
`);


const {candidates}=require('./engine.js');
const ev=(date,region,modes=['CTA'])=>candidates({meals:require('./meals.json'),libs:[],places:[]},{date,region,modes}).filter(p=>p.id.startsWith('ev-'));
assert.equal(ev('2026-12-23','near').length,2);
assert.equal(ev('2026-12-20','ev').length,1);
assert.equal(ev('2026-12-23','city').length,0);
assert.equal(ev('2026-12-23','near',[]).length,0);
