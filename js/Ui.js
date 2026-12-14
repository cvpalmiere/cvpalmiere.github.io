const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!calm&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.sec h2,.sec .intro,.about>*,.exp,.grid.p .card,footer .f>*').forEach(e=>{e.classList.add('rv');io.observe(e)})}
const box=document.querySelector('[data-list=c]'),g=box.querySelector('.grid'),pin=$('div'),view=$('div','','view');box.before(pin);pin.append(box);box.append(view);view.append(g);
let dist=0,on=false;
const move=()=>{g.style.transform=on?'translateX('+-Math.min(dist,Math.max(0,96-pin.getBoundingClientRect().top))+'px)':''};
const size=()=>{dist=Math.max(0,g.offsetWidth-view.clientWidth);on=!calm&&box.offsetHeight<innerHeight-100;box.classList.toggle('stick',on);view.classList.toggle('free',!on);if(on)view.scrollLeft=0;pin.style.height=on?box.offsetHeight+dist+'px':'';move()};
addEventListener('scroll',move,{passive:true});addEventListener('resize',size);new ResizeObserver(size).observe(g);document.fonts.ready.then(size);
g.addEventListener('focusin',e=>{if(on&&e.target.matches(':focus-visible'))scrollTo(0,scrollY+pin.getBoundingClientRect().top-96+Math.min(dist,e.target.closest('.card').offsetLeft-g.offsetLeft))});
