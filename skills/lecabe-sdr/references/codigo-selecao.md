# Código local opcional

Cópia gerada para leitura via MCP. A rotina de pesquisa funciona sem executar estes arquivos.

## scripts/sdr.mjs

```js
import { readFileSync, writeFileSync, realpathSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const norm = s => s.trim().normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const validText = x => typeof x === 'string' && x.trim().length > 0;
const positive = n => Number.isSafeInteger(n) && n > 0;
const parse = f => JSON.parse(readFileSync(f, 'utf8'));
const emit = result => console.log(JSON.stringify(result, null, 2));
export const ceiling = 500;

export function host(link) {
  try {
    const u = new URL(link);
    if (!['http:', 'https:'].includes(u.protocol) || u.username || u.password) return '';
    return u.hostname.replace(/^www\./,'');
  } catch { return ''; }
}

export function configure(input) {
  const { cities, priorityMax = 50, limit = 10, sectors = [] } = input;
  if (!Array.isArray(cities) || !cities.length ||
      !cities.every(c => validText(c) && /^[^/\n]+\/[a-z]{2}$/i.test(c.trim()) && c.split('/')[0].trim()))
    throw Error('Defina ao menos um município no formato Cidade/UF.');
  if (!positive(priorityMax) || priorityMax >= ceiling || !positive(limit))
    throw Error('Prioridade entre 1 e 499 e limite inteiro positivo.');
  if (!Array.isArray(sectors) || !sectors.every(validText)) throw Error('Verifique os setores.');
  return { cities: cities.map(s=>s.trim()), sectors, priorityMax, limit };
}

export function plan(input) {
  const {cities,sectors,priorityMax}=configure(input);
  const topics=sectors.length ? sectors : ['indústrias locais','logística e comércio','serviços e escritórios'];
  return cities.flatMap(city=>topics.map(topic=>({
    query: city + ' ' + topic + ' empresas locais colaboradores site oficial contato comercial',
    objective: 'Encontrar empresas em '+city+' com menos de 500 pessoas. Priorizar até '+priorityMax+
      '. Verificar porte da empresa, sede, domínio, atividade e contato público. Não exigir indício de retrabalho.',
    numResults: 10
  })));
}

function evaluate(c, config) {
  if (c.suppressed || c.activeConversation) return ['excluded','blocked_or_active'];
  if (!validText(c.name) || !validText(c.city)) return ['review','identity'];
  if (!config.cities.map(norm).includes(norm(c.city))) return ['excluded','region'];
  const s=c.size || {};
  if (s.scope!=='company' || !host(s.source) || s.conflict) return ['review','size_source'];
  if (positive(s.min) && s.min>=ceiling) return ['excluded','500_or_more'];
  if (!positive(s.min) || !positive(s.max) || s.min>s.max || s.max>=ceiling)
    return ['review','size_uncertain'];
  if (!host(c.site) || !/^\d{4}-\d\d-\d\d$/.test(c.checkedAt) ||
      !Number.isFinite(Date.parse(c.checkedAt)) || new Date(c.checkedAt).toISOString().slice(0,10)!==c.checkedAt)
    return ['review','evidence'];
  if (c.enterpriseGroup || c.localDecision==='no') return ['review','purchasing_authority'];
  if (!validText(c.observed) || !validText(c.question)) return ['review','missing_context'];
  return s.max<=config.priorityMax ? ['priority','small_team'] : ['secondary','below_500'];
}

export function qualify(input, companies) {
  const config=configure(input);
  if (!Array.isArray(companies)) throw Error('Forneça uma lista de empresas.');
  const out={mode:'research', priority:[], secondary:[], review:[], excluded:[], shortlist:[]};
  const blocked=new Set(), seen=new Set();
  const keys=c=>[host(c.site),validText(c.cnpjRoot) && /^[0-9A-Z]{8}$/.test(c.cnpjRoot) && 'id:'+c.cnpjRoot].filter(Boolean);
  for (const c of companies) if(c.suppressed || c.activeConversation) keys(c).forEach(k=>blocked.add(k));
  for (const c of companies) {
    const ids=keys(c);
    let [status,reason]=evaluate(c,config);
    if (ids.some(k=>blocked.has(k))) [status,reason]=['excluded','blocked_or_active'];
    else if(ids.some(k=>seen.has(k))) [status,reason]=['review','duplicate'];
    if(status==='priority' || status==='secondary') ids.forEach(k=>seen.add(k));
    out[status].push({...c,reason,budget:'unknown',send:false});
  }
  for (const group of [out.priority,out.secondary])
    group.sort((a,b)=>Number(b.localDecision==='yes')-Number(a.localDecision==='yes') || a.size.max-b.size.max);
  out.shortlist=[...out.priority,...out.secondary].slice(0,config.limit).map(c=>c.name);
  return out;
}

export function runCLI() {
  try {
    const [cmd, file, ...args]=process.argv.slice(2);
    if(cmd==='init') writeFileSync(file,JSON.stringify(configure({cities:args}),null,2)+'\n',{flag:'wx',mode:0o600});
    else if(cmd==='plan') emit(plan(parse(file)));
    else if(cmd==='qualify') emit(qualify(parse(file),parse(args[0])));
    else throw Error('Use init <arquivo> "Cidade/UF" ... | plan <campanha> | qualify <campanha> <empresas>');
  } catch (err) { console.error(err.message); process.exitCode=1; }
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) runCLI();
```
