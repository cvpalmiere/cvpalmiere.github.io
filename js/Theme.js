const r=document.documentElement,L=document.querySelector('.links');
try{r.dataset.theme=localStorage.getItem('tema')||'light'}catch(e){}
const S=p=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">'+p+'</svg>';
const icon=()=>{const d=r.dataset.theme==='dark';t.innerHTML=S(d?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5"/>':'<path d="M20.800 15.400A9 9 0 0 1 8.600 3.200 9 9 0 1 0 20.800 15.400Z"/>');t.setAttribute('aria-label','Mudar para o modo '+(d?'claro':'escuro'))};icon();
t.onclick=()=>{r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';icon();try{localStorage.setItem('tema',r.dataset.theme)}catch(e){}};
