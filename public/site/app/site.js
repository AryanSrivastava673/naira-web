
(function(){var t=document.getElementById('htrack');if(!t)return;var s=[...t.children],d=document.getElementById('hdots'),car=t.parentElement;
s.forEach(function(_,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Slide '+(i+1));b.onclick=function(){go(i)};d.appendChild(b)});
function cur(){return Math.round(t.scrollLeft/t.clientWidth)}
function go(i){i=(i+s.length)%s.length;t.scrollTo({left:i*t.clientWidth})}
function upd(){var c=cur();[...d.children].forEach(function(b,i){b.setAttribute('aria-current',i===c)});s.forEach(function(x,i){var v=x.querySelector('video');if(v){if(i===c){var p=v.play();p&&p.catch(function(){})}else v.pause()}})}
car.querySelector('.prev').onclick=function(){go(cur()-1)};car.querySelector('.next').onclick=function(){go(cur()+1)};
var tm;t.addEventListener('scroll',function(){clearTimeout(tm);tm=setTimeout(upd,80)});upd();
var auto=setInterval(function(){if(!car.matches(':hover'))go(cur()+1)},5000);t.addEventListener('pointerdown',function(){clearInterval(auto)},{once:true});
})();
(function(){var R=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(R||!('IntersectionObserver' in window))return;
var de=document.documentElement;de.classList.add('rv-on');
var sel='.sec-head,.prod,.feat .f-text,.feat .f-media,.pill,.why>*,.revrow>*,.rev:not(.hero-rev),.pcard,.stat-row>*,.steps>*,.faq details,.cta-box,.tm,.co,.nfc-card,.gal figure,.bc,.short,.stat-call,.author,.bw,.sg,.demo,.seo-card,.site-mock,.dash-note,.cmp,table,.hcar,.marq,.hero .wrap>div:first-child>*,.hero .f-media,.hero-rev';
var els=[].slice.call(document.querySelectorAll(sel)).filter(function(e){return !e.parentElement.closest(sel)});
var seen=new Map();els.forEach(function(e){var p=e.parentElement,n=seen.get(p)||0;seen.set(p,n+1);e.style.setProperty('--d',Math.min(n,6)*0.08+'s');e.classList.add('rv')});
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -18% 0px',threshold:0.15});
els.forEach(function(e){io.observe(e)});
setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in')})},60);
var hm=document.querySelector('.hero .f-media'),hd=document.querySelector('.hero .wrap>div:first-child');if(hm){var hb=hm.querySelector('.blobwrap');if(hb)hb.classList.add('sc-hero')}if(hd)hd.classList.add('sc-head');
function hero(){var y=scrollY,h=innerHeight,k=innerWidth<981?0:Math.min(Math.max(y/(h*0.9),0),1);var hb=document.querySelector('.sc-hero'),hh=document.querySelector('.sc-head');if(hb){hb.style.setProperty('--hs',(1-k*0.12).toFixed(4));hb.style.setProperty('--ho',(1-k*0.55).toFixed(3))}if(hh){hh.style.setProperty('--hy',(-k*60).toFixed(1)+'px');hh.style.setProperty('--ho',(1-k*0.6).toFixed(3))}}
var pz=[].slice.call(document.querySelectorAll('.ph>img'));pz.forEach(function(i){i.classList.add('pz')});
var tk=false;function upd(){tk=false;hero();var h=innerHeight;pz.forEach(function(i){var r=i.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var c=(r.top+r.height/2-h/2)/h;var s=1+Math.min(Math.abs(c),1)*0.07;i.style.setProperty('--pz',s.toFixed(4))})}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});upd();
})();
(function(){var b=document.getElementById('menuBtn'),m=document.getElementById('mnav');if(b&&m)b.addEventListener('click',function(){var o=m.hidden;m.hidden=!o;b.setAttribute('aria-expanded',String(o));});})();
