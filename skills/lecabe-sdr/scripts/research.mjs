// Local research helpers. They never contact a provider or enable sending.
import { host } from './sdr.mjs';

const text = s => typeof s === 'string' && Boolean(s.trim());
const day = 86400000;
const key = url => {
  if (!host(url)) throw Error('URL da pista inválida.');
  const u=new URL(url);
  if (u.protocol !== 'https:' || u.search || u.hash || u.port ||
      !host(url).includes('.') || /^[0-9.]+$/.test(host(url)) ||
      /\.(local|internal|localhost)$/.test(host(url))) throw Error('Use o link HTTPS público canônico da pista, sem parâmetros.');
  return host(url)+u.pathname.replace(/\/+$/,'');
};

export function rank(c,now=Date.now()) {
  const date = value => {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return Infinity;
    const t=Date.parse(value);
    if(!Number.isFinite(t)||new Date(t).toISOString().slice(0,10)!==value) return Infinity;
    return Math.floor(now/day)-Math.floor(t/day);
  };
  const age=date(c.checkedAt);
  const email=typeof c.email==='string' && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c.email);
  const phone=typeof c.phone==='string' && c.phone.replace(/\D/g,'').length>=10;
  const form=Boolean(host(c.contactPage));
  const channels=[email&&'email',phone&&'phone',form&&'form'].filter(Boolean);
  const timely=text(c.signal?.fact)&&host(c.signal?.source)&&date(c.signal.date)>=0&&date(c.signal.date)<=90;
  const reasons=[];
  if(c.localDecision==='yes' && host(c.decisionSource)) reasons.push('local_decision');
  if(timely) reasons.push('recent_signal');
  if(text(c.buyerRole)&&host(c.roleSource)) reasons.push('buyer_role');
  if(channels.length && host(c.contactSource)) reasons.push('published_contact');
  return {points:reasons.length,reasons,channels,recheck:age<0 || age>7};
}

// Only accept explicitly selected links from the recorded search. Raw result
// URLs can be unrelated directories, tracking URLs or private links.
export function enqueue(task,batch,state,known,now) {
  const submitted=batch.deferred??[];
  if(!Array.isArray(submitted)||submitted.length>10) throw Error('Informe até dez pistas por rodada.');
  const blocked=new Set(batch.companies.filter(c=>c.suppressed||c.activeConversation).map(c=>host(c.site)));
  const queue=(state.queue??[]).filter(x=>x.key!==task.key && !known.has('domain:'+host(x.site)) && !blocked.has(host(x.site)));
  const used=new Set([...queue.map(x=>x.key),...state.history.filter(h=>h.strategy==='verify'&&h.retryAt>now).map(h=>h.key)]);
  const processed=new Set(batch.companies.map(c=>host(c.site)));
  for(const item of submitted) {
    if(task.strategy==='verify'||!text(item?.name)||!batch.urls.includes(item.site))
      throw Error('A pista precisa de nome e URL da busca atual.');
    const id='verify:'+key(item.site);
    if(queue.some(x=>host(x.site)===host(item.site))) continue;
    if(used.has(id)||processed.has(host(item.site))||known.has('domain:'+host(item.site))) continue;
    used.add(id);
    queue.push({key:id,site:item.site,name:item.name.trim(),city:task.city,topic:task.topic,source:task.source,origin:task.id});
  }
  return queue;
}

export function pickReview(state,grid,now,exploreAvailable) {
  if(exploreAvailable && (state.dry===2||state.history.at(-1)?.strategy==='verify')) return;
  const seen=new Set(state.seen);
  return (state.queue??[]).find(item=>
    (!item.retryAt||item.retryAt<=now) && !seen.has('domain:'+host(item.site)) &&
    grid.some(t=>t.city===item.city&&t.topic===item.topic));
}

export function coverage(state) {
  const groups=new Map();
  for(const h of state.history) {
    const k=h.source;
    if(!groups.has(k)) groups.set(k,{source:k,searches:0,checks:0,errors:0,inspected:0,added:0,duplicates:0,missing:0});
    const g=groups.get(k);
    if(h.status==='error'){g.errors++;continue;}
    if(h.strategy==='verify') g.checks++;else g.searches++;
    g.inspected+=h.inspected;
    g.added+=h.added.length;
    g.duplicates+=h.duplicates.length+h.review.filter(([,why])=>why==='duplicate').length;
    g.missing+=h.missingContact.length;
  }
  return {deferred:state.queue?.length??0,bySource:[...groups.values()]};
}
