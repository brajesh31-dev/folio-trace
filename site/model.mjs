const isId=x=>typeof x==='string'&&/^[a-z0-9-]+$/.test(x);
export function validate(s){if(!s||!isId(s.id)||!Array.isArray(s.nodes)||!s.nodes.length)throw Error('Invalid graph');const map=new Map();
 for(const n of s.nodes){if(!isId(n.id)||map.has(n.id)||!['source','note','label'].includes(n.kind)||typeof n.title!=='string'||!n.title||typeof n.text!=='string'||!n.text)throw Error('Invalid node');map.set(n.id,n)}
 for(const n of map.values()){if(n.kind==='source'){if(n.groups!==undefined)throw Error('Source cannot depend on other nodes');continue}if(!Array.isArray(n.groups)||!n.groups.length||!n.groups.every(g=>Array.isArray(g)&&g.length&&new Set(g).size===g.length&&g.every(id=>map.has(id)&&map.get(id).kind!=='label')))throw Error('Invalid evidence group')}
 const seen=new Set(),visiting=new Set();function visit(id){if(visiting.has(id))throw Error('Cycle');if(seen.has(id))return;visiting.add(id);for(const g of map.get(id).groups||[])for(const x of g)visit(x);visiting.delete(id);seen.add(id)}for(const id of map.keys())visit(id);return s;}
export function evaluate(s,disabled=[]){validate(s);const map=new Map(s.nodes.map(n=>[n.id,n])),off=new Set(disabled);for(const id of off)if(map.get(id)?.kind!=='source')throw Error('Only source cards may be set aside');const out={};
 function calc(id){if(Object.hasOwn(out,id))return out[id];const n=map.get(id);if(n.kind==='source')return out[id]={supported:!off.has(id),groups:[],paths:off.has(id)?[]:[[id]],missing:off.has(id)?[id]:[]};
 const groups=n.groups.map(g=>({ids:g,ok:g.every(x=>calc(x).supported)}));const paths=[],missing=new Set();for(const g of groups){if(g.ok){for(const x of g.ids)for(const path of calc(x).paths)paths.push([id,...path])}else for(const x of g.ids)if(!calc(x).supported)for(const m of calc(x).missing)missing.add(m)}
 return out[id]={supported:groups.some(g=>g.ok),groups,paths:[...new Map(paths.map(p=>[p.join('/'),p])).values()],missing:[...missing].sort()}}
 for(const id of map.keys())calc(id);return out;}
export function initial(s){validate(s);return {disabled:[],undo:null}}
export function toggle(s,state,id){if(!s.nodes.some(n=>n.id===id&&n.kind==='source'))throw Error('Unknown source');return {disabled:state.disabled.includes(id)?state.disabled.filter(x=>x!==id):[...state.disabled,id].sort(),undo:state.disabled}}
export function undo(state){return state.undo===null?state:{disabled:state.undo,undo:null}}
export function impact(s,state){const base=evaluate(s),now=evaluate(s,state.disabled);return s.nodes.filter(n=>n.kind==='label').map(n=>({id:n.id,was:base[n.id].supported,is:now[n.id].supported,paths:now[n.id].paths.length}))}
export function filter(s,results,kind,status,query){const q=query.trim().toLowerCase();return s.nodes.filter(n=>(kind==='all'||kind===n.kind)&&(status==='all'||(status==='supported')===results[n.id].supported)&&(!q||[n.id,n.title,n.text].join(' ').toLowerCase().includes(q)))}
