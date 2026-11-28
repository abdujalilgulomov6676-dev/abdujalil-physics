export const SIM_TOPICS={
  motion:['Harakat va mexanika','Motion & mechanics'],
  energy:['Ish, energiya va quvvat','Work, energy & power'],
  waves:['Tovush va to‘lqinlar','Sound & waves'],
  thermal:['Issiqlik va termodinamika','Heat & thermodynamics'],
  optics:['Yorug‘lik va optika','Light & optics'],
  electricity:['Elektr va zanjirlar','Electricity & circuits']
};
export function simTopics(sim){
  if(sim.slug==='energy-skate-park')return ['energy'];
  if(['hookes-law','masses-and-springs'].includes(sim.slug))return ['motion','energy'];
  return [sim.category==='mechanics'?'motion':sim.category];
}
export function filterSimulations(sims,{query='',topics=Object.keys(SIM_TOPICS),html5=true,sort='recommended',language='en'}={}){
  const q=query.trim().toLocaleLowerCase();
  const matches=sims.filter(sim=>html5&&simTopics(sim).some(topic=>topics.includes(topic))&&(!q||[sim.title,sim.uz,sim.prompt,sim.promptUz,...simTopics(sim).flatMap(k=>SIM_TOPICS[k]||[])].join(' ').toLocaleLowerCase().includes(q)));
  if(sort==='az'||sort==='za')matches.sort((a,b)=>(language==='uz'?a.uz:a.title).localeCompare(language==='uz'?b.uz:b.title,language)*(sort==='za'?-1:1));
  return matches;
}
export function simulationThumbnail(sim){return 'https://phet.colorado.edu/sims/html/'+encodeURIComponent(sim.slug)+'/latest/'+encodeURIComponent(sim.slug)+'-600.png'}
