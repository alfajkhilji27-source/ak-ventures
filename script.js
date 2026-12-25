document.addEventListener('DOMContentLoaded',function(){
var b=document.querySelector('.menu-btn'),n=document.querySelector('.navlinks');
if(b&&n){b.addEventListener('click',function(){n.classList.toggle('open')});}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
});

/* AK Ventures luxury animated backgrounds — per-lobby canvas scenes */
(function(){
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var page=(document.body.className.match(/page-(\w+)/)||[])[1]||'home';
/* Preloader */
if(!reduced){
 var pl=document.createElement('div');pl.id='lux-preloader';
 pl.innerHTML='<div><div class="pl-logo">AK VENTURES</div><div class="pl-bar"><i></i></div></div>';
 document.body.appendChild(pl);
 var hide=function(){pl.classList.add('done');setTimeout(function(){pl.remove()},800)};
 if(document.readyState==='complete')setTimeout(hide,350);
 else window.addEventListener('load',function(){setTimeout(hide,350)});
 setTimeout(hide,2600);
}
if(reduced)return;
var canvas=document.createElement('canvas');canvas.id='lux-canvas';canvas.setAttribute('aria-hidden','true');
document.body.prepend(canvas);
var ctx=canvas.getContext('2d');
var W=0,H=0,DPR=Math.min(window.devicePixelRatio||1,1.6);
var mobile=window.innerWidth<760;
function resize(){W=window.innerWidth;H=window.innerHeight;canvas.width=W*DPR;canvas.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);build();}
var COLORS={home:'212,175,55',finance:'46,230,168',healthcare:'45,212,191',realestate:'240,179,94',collaboration:'138,182,255',foundation:'255,179,122',products:'245,213,118',founder:'232,199,102',insights:'196,167,255',guide:'196,167,255',legal:'212,175,55'};
var C=COLORS[page]||COLORS.home;
var parts=[],nodes=[],buildings=[],candles=[],t=0;
function rnd(a,b){return a+Math.random()*(b-a)}
function build(){
 parts=[];nodes=[];buildings=[];candles=[];
 var n=mobile?42:90;
 for(var i=0;i<n;i++)parts.push({x:rnd(0,W),y:rnd(0,H),r:rnd(.7,2.6),s:rnd(.12,.55),ph:rnd(0,6.28),dr:rnd(-.18,.18)});
 var nn=mobile?22:38;
 for(var j=0;j<nn;j++)nodes.push({x:rnd(0,W),y:rnd(0,H),vx:rnd(-.25,.25),vy:rnd(-.25,.25),r:rnd(1.2,2.6)});
 var x=-20;
 while(x<W+40){var bw=rnd(38,86),bh=rnd(H*.14,H*.42);var wins=[];
  for(var wy=0;wy<bh-16;wy+=15)for(var wx=6;wx<bw-8;wx+=12)if(Math.random()<.42)wins.push({x:wx,y:wy,ph:rnd(0,6.28),sp:rnd(.4,1.6)});
  buildings.push({x:x,w:bw,h:bh,wins:wins});x+=bw+rnd(4,18);}
 for(var k=0;k<Math.ceil(W/46)+2;k++)candles.push({ph:rnd(0,6.28),amp:rnd(18,64),base:rnd(-30,30)});
}
function particles(rise){
 for(var i=0;i<parts.length;i++){var p=parts[i];
  p.y-=p.s*(rise?1.5:.7);p.x+=Math.sin(t*.008+p.ph)*.25+p.dr;
  if(p.y<-6){p.y=H+6;p.x=rnd(0,W)} if(p.x<-6)p.x=W+6; if(p.x>W+6)p.x=-6;
  var a=.28+.55*Math.abs(Math.sin(t*.02+p.ph));
  ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.29);
  ctx.fillStyle='rgba('+C+','+a+')';ctx.shadowColor='rgba('+C+',.9)';ctx.shadowBlur=9;ctx.fill();ctx.shadowBlur=0;}
}
function chartScene(){
 var mid=H*.68;
 ctx.beginPath();
 for(var x=0;x<=W;x+=6){var y=mid+Math.sin(x*.006+t*.012)*52+Math.sin(x*.017-t*.02)*22-x*.045;
  x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}
 ctx.strokeStyle='rgba('+C+',.75)';ctx.lineWidth=2;ctx.shadowColor='rgba('+C+',.9)';ctx.shadowBlur=12;ctx.stroke();ctx.shadowBlur=0;
 ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();
 var g=ctx.createLinearGradient(0,mid-90,0,H);g.addColorStop(0,'rgba('+C+',.20)');g.addColorStop(1,'rgba('+C+',0)');
 ctx.fillStyle=g;ctx.fill();
 var cw=20,gap=46,off=(t*.45)%gap;
 for(var i=0;i<candles.length;i++){var c=candles[i],cx=i*gap-off,cy=mid+c.base+Math.sin(t*.014+c.ph)*26;
  var up=Math.sin(t*.01+c.ph)>0,col=up?'46,230,168':'255,110,110';
  ctx.strokeStyle='rgba('+col+',.5)';ctx.lineWidth=1.4;
  ctx.beginPath();ctx.moveTo(cx+cw/2,cy-c.amp*.75);ctx.lineTo(cx+cw/2,cy+c.amp*.75);ctx.stroke();
  ctx.fillStyle='rgba('+col+',.42)';ctx.fillRect(cx,cy-c.amp/2,cw,c.amp);}
 particles(false);
}
function pulseScene(){
 var mid=H*.62;
 ctx.beginPath();
 for(var x=0;x<=W;x+=4){
  var ph=((x+t*2.2)%340)/340,y=mid;
  if(ph>.42&&ph<.47)y=mid-(ph-.42)/.05*66;
  else if(ph>=.47&&ph<.52)y=mid-66+((ph-.47)/.05)*96;
  else if(ph>=.52&&ph<.58)y=mid+30-((ph-.52)/.06)*30;
  else y=mid+Math.sin(x*.01+t*.02)*3;
  x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}
 ctx.strokeStyle='rgba('+C+',.85)';ctx.lineWidth=2.2;ctx.shadowColor='rgba('+C+',.95)';ctx.shadowBlur=14;ctx.stroke();ctx.shadowBlur=0;
 particles(true);
}
function skylineScene(){
 var base=H+4,pan=Math.sin(t*.0016)*14;
 for(var i=0;i<buildings.length;i++){var b=buildings[i],bx=b.x+pan*(i%3*.4+.4);
  ctx.fillStyle='rgba(10,10,14,.88)';ctx.fillRect(bx,base-b.h,b.w,b.h);
  ctx.strokeStyle='rgba('+C+',.20)';ctx.lineWidth=1;ctx.strokeRect(bx,base-b.h,b.w,b.h);
  for(var j=0;j<b.wins.length;j++){var w=b.wins[j];
   var a=.16+.75*Math.abs(Math.sin(t*.012*w.sp+w.ph));
   ctx.fillStyle='rgba(255,214,140,'+a+')';ctx.fillRect(bx+w.x,base-b.h+w.y+8,5,7);}}
 var mg=ctx.createRadialGradient(W*.82,H*.16,8,W*.82,H*.16,150);
 mg.addColorStop(0,'rgba(255,236,190,.34)');mg.addColorStop(1,'rgba(255,236,190,0)');
 ctx.fillStyle=mg;ctx.fillRect(0,0,W,H*.55);
 particles(false);
}
function networkScene(){
 var i,j,a,b,d;
 for(i=0;i<nodes.length;i++){a=nodes[i];a.x+=a.vx;a.y+=a.vy;
  if(a.x<0||a.x>W)a.vx*=-1; if(a.y<0||a.y>H)a.vy*=-1;}
 for(i=0;i<nodes.length;i++)for(j=i+1;j<nodes.length;j++){a=nodes[i];b=nodes[j];
  d=Math.hypot(a.x-b.x,a.y-b.y);
  if(d<170){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
   ctx.strokeStyle='rgba('+C+','+(0.30*(1-d/170))+')';ctx.lineWidth=1;ctx.stroke();}}
 for(i=0;i<nodes.length;i++){a=nodes[i];ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,6.29);
  ctx.fillStyle='rgba('+C+',.9)';ctx.shadowColor='rgba('+C+',.95)';ctx.shadowBlur=11;ctx.fill();ctx.shadowBlur=0;}
}
function raysScene(){
 ctx.save();ctx.translate(W/2,-H*.25);
 for(var i=0;i<9;i++){var ang=-.75+i*.185+Math.sin(t*.003+i)*.035;
  ctx.save();ctx.rotate(ang);
  var g=ctx.createLinearGradient(0,0,0,H*1.25);
  g.addColorStop(0,'rgba('+C+',.15)');g.addColorStop(1,'rgba('+C+',0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(14,0);ctx.lineTo(72,H*1.25);ctx.lineTo(-72,H*1.25);ctx.closePath();ctx.fill();
  ctx.restore();}
 ctx.restore();particles(true);
}
function sparkleScene(){
 particles(false);
 for(var i=0;i<14;i++){var sx=(i*173+t*.7)%(W+80)-40,sy=(i*211)%H+Math.sin(t*.02+i)*16;
  var a=.25+.65*Math.abs(Math.sin(t*.03+i*1.7)),r=5+4*Math.sin(t*.025+i);
  ctx.strokeStyle='rgba('+C+','+a+')';ctx.lineWidth=1.4;
  ctx.beginPath();ctx.moveTo(sx-r,sy);ctx.lineTo(sx+r,sy);ctx.moveTo(sx,sy-r);ctx.lineTo(sx,sy+r);ctx.stroke();}
}
var running=true;
document.addEventListener('visibilitychange',function(){running=!document.hidden;if(running)requestAnimationFrame(frame)});
function frame(){
 if(!running)return;
 t++;ctx.clearRect(0,0,W,H);
 if(page==='finance')chartScene();
 else if(page==='healthcare')pulseScene();
 else if(page==='realestate')skylineScene();
 else if(page==='collaboration')networkScene();
 else if(page==='foundation'||page==='founder')raysScene();
 else if(page==='products')sparkleScene();
 else particles(page==='home');
 requestAnimationFrame(frame);
}
window.addEventListener('resize',resize);
resize();requestAnimationFrame(frame);
})();

/* ===== Journey: scroll progress + sticky explore bar ===== */
(function(){
 var bar=document.createElement('div');bar.className='scroll-progress';document.body.appendChild(bar);
 var NEXT={
  'index.html':['products.html',"Today's Best Deal",'One checked deal is waiting'],
  '':'',
  'finance.html':['share-market-basics.html','Share Market Basics','Start from zero, in simple words'],
  'healthcare.html':['realestate.html','Real Estate','The next lobby: property, explained honestly'],
  'realestate.html':['collaboration.html','Partnerships','Growth together, on one platform'],
  'collaboration.html':['products.html','Daily Deals','See what is live today'],
  'foundation.html':['founder.html','Meet the Founder','The story behind AK Ventures'],
  'founder.html':['products.html','Daily Deals','See the work, live today'],
  'products.html':['insights.html','Insights & Guides','Learn something before you leave'],
  'insights.html':['share-market-basics.html','Share Market Basics','The first guide most people open'],
  'share-market-basics.html':['meesho-earning-guide.html','Meesho Earning Guide','Next: how earning on Meesho really works'],
  'meesho-earning-guide.html':['meesho-seller-guide.html','Meesho Seller Guide','Next: open your own Meesho store, step by step'],
  'meesho-seller-guide.html':['online-earning-guide.html','Online Earning Guide','Next: starting with just a phone'],
  'online-earning-guide.html':['products.html','Daily Deals','See a live example today'],
  'privacy.html':['index.html','Back to Home','Continue exploring AK Ventures'],
  'terms.html':['index.html','Back to Home','Continue exploring AK Ventures'],
  'sip-calculator.html':['emi-calculator.html','EMI Calculator','Next: know the real cost of a loan'],
  'emi-calculator.html':['fd-calculator.html','FD Calculator','Next: safe saving, steady interest'],
  'fd-calculator.html':['lumpsum-calculator.html','Lumpsum Calculator','Next: one investment, years of compounding'],
  'lumpsum-calculator.html':['finance-deep-guide.html','Finance Guide','Next: learn money from zero'],
  'disclaimer.html':['insights.html','Insights & Guides','Honest learning, no false claims']
 };
 var page=(location.pathname.split('/').pop()||'index.html');
 var nxt=NEXT[page]||NEXT['index.html'];
 var sticky=null;
 if(nxt){
  sticky=document.createElement('div');sticky.className='sticky-explore';
  sticky.innerHTML='<div class="se-text"><b>Next: '+nxt[1]+'</b>'+nxt[2]+'</div><a href="'+nxt[0]+'">Explore \u2192</a>';
  document.body.appendChild(sticky);
 }
 function onScroll(){
  var h=document.documentElement;
  var max=h.scrollHeight-h.clientHeight;
  var p=max>0?(h.scrollTop/max):0;
  bar.style.width=(p*100)+'%';
  if(sticky){ if(p>0.18 && p<0.93) sticky.classList.add('show'); else sticky.classList.remove('show'); }
 }
 window.addEventListener('scroll',onScroll,{passive:true});
 window.addEventListener('resize',onScroll);
 onScroll();
})();

/* ===== Search + Language (EN / Hindi) — added 2026-12-25 ===== */
(function(){
 var PAGES=[
  ['index.html','Home — AK Ventures','Building Wealth. Creating Impact. Finance, healthcare, real estate, daily deals.','home ak ventures alfaj'],
  ['finance.html','Finance Education','Live NIFTY chart, saving, SIP and honest money learning.','paisa money share market nifty sensex chart sip bachat'],
  ['sip-calculator.html','SIP Calculator','Free tool: monthly SIP growth with compounding, chart and honest explanation.','sip calculator mutual fund nivesh bachat paisa compound'],
  ['emi-calculator.html','EMI Calculator','Free tool: monthly EMI, total interest and total payment for any loan.','emi calculator loan karz byaj bank kist'],
  ['fd-calculator.html','FD Calculator','Free tool: fixed deposit maturity value and interest.','fd calculator fixed deposit bank byaj'],
  ['lumpsum-calculator.html','Lumpsum Calculator','Free tool: one-time investment growth with compounding.','lumpsum calculator ek baar nivesh compound'],
  ['finance-deep-guide.html','Finance Guide — Learn Money from Zero','The complete guide: saving, inflation, shares, Demat, SIP, risk, scams.','paisa share market seekho demat sip nivesh guide'],
  ['share-market-basics.html','Share Market Basics','Beginner guide: NIFTY, SENSEX, Demat, SIP from zero.','share bazaar beginner nifty sensex'],
  ['healthcare.html','Healthcare','Medicines and health awareness from real medical-store experience.','dawai medicine sehat health medical'],
  ['healthcare-deep-guide.html','Healthcare Guide','Understand medicines and healthcare safely — complete guide.','dawai medicine sehat ilaaj guide'],
  ['realestate.html','Real Estate','Property papers, verification and fraud protection.','plot ghar zameen property makan'],
  ['realestate-deep-guide.html','Real Estate Guide','Buy a plot or house without regret — complete guide.','plot ghar kharidna registry kagaz guide'],
  ['shopping.html','AK Ventures Shopping','Our own store on Meesho — incense, mehndi, cricket balls, soap.','shopping dukaan store kharid meesho agarbatti mehndi ball sabun soap'],
  ['products.html',"Today's Best Deals",'One checked deal every day, direct Meesho links. #Ad','deal offer sasta meesho shopping kharid'],
  ['daily-deals-deep-guide.html','Daily Deals Guide','Shop smart online — prices, returns, scams, complete guide.','shopping online deal return scam guide'],
  ['meesho-earning-guide.html','Meesho Earning Guide','Seller + affiliate routes with real numbers.','meesho kamai earning seller affiliate paisa'],
  ['meesho-seller-guide.html','How to Become a Meesho Seller — Complete Guide','Seller account, listing, MRP cap, shipping and return maths, pack strategy, QC, first order.','meesho seller dukaan bechna listing mrp shipping return pack qc'],
  ['online-earning-guide.html','Online Earning Guide','Starting from a small town, with just a phone.','online kamai phone se paisa ghar baithe'],
  ['insights.html','Insights & Guides','Practical notes on finance, earning and life.','seekho guide tips gyaan'],
  ['insights-deep-guide.html','Insights Guide','Learn one skill at a time — complete guide.','skill seekho aadat guide'],
  ['founder.html','Founder — Alfaj AK','The story of the Founder of AK Ventures.','alfaj founder kahani'],
  ['founder-deep-story.html','Founder Story — Alfaj AK','The full journey behind AK Ventures.','alfaj kahani journey founder'],
  ['collaboration.html','Collaborate / Partnerships','Work with AK Ventures — enquiry form.','partnership kaam enquiry sampark business'],
  ['partnerships-deep-guide.html','Partnerships Guide','Working together, written agreements, trust, fraud protection.','partnership samjhota business guide'],
  ['foundation.html','AK Foundation','Future initiative: education, healthcare, community.','foundation seva madad samaj'],
  ['foundation-deep-guide.html','AK Foundation Guide','How social service begins — education, health, charity safety.','foundation seva daan guide'],
  ['privacy.html','Privacy Policy','How AK Ventures handles your information.','privacy'],
  ['terms.html','Terms & Conditions','Terms of using AK Ventures.','terms'],
  ['disclaimer.html','Disclaimer','Education, not advice — please read.','disclaimer']
 ];
 function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 /* --- Language: EN default, Hindi via Google Translate --- */
 function isHindi(){return /(?:^|;\s*)googtrans=%2Fen%2Fhi/.test(document.cookie)||/(?:^|;\s*)googtrans=\/en\/hi/.test(document.cookie)}
 function setLang(hi){
  var exp=hi?'':'expires=Thu, 01 Jan 1970 00:00:00 GMT;';
  var val=hi?'/en/hi':'';
  document.cookie='googtrans='+val+';'+exp+'path=/';
  document.cookie='googtrans='+val+';'+exp+'path=/ak-ventures/';
  location.reload();
 }
 if(isHindi()){
  var gt=document.createElement('div');gt.id='google_translate_element';gt.style.display='none';document.body.appendChild(gt);
  window.googleTranslateElementInit=function(){new google.translate.TranslateElement({pageLanguage:'en',includedLanguages:'en,hi',autoDisplay:false},'google_translate_element')};
  var gs=document.createElement('script');gs.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';document.body.appendChild(gs);
 }
 /* --- Nav tools --- */
 var nav=document.querySelector('header nav');
 if(!nav)return;
 var tools=document.createElement('div');tools.className='ak-tools notranslate';
 tools.innerHTML='<button class="ak-search-btn" aria-label="Search">🔍 <span>Search</span></button>'+
  '<div class="ak-lang" role="group" aria-label="Language"><button data-lang="en" class="'+(isHindi()?'':'on')+'">EN</button><button data-lang="hi" class="'+(isHindi()?'on':'')+'">हिंदी</button></div>';
 nav.appendChild(tools);
 tools.querySelectorAll('.ak-lang button').forEach(function(b){
  b.addEventListener('click',function(){var hi=b.dataset.lang==='hi';if(hi!==isHindi())setLang(hi)});
 });
 /* --- Search overlay --- */
 var ov=document.createElement('div');ov.className='ak-search-ov notranslate';ov.setAttribute('aria-hidden','true');
 ov.innerHTML='<div class="ak-search-box"><div class="ak-search-head"><span>🔍</span><input type="search" placeholder="Search AK Ventures… (paisa, plot, deal, dawai)" aria-label="Search AK Ventures"><button class="ak-search-close" aria-label="Close search">✕</button></div><div class="ak-search-results"></div><p class="ak-search-foot">Founder of AK Ventures — Alfaj AK</p></div>';
 document.body.appendChild(ov);
 var input=ov.querySelector('input'),res=ov.querySelector('.ak-search-results');
 function render(q){
  q=(q||'').trim().toLowerCase();
  var hits=PAGES.filter(function(p){return !q||(p[1]+' '+p[2]+' '+p[3]).toLowerCase().indexOf(q)>-1});
  if(q){hits.sort(function(a,b){return (b[1].toLowerCase().indexOf(q)>-1)-(a[1].toLowerCase().indexOf(q)>-1)})}
  res.innerHTML=hits.length?hits.slice(0,9).map(function(p){
   return '<a class="ak-hit" href="'+p[0]+'"><b>'+esc(p[1])+'</b><span>'+esc(p[2])+'</span></a>'}).join('')
   :'<p class="ak-nohit">Kuch nahi mila. Try: paisa, plot, deal, dawai, meesho.</p>';
 }
 function open(){ov.classList.add('show');ov.setAttribute('aria-hidden','false');render('');setTimeout(function(){input.focus()},60)}
 function close(){ov.classList.remove('show');ov.setAttribute('aria-hidden','true')}
 tools.querySelector('.ak-search-btn').addEventListener('click',open);
 ov.querySelector('.ak-search-close').addEventListener('click',close);
 ov.addEventListener('click',function(e){if(e.target===ov)close()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')close();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}});
 input.addEventListener('input',function(){render(input.value)});
 input.addEventListener('keydown',function(e){if(e.key==='Enter'){var f=res.querySelector('.ak-hit');if(f)location.href=f.getAttribute('href')}});
})();

/* ===== Theme Switcher (Astryx-style) — added 2026-12-25 ===== */
(function(){
 var THEMES=[
  ['royal','Royal','Black & gold luxury','linear-gradient(135deg,#0a0a0a 45%,#d4af37 46%)'],
  ['gothic','Gothic','Deep blue-black','linear-gradient(135deg,#070b16 45%,#7aa2ff 46%)'],
  ['butter','Butter','Cream & blue','linear-gradient(135deg,#fff3cf 45%,#225bff 46%)'],
  ['chocolate','Chocolate','Warm brown','linear-gradient(135deg,#f3e2cf 45%,#8a4b2a 46%)'],
  ['matcha','Matcha','Soft green','linear-gradient(135deg,#e7f2da 45%,#4c7a3f 46%)'],
  ['stone','Stone','Premium grey','linear-gradient(135deg,#ececea 45%,#475569 46%)']
 ];
 function current(){
  var t=document.documentElement.getAttribute('data-theme');
  for(var i=0;i<THEMES.length;i++)if(THEMES[i][0]===t)return t;
  return 'royal';
 }
 function apply(name){
  document.documentElement.setAttribute('data-theme',name);
  try{localStorage.setItem('ak-theme',name)}catch(e){}
  var opts=document.querySelectorAll('.ak-theme-opt');
  opts.forEach(function(o){o.classList.toggle('on',o.dataset.theme===name)});
 }
 /* Apply stored theme even on pages without nav tools (e.g. Daily Deals) */
 apply(current());
 var tools=document.querySelector('.ak-tools');
 if(!tools)return;
 var btn=document.createElement('button');
 btn.className='ak-theme-btn';btn.setAttribute('aria-label','Change theme');
 btn.setAttribute('aria-haspopup','true');btn.setAttribute('aria-expanded','false');
 btn.innerHTML='🎨 <span>Theme</span>';
 tools.insertBefore(btn,tools.firstChild);
 var panel=document.createElement('div');
 panel.className='ak-theme-panel notranslate';
 panel.setAttribute('role','menu');panel.setAttribute('aria-label','Choose a theme');
 var html='<h4>Theme</h4><p>Pick a look for AK Ventures. Your choice is remembered on this device.</p><div class="ak-theme-grid">';
 THEMES.forEach(function(t){
  html+='<button class="ak-theme-opt'+(t[0]===current()?' on':'')+'" data-theme="'+t[0]+'" title="'+t[2]+'"><span class="ak-swatch" style="background:'+t[3]+'"></span>'+t[1]+'</button>';
 });
 html+='</div>';
 panel.innerHTML=html;
 document.body.appendChild(panel);
 function toggle(show){
  var open=typeof show==='boolean'?show:!panel.classList.contains('show');
  panel.classList.toggle('show',open);
  btn.setAttribute('aria-expanded',open?'true':'false');
 }
 btn.addEventListener('click',function(e){e.stopPropagation();toggle()});
 panel.addEventListener('click',function(e){e.stopPropagation()});
 document.addEventListener('click',function(){toggle(false)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')toggle(false)});
 panel.querySelectorAll('.ak-theme-opt').forEach(function(o){
  o.addEventListener('click',function(){apply(o.dataset.theme);toggle(false)});
 });
})();
