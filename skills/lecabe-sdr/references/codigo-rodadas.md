# Código local opcional

Cópia gerada para leitura via MCP. A rotina de pesquisa funciona sem executar estes arquivos.

## scripts/rounds.mjs

```js
import { readFileSync, writeFileSync, renameSync, unlinkSync, existsSync, realpathSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { randomUUID } from 'node:crypto';
import { configure, qualify, host } from './sdr.mjs';

import { enqueue, pickReview, coverage, rank, recovery } from './research.mjs';

const topics = ['usinagem e ferramentaria','administração de condomínios','segurança do trabalho',
  'laboratório de calibração','distribuidora de alimentos','instalação e manutenção de ar condicionado',
  'embalagens e etiquetas','locação de máquinas','escritório contábil','fretes e coletas',
  'manutenção de empilhadeiras','gráfica e comunicação visual','distribuição de peças',
  'uniformes profissionais','projetos de engenharia','móveis sob medida'];
const routes = [
  ['perfil','site:br.linkedin.com/company "11-50 funcionários"'],
  ['site','"contato" "serviços" orçamento -site:linkedin.com'],
  ['associação','associação comercial associados guia empresarial núcleo setorial'],
  ['diretório','guia de fornecedores catálogo empresas bairro endereço'],
  ['evento','feira expositores rodadas de negócios participantes'],
  ['contratação','vagas assistente administrativo descrição de atividades empresa'],
  ['parceiros','revendas autorizadas parceiros distribuidores assistência técnica'],
  ['novidades','inauguração contrato expansão notícias negócios locais']
];
const read = file => JSON.parse(readFileSync(file,'utf8'));
const oneDay = 86400000;
const clean = s => s.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/\s+/g,' ');
export const fresh = () => ({version:1, history:[], seen:[], pending:null, dry:0, errors:0});
function identities(c) {
  const keys=[];
  if(host(c.site)) keys.push('domain:'+host(c.site));
  if(typeof c.cnpjRoot==='string' && /^[0-9A-Z]{8}$/.test(c.cnpjRoot)) keys.push('root:'+c.cnpjRoot);
  if(typeof c.name==='string' && c.name.trim() && typeof c.city==='string' && c.city.trim()) keys.push('name:'+clean(c.name)+'@'+clean(c.city));
  return keys;
}
// Keep account opt-outs separate from sales history and temporary conversations.
function exclusions(state,records) {
  const blocked=new Set(state.suppressedKeys??[]);
  for(const c of records) if(c.suppressed) identities(c).forEach(id=>blocked.add(id));
  const matches=c=>identities(c).some(id=>blocked.has(id));
  // Remember alternate domains on a confirmed domain or CNPJ match only.
  const confirmed=records.filter(c=>identities(c).some(id=>!id.startsWith('name:') && blocked.has(id)));
  for(const c of confirmed) identities(c).forEach(id=>blocked.add(id));
  return {keys:[...blocked],matches};
}
export function seed(state, records) {
  if(!Array.isArray(records)) throw Error('Histórico deve ser uma lista.');
  const known=new Set([...state.seen,...records.flatMap(identities)]);
  const blocked=exclusions(state,records);
  state.suppressedKeys=blocked.keys;
  state.seen=[...known];
  state.queue=(state.queue??[]).filter(item=>!blocked.matches(item) && !known.has('domain:'+host(item.site)));
  if(state.pending?.strategy==='verify' && (blocked.matches(state.pending)||known.has('domain:'+host(state.pending.site)))) state.pending=null;
}
export function matrix(input) {
  const cfg=configure(input);
  const list=cfg.sectors.length?cfg.sectors:topics;
  const unique=new Map();
  for(let pass=0; pass<routes.length; pass++) {
    for(let k=0; k<list.length; k++) {
      for(const city of cfg.cities) {
        const topic=list[k], [source,terms]=routes[(k+pass)%routes.length];
        const query=[terms,city,topic].join(' ');
        const key=clean(query);
        if(!unique.has(key)) unique.set(key,{key,source,city,topic,query});
      }
    }
  }
  return [...unique.values()];
}

export function next(input,state,now=Date.now()) {
  const grid=matrix(input);
  const scope=JSON.stringify(configure(input));
  if(state.pending) {
    if(state.pending.scope!==scope) throw Error('Finalize a rodada na configuração anterior.');
    return state.pending;
  }
  const last=state.history.at(-1);
  if(state.errors>=3 && now<last.at+3600000)
    return {wait:'provider',until:new Date(last.at+3600000).toISOString()};
  const prior=new Map(state.history.map(h=>[h.key,h]));
  const due=t=>prior.get(t.key)?.retryAt ?? 0;
  const ready=grid.filter(t=>due(t)<=now);
  const candidate=pickReview(state,grid,now,ready.length>0);
  if(candidate) {
    state.pending={...candidate,id:randomUUID(),scope,number:state.history.length+1,
      strategy:'verify',remaining:ready.length,query:candidate.name,
      fetch:{urls:[candidate.site]}};
    return state.pending;
  }
  if(!ready.length) return {wait:'coverage',until:new Date(Math.min(...grid.map(due),...(state.queue??[]).filter(x=>x.retryAt>now && grid.some(t=>t.city===x.city&&t.topic===x.topic)).map(x=>x.retryAt))).toISOString()};
  const recent=state.history.filter(h=>h.strategy!=='verify'&&h.status==='done').slice(-2);
  const cost=t=>(prior.has(t.key)?100:0)+
    (state.dry>=2 ? recent.reduce((n,h)=>n+Number(h.source===t.source)*4+Number(h.topic===t.topic)*2,0):0);
  ready.sort((a,b)=>cost(a)-cost(b)||due(a)-due(b));
  const t=ready[0];
  const fallback=recovery(state);
  // Keep the original key for cooldowns even when the wording changes.
  const query=fallback?.terms ? [t.query,fallback.terms].join(' ') : t.query;
  state.pending={...t,query,recovery:fallback,id:randomUUID(),scope,number:state.history.length+1,
    strategy:state.dry>=2?'pivot':'explore',remaining:ready.length-1,
    exa:{query,objective:'Verificar empresas locais com operação em '+t.city+
      ', priorizar até '+configure(input).priorityMax+' pessoas. Abrir site institucional e verificar porte da empresa inteira abaixo de 500. Distinguir fato de hipótese.'+(fallback?' '+fallback.guidance:''),numResults:10}};
  return state.pending;
}

export function record(input,state,batch,now=Date.now()) {
  const task=state.pending;
  if(!task || batch.id!==task.id || task.scope!==JSON.stringify(configure(input)))
    throw Error('Rodada incorreta, concluída ou campanha alterada.');
  const {key,id,topic,city,source,query}=task;
  const checking=task.strategy==='verify';
  const row={key,id,topic,city,source,query,at:now,strategy:task.strategy,recovery:task.recovery?.reason??null};
  if(batch.error) {
    if(checking) {
      const item=state.queue.find(x=>x.key===key);
      if(item) item.retryAt=now+3600000;
    }
    state.errors++;
    Object.assign(row,{status:'error',retryAt:now+3600000});
    state.history.push(row);state.pending=null;
    return row;
  }
  if(!Array.isArray(batch.companies) || !Array.isArray(batch.urls) ||
     !batch.urls.every(u=>host(u)) || (batch.companies.length && !batch.urls.length) ||
     (!batch.urls.length && batch.empty!==true)) throw Error('Registre URLs consultadas e empresas ou confirme uma busca vazia.');
  if(checking) {
    const reasons=['not_local','unverified','closed','duplicate','not_company','out_of_scope'];
    if(!batch.urls.includes(task.site) || batch.companies.length>1 ||
      (batch.companies.length ? host(batch.companies[0].site)!==host(task.site) : !reasons.includes(batch.disposition)))
      throw Error('Confira o domínio reservado ou informe o motivo para descartar a pista.');
    row.disposition=batch.companies.length?'checked':batch.disposition;
  }
  const blocked=exclusions(state,batch.companies);
  const companies=batch.companies.map(c=>blocked.matches(c)?{...c,suppressed:true}:c);
  const result=qualify({...input,cities:[city]},companies);
  const known=new Set(state.seen);
  const added=[],duplicates=[],unreachable=[];
  const ranked=group=>group.map(c=>({...c,research:rank(c,now)}))
    .sort((a,b)=>b.research.points-a.research.points);
  for(const c of [...ranked(result.priority),...ranked(result.secondary)]) {
    const ids=identities(c);
    if(ids.some(x=>known.has(x))) {duplicates.push(c.name);continue;}
    if(!c.research.channels.length){
      unreachable.push(c.name);continue;
    }
    ids.forEach(x=>known.add(x));
    added.push(c);
  }
  const queue=enqueue(task,{...batch,companies},state,known,now).filter(c=>!blocked.matches(c));
  state.suppressedKeys=blocked.keys;
  row.deferred=queue.filter(t=>t.origin===task.id).length;
  state.queue=queue;
  state.seen=[...known];
  state.errors=0;
  if(!checking) state.dry=added.length?0:state.dry+1;
  Object.assign(row,{status:'done',urls:[...new Set(batch.urls)],inspected:batch.companies.length,
    added:added.map(c=>c.name),duplicates,missingContact:unreachable,
    review:result.review.map(c=>[c.name,c.reason]),excluded:result.excluded.map(c=>[c.name,c.reason]),
    retryAt:now+(added.length?7:14)*oneDay});
  state.history.push(row);state.pending=null;
  return {row,added,dry:state.dry};
}

function main() {
  const [action,campaign,file,source]=process.argv.slice(2);
  if(!file || !['next','record','seed','status'].includes(action))
    throw Error('Use next|record|seed|status campanha.json estado.json [lote.json]');
  const cfg=read(campaign);
  configure(cfg);
  const lock=file+'.lock';
  writeFileSync(lock,String(process.pid),{flag:'wx',mode:0o600});
  try {
    const state=existsSync(file)?read(file):fresh();
    if(state.version!==1) throw Error('Versão de estado desconhecida.');
    let output;
    if(action==='seed'){seed(state,read(source));output={identities:state.seen.length};}
    if(action==='next') output=next(cfg,state);
    if(action==='record') output=record(cfg,state,read(source));
    if(action==='status') output={...coverage(state),recovery:recovery(state),finished:state.history.length,dry:state.dry,errors:state.errors,
      pending:state.pending,totalQueries:matrix(cfg).length,recent:state.history.slice(-3)};
    if(action!=='status'){
      const tmp=file+'.'+randomUUID()+'.tmp';
      writeFileSync(tmp,JSON.stringify(state,null,2)+'\n',{flag:'wx',mode:0o600});
      renameSync(tmp,file);
    }
    console.log(JSON.stringify(output,null,2));
  } finally {unlinkSync(lock);}
}
if(process.argv[1] && import.meta.url===pathToFileURL(realpathSync(process.argv[1])).href){
  try {main();} catch(e){console.error(e.message);process.exitCode=1;}
}
```
