// Shared scripted agent: answers typed or tapped questions from Prajwal's real record.
window.PSAgent = (function(){
  const KB = [
    {k:['built','projects','project','work','portfolio','made','build'], q:'What has he built?',
     a:'Four highlights: <b>Astra Voice</b>, KYC confirmation calls in five Indian languages (Scaler × Wispr Flow finalist). A <b>multi-agent workflow</b> for a US bank that cut 40 hrs to 10. <b>Sahayak</b>, long-term memory for an assistant. And a <b>voice agent with a 3D avatar</b> that replies in under 2 seconds.'},
    {k:['impact','results','numbers','metrics','cgi','achieve'], q:'What impact has he had?',
     a:'At CGI his systems cut a finance evaluation run from <b>2 hrs to 5 min</b> and ETL configuration from <b>12 hrs to 10 min</b>, and lifted QA productivity <b>30–40%</b>. That earned <b>7 CGI awards and recognitions</b>, including Gold in Aug 2026.'},
    {k:['train','training','teach','course','workshop','team'], q:'Can he train my team?',
     a:'Yes. He taught a full 10-module AI engineering course, now free on YouTube with Colab labs, and runs workshops at SVIT. He shapes GenAI training around the tools your engineers already use.'},
    {k:['now','current','doing','job','role','ms clinical','where'], q:'What is he doing now?',
     a:'He joined <b>MS Clinical Research</b> as an AI Engineer in Dec 2026, building its AI engineering team from scratch. Next: the Scaler finale on 13 Dec.'},
    {k:['contact','email','reach','hire','linkedin','talk'], q:'How do I reach him?',
     a:'Email <b>prajwalskandas.31@gmail.com</b> or LinkedIn at <b>in/prajwalskandas</b>.'},
    {k:['stack','tech','skills','tools','langgraph','rag','python'], q:'What is his stack?',
     a:'Python, FastAPI and Next.js; LangGraph, LangChain, RAG and MCP; GPT, Claude and Gemini on Azure AI Foundry and AWS Bedrock; Redis, PostgreSQL and Docker.'},
    {k:['award','awards','gold','recognition'], q:'What awards has he won?',
     a:'Seven CGI awards and recognitions in under two years, including the <b>Gold Award (India)</b> in Aug 2026, two Bronze awards and two Above and Beyond awards. At college, the Best Leadership Award.'},
    {k:['hobby','sing','run','marathon','fun','outside'], q:'What is he like outside work?',
     a:'A singer first, training for the Times Marathon in Bengaluru this December, and starting MMA from scratch. Ex-NCC cadet.'}
  ];
  const fallback = 'I only know his work record. Try asking about his projects, impact, stack, awards, training or how to reach him.';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function match(t){
    t = t.toLowerCase(); let best=null, score=0;
    for (const e of KB){ const s = e.k.reduce((n,w)=>n+(t.includes(w)?1:0),0); if(s>score){score=s;best=e;} }
    return best;
  }
  function mount({msgs, chips, form, input, tool}){
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sleep = ms => new Promise(r=>setTimeout(r, reduce?0:ms));
    const add = (cls, html) => { const d=document.createElement('div'); d.className=cls; d.innerHTML=html; msgs.appendChild(d); msgs.scrollTop=msgs.scrollHeight; return d; };
    let busy=false;
    async function ask(text){
      if(busy||!text.trim()) return; busy=true;
      add('m u', esc(text)); await sleep(300);
      const hit = match(text);
      const t = add('tool', `${tool||'→'} <b>search_record("${esc(text.slice(0,28))}")</b> …`); await sleep(600);
      t.innerHTML = `${tool||'→'} <b>search_record("${esc(text.slice(0,28))}")</b> ${hit?'✓':'· no match'}`;
      const ans = hit?hit.a:fallback; const m = add('m a','');
      const plain = ans.replace(/<[^>]+>/g,'');
      if(!reduce){ for(let k=0;k<=plain.length;k+=4){ m.textContent=plain.slice(0,k); msgs.scrollTop=msgs.scrollHeight; await sleep(10);} }
      m.innerHTML = ans; msgs.scrollTop=msgs.scrollHeight; busy=false;
    }
    chips.innerHTML = KB.slice(0,5).map(e=>`<button type="button">${esc(e.q)}</button>`).join('');
    chips.addEventListener('click', e=>{ const b=e.target.closest('button'); if(b) ask(b.textContent); });
    form.addEventListener('submit', e=>{ e.preventDefault(); const v=input.value; input.value=''; ask(v); });
    add('m a', "Hi! Ask me anything about Prajwal's work, or tap a question.");
    ask(KB[0].q);
  }
  return {mount};
})();
