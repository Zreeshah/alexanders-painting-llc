/* Shared script: one file for all 5 pages. Elements that live on another page
   resolve to a no-op stand-in instead of null, so a missing element can't
   stop the rest of the script (header, reveals, counters) from running. */
var __el0 = new Proxy(function(){}, {
  get: function(t, k){
    if (k === Symbol.toPrimitive) { return function(){ return ""; }; }
    return __el0;
  },
  set: function(){ return true; },
  apply: function(){ return __el0; }
});

document.documentElement.classList.add('js');
// Header shadow on scroll
var header=(document.getElementById('siteHeader')||__el0);
window.addEventListener('scroll',function(){header.classList.toggle('scrolled',window.scrollY>10);},{passive:true});

// Mobile menu
var burger=(document.getElementById('burger')||__el0),nav=(document.getElementById('mainNav')||__el0);
burger.addEventListener('click',function(){var open=nav.classList.toggle('open');burger.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Close menu':'Open menu');});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.classList.remove('open');burger.setAttribute('aria-expanded','false');}});

// Scroll reveals (one authored entrance, exponential ease-out, already-visible default without JS)
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 var rio=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');rio.unobserve(en.target);}});},{threshold:.12});
 document.querySelectorAll('.reveal').forEach(function(el){rio.observe(el);});
}else{
 document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});
}

// Count-up stats (CountUp-style, easeOutExpo)
var reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function runCount(el){
 var target=parseFloat(el.getAttribute('data-count')),dec=parseInt(el.getAttribute('data-decimals')||'0',10);
 if(reduceMotion){el.textContent=target.toFixed(dec);return;}
 var dur=1500,t0=null;
 function frame(t){if(!t0)t0=t;var p=Math.min((t-t0)/dur,1);var e=p===1?1:1-Math.pow(2,-10*p);el.textContent=(target*e).toFixed(dec);if(p<1)requestAnimationFrame(frame);}
 requestAnimationFrame(frame);
}
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){runCount(en.target);io.unobserve(en.target);}});},{threshold:.4});
 document.querySelectorAll('.count').forEach(function(el){io.observe(el);});
}else{
 document.querySelectorAll('.count').forEach(function(el){runCount(el);});
}

// Spotlight hover glow (SpotlightCard-style)
if(window.matchMedia('(pointer: fine)').matches){
 document.querySelectorAll('.spot').forEach(function(card){
  card.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect();card.style.setProperty('--mx',(e.clientX-r.left)+'px');card.style.setProperty('--my',(e.clientY-r.top)+'px');});
 });
}

// Color carousel
var slides=[
 {img:'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',alt:'Living room painted in deep navy blue',chip:'#1D3A5F',name:'Deep Navy',brand:'In the spirit of Farrow & Ball Hague Blue',desc:'Walls and trim in one deep color so the room feels wrapped — a calm contrast to bright Gulf light.'},
 {img:'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80',alt:'Living room painted in warm ochre',chip:'#C98A1B',name:'Warm Ochre',brand:'In the spirit of Benjamin Moore Stuart Gold',desc:'A warm gold that makes a shaded room feel sunlit — made for Florida\u2019s bright, white light.'},
 {img:'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80',alt:'Living room with sage green painted walls',chip:'#5F7A5A',name:'Sage Green',brand:'In the spirit of Sherwin-Williams Evergreen Fog',desc:'A soft sage for calm, classic rooms — pairs beautifully with white trim and warm wood.'}
];
var idx=0,imgEl=(document.getElementById('colourImg')||__el0),chip=(document.getElementById('swChip')||__el0),nm=(document.getElementById('swName')||__el0),br=(document.getElementById('swBrand')||__el0),ds=(document.getElementById('swDesc')||__el0),ct=(document.getElementById('swCount')||__el0),dots=(document.getElementById('cDots')||__el0),fadeTimer=null;
slides.forEach(function(s,i){var d=document.createElement('button');d.className='dot'+(i===0?' on':'');d.setAttribute('aria-label','Show room '+(i+1));d.addEventListener('click',function(){show(i)});dots.appendChild(d);});
function show(i){
 idx=(i+slides.length)%slides.length;var s=slides[idx];
 chip.style.background=s.chip;nm.textContent=s.name;br.textContent=s.brand;ds.textContent=s.desc;ct.textContent=(idx+1)+' of '+slides.length;
 var ds2=dots.children;for(var j=0;j<ds2.length;j++)ds2[j].classList.toggle('on',j===idx);
 if(reduceMotion){imgEl.src=s.img;imgEl.alt=s.alt;return;}
 imgEl.style.opacity='0';
 clearTimeout(fadeTimer);
 fadeTimer=setTimeout(function(){imgEl.src=s.img;imgEl.alt=s.alt;imgEl.onload=function(){imgEl.style.opacity='1';};setTimeout(function(){imgEl.style.opacity='1';},60);},240);
}
(document.getElementById('cPrev')||__el0).addEventListener('click',function(){show(idx-1)});
(document.getElementById('cNext')||__el0).addEventListener('click',function(){show(idx+1)});

// FAQ +/- toggle
document.querySelectorAll('.faq-item').forEach(function(item){
 item.addEventListener('toggle',function(){item.querySelector('.pm').textContent=item.open?'\u2212':'+';});
});

// Quote form -> prefilled SMS to the business (nothing sent until user presses send)
(document.getElementById('quoteForm')||__el0).addEventListener('submit',function(e){
 e.preventDefault();
 var f=new FormData(e.target);
 var msg='Free estimate request — Alexanders Painting\nName: '+(f.get('name')||'')+'\nPhone: '+(f.get('phone')||'')+'\nAddress: '+(f.get('address')||'')+'\nService: '+(f.get('service')||'')+'\nDetails: '+(f.get('details')||'');
 window.location.href='sms:+19414653019?&body='+encodeURIComponent(msg);
});
