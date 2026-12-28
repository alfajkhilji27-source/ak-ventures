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
var COLORS={home:'212,175,55',finance:'46,230,168',healthcare:'45,212,191',realestate:'240,179,94',collaboration:'138,182,255',foundation:'255,179,122',products:'245,213,118',founder:'232,199,102',insights:'196,167,255',guide:'196,167,255',legal:'212,175,55',market:'46,230,168',gold:'240,201,74',currency:'126,226,160',bmi:'45,212,191',age:'255,179,217',homecost:'240,179,94',quiz:'255,209,102',rashifal:'183,156,255',cricket:'142,224,106'};
var C=COLORS[page]||COLORS.home;
var parts=[],nodes=[],buildings=[],candles=[],glyphs=[],coins=[],confetti=[],t=0;
function rnd(a,b){return a+Math.random()*(b-a)}
function build(){
 parts=[];nodes=[];buildings=[];candles=[];glyphs=[];coins=[];confetti=[];
 var GLYPH={currency:'₹$€£¥',quiz:'????★',rashifal:'♈♉♊♋♌♍♎♏♐♑♒♓'};
 var chars=GLYPH[page]||'';
 var gn=mobile?14:24;
 for(var gi=0;gi<gn&&chars;gi++)glyphs.push({x:rnd(0,W),y:rnd(0,H),s:rnd(.25,.7),size:rnd(18,44),ph:rnd(0,6.28),ch:chars[Math.floor(Math.random()*chars.length)]});
 var cn=mobile?16:30;
 for(var ci=0;ci<cn;ci++)coins.push({x:rnd(0,W),y:rnd(-H,H),r:rnd(7,17),s:rnd(.5,1.4),ph:rnd(0,6.28),spin:rnd(.02,.06)});
 var CONF=['255,179,217','245,213,118','126,226,160','138,182,255','255,150,150'];
 var fn=mobile?36:70;
 for(var fi=0;fi<fn;fi++)confetti.push({x:rnd(0,W),y:rnd(-H,H),w:rnd(5,10),h:rnd(8,15),s:rnd(.7,1.8),ph:rnd(0,6.28),rot:rnd(0,6.28),vr:rnd(-.06,.06),col:CONF[fi%CONF.length]});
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
function goldScene(){
 var i,c,flip;
 for(i=0;i<coins.length;i++){c=coins[i];
  c.y+=c.s;c.x+=Math.sin(t*.01+c.ph)*.6;
  if(c.y>H+24){c.y=-24;c.x=rnd(0,W)}
  flip=Math.abs(Math.cos(t*c.spin+c.ph));
  ctx.save();ctx.translate(c.x,c.y);ctx.scale(Math.max(.18,flip),1);
  var g=ctx.createRadialGradient(-c.r*.35,-c.r*.35,c.r*.15,0,0,c.r);
  g.addColorStop(0,'rgba(255,240,180,.95)');g.addColorStop(.6,'rgba(240,201,74,.85)');g.addColorStop(1,'rgba(168,132,42,.85)');
  ctx.beginPath();ctx.arc(0,0,c.r,0,6.29);ctx.fillStyle=g;
  ctx.shadowColor='rgba(240,201,74,.9)';ctx.shadowBlur=14;ctx.fill();ctx.shadowBlur=0;
  ctx.beginPath();ctx.arc(0,0,c.r*.68,0,6.29);ctx.strokeStyle='rgba(120,90,20,.65)';ctx.lineWidth=1.6;ctx.stroke();
  ctx.fillStyle='rgba(120,90,20,.8)';ctx.font='bold '+Math.round(c.r*.95)+'px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText('₹',0,1);
  ctx.restore();}
 sparkleScene();
}
function glyphScene(rise){
 var i,g;
 for(i=0;i<glyphs.length;i++){g=glyphs[i];
  g.y-=g.s*(rise?1:.55);g.x+=Math.sin(t*.008+g.ph)*.5;
  if(g.y<-50){g.y=H+50;g.x=rnd(0,W)} if(g.x<-50)g.x=W+50; if(g.x>W+50)g.x=-50;
  var a=.16+.4*Math.abs(Math.sin(t*.015+g.ph));
  ctx.save();ctx.translate(g.x,g.y);ctx.rotate(Math.sin(t*.006+g.ph)*.22);
  ctx.font='bold '+g.size+'px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle='rgba('+C+','+a+')';ctx.shadowColor='rgba('+C+',.95)';ctx.shadowBlur=16;
  ctx.fillText(g.ch,0,0);ctx.restore();}
 particles(false);
}
function confettiScene(){
 var i,c;
 for(i=0;i<confetti.length;i++){c=confetti[i];
  c.y+=c.s;c.x+=Math.sin(t*.012+c.ph)*.9;c.rot+=c.vr;
  if(c.y>H+20){c.y=-20;c.x=rnd(0,W)}
  ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.rot);
  ctx.fillStyle='rgba('+c.col+',.75)';ctx.shadowColor='rgba('+c.col+',.8)';ctx.shadowBlur=7;
  ctx.fillRect(-c.w/2,-c.h/2,c.w,c.h);ctx.restore();}
 particles(true);
}
function rashifalScene(){
 var i,p,a;
 for(i=0;i<parts.length;i++){p=parts[i];
  a=.25+.7*Math.abs(Math.sin(t*.025+p.ph));
  ctx.beginPath();ctx.arc(p.x,p.y,p.r*.8,0,6.29);
  ctx.fillStyle='rgba(235,230,255,'+a+')';ctx.shadowColor='rgba('+C+',.95)';ctx.shadowBlur=10;ctx.fill();ctx.shadowBlur=0;}
 var cx=W*.78,cy=H*.34,R=Math.min(W,H)*.30,rot=t*.0016;
 ctx.save();ctx.translate(cx,cy);
 ctx.beginPath();ctx.arc(0,0,R,0,6.29);ctx.strokeStyle='rgba('+C+',.34)';ctx.lineWidth=1.4;ctx.stroke();
 ctx.beginPath();ctx.arc(0,0,R*.78,0,6.29);ctx.strokeStyle='rgba('+C+',.20)';ctx.stroke();
 var SYM='♈♉♊♋♌♍♎♏♐♑♒♓';
 for(i=0;i<12;i++){var ang=rot+i*Math.PI/6;
  var sx=Math.cos(ang)*R,sy=Math.sin(ang)*R;
  ctx.font='bold '+Math.round(R*.13)+'px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle='rgba('+C+',.75)';ctx.shadowColor='rgba('+C+',.95)';ctx.shadowBlur=13;
  ctx.fillText(SYM[i],sx,sy);ctx.shadowBlur=0;
  ctx.beginPath();ctx.moveTo(Math.cos(ang)*R*.78,Math.sin(ang)*R*.78);ctx.lineTo(sx,sy);
  ctx.strokeStyle='rgba('+C+',.16)';ctx.lineWidth=1;ctx.stroke();}
 var mg=ctx.createRadialGradient(0,0,4,0,0,R*.5);
 mg.addColorStop(0,'rgba(255,244,200,.55)');mg.addColorStop(1,'rgba(255,244,200,0)');
 ctx.fillStyle=mg;ctx.beginPath();ctx.arc(0,0,R*.5,0,6.29);ctx.fill();
 ctx.beginPath();ctx.arc(0,0,R*.10,0,6.29);ctx.fillStyle='rgba(255,240,190,.9)';
 ctx.shadowColor='rgba(255,220,130,.95)';ctx.shadowBlur=26;ctx.fill();ctx.shadowBlur=0;
 for(i=0;i<3;i++){var oa=-rot*(2+i)+i*2.1,orad=R*(.34+i*.17);
  ctx.beginPath();ctx.arc(Math.cos(oa)*orad,Math.sin(oa)*orad,3.4+i*1.3,0,6.29);
  ctx.fillStyle='rgba('+C+',.95)';ctx.shadowColor='rgba('+C+',.95)';ctx.shadowBlur=14;ctx.fill();ctx.shadowBlur=0;}
 ctx.restore();
}
function cricketScene(){
 var i,lx,beam;
 for(i=0;i<4;i++){lx=W*(.08+i*.28);
  beam=ctx.createLinearGradient(lx,0,lx+(i<2?90:-90),H*.85);
  beam.addColorStop(0,'rgba(230,255,210,.13)');beam.addColorStop(1,'rgba(230,255,210,0)');
  ctx.fillStyle=beam;ctx.beginPath();
  ctx.moveTo(lx-9,-6);ctx.lineTo(lx+9,-6);
  ctx.lineTo(lx+(i<2?150:-150),H*.85);ctx.lineTo(lx+(i<2?30:-30),H*.85);
  ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.arc(lx,4,7,0,6.29);ctx.fillStyle='rgba(245,255,230,.95)';
  ctx.shadowColor='rgba(200,255,170,.95)';ctx.shadowBlur=30;ctx.fill();ctx.shadowBlur=0;}
 var bx=((t*2.6)%(W+240))-120;
 var bounce=Math.abs(Math.sin(t*.045));
 var by=H*.82-bounce*H*.30,br=17;
 ctx.beginPath();ctx.ellipse(bx,H*.85,br*1.15,5,0,0,6.29);
 ctx.fillStyle='rgba(0,0,0,.4)';ctx.fill();
 var g=ctx.createRadialGradient(bx-br*.4,by-br*.4,br*.2,bx,by,br);
 g.addColorStop(0,'rgba(255,170,150,.98)');g.addColorStop(.55,'rgba(205,40,40,.95)');g.addColorStop(1,'rgba(120,14,14,.95)');
 ctx.beginPath();ctx.arc(bx,by,br,0,6.29);ctx.fillStyle=g;
 ctx.shadowColor='rgba(220,60,60,.8)';ctx.shadowBlur=18;ctx.fill();ctx.shadowBlur=0;
 ctx.save();ctx.translate(bx,by);ctx.rotate(t*.06);
 ctx.strokeStyle='rgba(255,240,230,.9)';ctx.lineWidth=1.7;ctx.setLineDash([4,3]);
 ctx.beginPath();ctx.arc(-br*.42,0,br*.72,-1.15,1.15);ctx.stroke();
 ctx.beginPath();ctx.arc(br*.42,0,br*.72,Math.PI-1.15,Math.PI+1.15);ctx.stroke();
 ctx.restore();ctx.setLineDash([]);
 particles(false);
}
var running=true;
document.addEventListener('visibilitychange',function(){running=!document.hidden;if(running)requestAnimationFrame(frame)});
function frame(){
 if(!running)return;
 t++;ctx.clearRect(0,0,W,H);
 if(page==='finance'||page==='market')chartScene();
 else if(page==='healthcare'||page==='bmi')pulseScene();
 else if(page==='realestate'||page==='homecost')skylineScene();
 else if(page==='collaboration')networkScene();
 else if(page==='foundation'||page==='founder')raysScene();
 else if(page==='products')sparkleScene();
 else if(page==='gold')goldScene();
 else if(page==='currency')glyphScene(true);
 else if(page==='quiz')glyphScene(false);
 else if(page==='age')confettiScene();
 else if(page==='rashifal')rashifalScene();
 else if(page==='cricket')cricketScene();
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
  'foundation.html':['collaboration.html','Collaborate','Work with AK Ventures'],
 
  'products.html':['insights.html','Insights & Guides','Learn something before you leave'],
  'insights.html':['share-market-basics.html','Share Market Basics','The first guide most people open'],
  'share-market-basics.html':['meesho-earning-guide.html','Meesho Earning Guide','Next: how earning on Meesho really works'],
  'meesho-earning-guide.html':['meesho-seller-guide.html','Meesho Seller Guide','Next: open your own Meesho store, step by step'],
  'meesho-seller-guide.html':['online-earning-guide.html','Online Earning Guide','Next: starting with just a phone'],
  'online-earning-guide.html':['products.html','Daily Deals','See a live example today'],
  'small-town-business-guide.html':['meesho-seller-guide.html','Meesho Seller Guide','Next: take your shop online, step by step'],
  'privacy.html':['index.html','Back to Home','Continue exploring AK Ventures'],
  'terms.html':['index.html','Back to Home','Continue exploring AK Ventures'],
  'sip-calculator.html':['emi-calculator.html','EMI Calculator','Next: know the real cost of a loan'],
  'emi-calculator.html':['fd-calculator.html','FD Calculator','Next: safe saving, steady interest'],
  'fd-calculator.html':['lumpsum-calculator.html','Lumpsum Calculator','Next: one investment, years of compounding'],
  'lumpsum-calculator.html':['finance-deep-guide.html','Finance Guide','Next: learn money from zero'],
  'market-update.html':['gold-rate.html','Gold Rate','Next: live gold and silver rates'],
  'gold-rate.html':['currency-converter.html','Currency Converter','Next: dollar to rupee, live'],
  'currency-converter.html':['quiz.html',"Today's Money Quiz",'Next: 5 sawal, kitna jaante ho?'],
  'bmi-calculator.html':['healthcare.html','Healthcare','Next: sehat ki sahi jaankari'],
  'age-calculator.html':['rashifal.html','Daily Rashifal','Next: aaj ka rashifal dekho'],
  'home-cost-calculator.html':['realestate.html','Real Estate','Next: plot aur kagaz ki samajh'],
  'quiz.html':['share-market-basics.html','Share Market Basics','Next: zero se seekho'],
  'rashifal.html':['cricket.html','Cricket Corner','Next: match ka maza'],
  'cricket.html':['products.html','Daily Deals','Next: aaj ki best deal'],
  'disclaimer.html':['insights.html','Insights & Guides','Honest learning, no false claims'],
  'about.html':['contact.html','Contact AK Ventures','Reach us directly — email or Instagram'],
  'contact.html':['collaboration.html','Collaborate','Partnerships, sponsorships and business']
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
  if(sticky){ var showSticky=(p>0.18 && p<0.93); sticky.classList.toggle('show',showSticky); document.body.classList.toggle('ak-has-sticky',showSticky); }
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
  ['market-update.html','Daily Market Update','Live NIFTY, SENSEX, BANK NIFTY charts and what to watch today. Education only.','market update aaj bazaar nifty sensex live chart share'],
  ['daily.html','Daily Update','Live market and gold, today\'s best deal, free tools and one money tip that changes every day.','daily update aaj roz today tip deal gold market'],
  ['gold-rate.html','Gold Rate & Calculator','Live gold and silver, 22K/24K rates, tola and jewellery price calculator.','gold rate sona chandi 22k 24k tola gram daam'],
  ['currency-converter.html','Currency Converter','Dollar to rupee and world currencies, live forex rates.','dollar rupee currency converter usd inr euro pound dirham'],
  ['bmi-calculator.html','BMI Calculator','Height and weight se BMI — sehat ka simple hisaab.','bmi calculator wazan height sehat motapa weight'],
  ['age-calculator.html','Age Calculator','Date of birth se exact umar, agla birthday countdown.','age calculator umar janm tithi birthday'],
  ['home-cost-calculator.html','Home Construction Cost Calculator','Ghar banane ki andaza laagat — plot size, floors, quality.','ghar banane ki laagat cost makan construction plot'],
  ['quiz.html',"Today's Money Quiz",'Roz 5 sawal share market aur paise par — jawab ke saath samjhaya.','quiz sawal paisa share market game khel'],
  ['rashifal.html','Daily Rashifal','Roz ka rashifal, 12 rashi — manoranjan ke liye.','rashifal horoscope rashi aaj ka bhavishya'],
  ['cricket.html','Cricket Corner','Matches kahan dekhe, formats, points table aur NRR calculator.','cricket match score ipl points table nrr'],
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
  ['lucky-draw.html','AK Lucky Draw — Surprise Inaam','Free entry lucky draw with a surprise prize. Register, get your lucky code — entry closes 31 December night, the secret opens on 1 January 2027.','lucky draw inaam jeeto free code surprise raaz suspense kismat'],
  ['ebook.html','Meesho Seller Guide Ebook — ₹99','Our own ebook: seller account, MRP mistake, shipping maths, first order. PDF after payment.','ebook book kitab meesho seller guide pdf kharido buy'],
  ['meesho-profit-calculator.html','Meesho Seller Profit Calculator','Free tool: seller profit, margin, break-even price, return loss and safer selling price.','meesho profit calculator seller pricing margin break even return loss shipping munafa'],
  ['meesho-seller-guide.html','How to Become a Meesho Seller — Complete Guide','Seller account, listing, MRP cap, shipping and return maths, pack strategy, QC, first order.','meesho seller dukaan bechna listing mrp shipping return pack qc'],
  ['online-earning-guide.html','Online Earning Guide','Starting from a small town, with just a phone.','online kamai phone se paisa ghar baithe'],
  ['small-town-business-guide.html','Small-Town Business Guide','How a local shop really makes money: rent maths, wholesale, margin, records, credit.','dukaan business chhota sheher shop kirana wholesale munafa hisaab udhaar kiraya'],
  ['insights.html','Insights & Guides','Practical notes on finance, earning and life.','seekho guide tips gyaan'],
  ['insights-deep-guide.html','Insights Guide','Learn one skill at a time — complete guide.','skill seekho aadat guide'],
  ['collaboration.html','Collaborate / Partnerships','Work with AK Ventures — enquiry form.','partnership kaam enquiry sampark business'],
  ['partnerships-deep-guide.html','Partnerships Guide','Working together, written agreements, trust, fraud protection.','partnership samjhota business guide'],
  ['foundation.html','AK Foundation','Future initiative: education, healthcare, community.','foundation seva madad samaj'],
  ['foundation-deep-guide.html','AK Foundation Guide','How social service begins — education, health, charity safety.','foundation seva daan guide'],
  ['about.html','About AK Ventures','Our mission, founder Alfaj AK, divisions and honest operating principles.','about alfaj ak founder mission story ak ventures who'],
  ['contact.html','Contact AK Ventures','Send us a message directly, official Instagram handles, email and anti-fraud notice.','contact email instagram dm message support help sampark'],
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

/* ===== Lucky Draw urgency: days left till entry closes (31 Dec night IST) ===== */
window.AK_LD_LEFT=function(hi){
 var diff=new Date('2027-01-01T00:00:00+05:30').getTime()-Date.now();
 if(diff<=0) return hi?'Entry band ho chuki hai — jeetne wala code 1 January 2027 ko khulega.':'Entry is now closed — the winning code opens on 1 January 2027.';
 var d=Math.floor(diff/86400000),h=Math.floor(diff%86400000/3600000),m=Math.floor(diff%3600000/60000);
 if(hi){
   var t=d>0?('Sirf '+d+' din aur '+h+' ghante baaki hain'):('Sirf '+h+' ghante aur '+m+' minute baaki hain');
   return '⏳ '+t+' — entry 31 December ki raat band ho jayegi. Apna lucky code abhi banao, baad me mauka nahi milega!';
 }
 var t2=d>0?('Only '+d+(d===1?' day':' days')+' and '+h+(h===1?' hour':' hours')+' left'):('Only '+h+(h===1?' hour':' hours')+' and '+m+' minutes left');
 return '⏳ '+t2+' — entry closes on 31 December night. Make your lucky code now; after that, the chance is gone.';
};
(function(){
 function fill(){document.querySelectorAll('[data-ld-left]').forEach(function(el){el.textContent=window.AK_LD_LEFT(false);});}
 fill(); setInterval(fill,60000);
})();

/* ===== AK Assistant chatbot — website knowledge, Hindi + English ===== */
(function(){
var KB=[
{k:['lucky draw','luckydraw','draw','entry','register','registration','code','jeet','winner','inaam','prize','surprise','लकी','ड्रॉ','इनाम','कोड','एंट्री'],
 en:"The AK Lucky Draw entry is completely free. Open the Lucky Draw page, write your name and Instagram username, and you will get your own lucky code. Take a screenshot and keep it safe. The winning code will be announced on the same page on 1 January 2027, and the prize is a surprise — the secret opens that day. The winner can claim it by DM on Instagram @alfaj__ak. Hurry — entry closes on 31 December night, so make your code now; after that, the chance is gone.",
 hi:"AK Lucky Draw ki entry bilkul free hai. Lucky Draw page kholo, apna naam aur Instagram username likho, tumhe apna lucky code milega. Screenshot leke safe rakho. Jeetne wala code 1 January 2027 ko usi page par aayega, aur inaam surprise hai — raaz usi din khulega. Winner Instagram @alfaj__ak par DM karke inaam le sakta hai. Jaldi karo — entry 31 December ki raat band ho jayegi, apna code abhi banao, baad me mauka nahi milega.",
 l:'Open Lucky Draw',u:'lucky-draw.html'},
{k:['daily','aaj','today','roz','update','tip','आज','रोज'],
 en:"The Daily Update page is your one page for today: today's date, live market and gold-silver rates, a money tip that changes every day, today's best deal, the Lucky Draw card, calculators and the ebook. Come back daily — something useful is always there.",
 hi:"Daily Update page tumhara aaj ka ek page hai: aaj ki tareekh, live market aur sona-chandi ke rate, roz badalne wali money tip, aaj ki best deal, Lucky Draw card, calculators aur ebook. Roz aao — kuch na kuch kaam ka hamesha milega.",
 l:'Open Daily Update',u:'daily.html'},
{k:['deal','deals','offer','discount','sasta','shopping','shop','buy','kharid','product','meesho shop','डील','ऑफर','खरीद'],
 en:"Today's best deals are on the Daily Deals page, and our own Meesho shop products are on the Shopping page with their original links. Please check the price on the product page before buying — prices can change. Deals marked #Ad may earn us a commission, at no extra cost to you.",
 hi:"Aaj ki best deals Daily Deals page par hain, aur hamari apni Meesho shop ke products Shopping page par original link ke saath hain. Kharidne se pehle product page par price check kar lena — price badal sakta hai. #Ad wali deal se hume commission mil sakta hai, tumhe kuch extra nahi dena padta.",
 l:'See Today\'s Deals',u:'products.html'},
{k:['ebook','book','pdf','guide book','seller guide','किताब','ईबुक'],
 en:"Our Meesho Seller Guide ebook is ₹99 — 12 pages in simple Hinglish, based on real selling experience: listing, pricing, shipping and return maths, and common mistakes. The preview on the ebook page is locked. To buy, DM us on Instagram @ak.ventures__; after payment is confirmed, the PDF is sent to you. No earning is guaranteed — it is a guide, not a promise.",
 hi:"Hamari Meesho Seller Guide ebook ₹99 ki hai — 12 page, simple Hinglish me, asal selling experience par: listing, pricing, shipping-return ka hisaab aur aam galtiyaan. Ebook page par preview locked hai. Kharidne ke liye Instagram @ak.ventures__ par DM karo; payment confirm hone ke baad PDF bhej di jayegi. Earning ki koi guarantee nahi hai — ye guide hai, waada nahi.",
 l:'Open Ebook Page',u:'ebook.html'},
{k:['sip','calculator','calculate','hisaab','hisab','कैलकुलेटर'],
 en:"We have free calculators: SIP, EMI, FD, Lumpsum, Home Cost, BMI and Age, plus Gold Rate and Currency Converter. Open the SIP Calculator to see how monthly investing can grow over time. These are education tools — returns are not guaranteed.",
 hi:"Hamare paas free calculators hain: SIP, EMI, FD, Lumpsum, Home Cost, BMI aur Age, saath me Gold Rate aur Currency Converter. SIP Calculator kholo aur dekho har mahine invest karne se paisa samay ke saath kaise badh sakta hai. Ye seekhne ke tool hain — return ki guarantee nahi hoti.",
 l:'Open SIP Calculator',u:'sip-calculator.html'},
{k:['emi','loan','fd','fixed deposit','lumpsum','ब्याज','लोन'],
 en:"Use the EMI Calculator to check a loan's monthly payment, the FD Calculator for fixed deposit maturity, and the Lumpsum Calculator for one-time investing. All are free and instant.",
 hi:"Loan ki monthly kist dekhne ke liye EMI Calculator, fixed deposit ke liye FD Calculator, aur ek baar invest karne ke liye Lumpsum Calculator use karo. Sab free hain aur turant jawab dete hain.",
 l:'Open EMI Calculator',u:'emi-calculator.html'},
{k:['gold','sona','silver','chandi','rate','सोना','चांदी','भाव'],
 en:"Today's gold and silver rates are on the Gold Rate page and also on the Daily Update page, with live market cards. Rates change through the day, so check before buying or selling.",
 hi:"Aaj ke sona-chandi ke rate Gold Rate page par hain, aur Daily Update page par bhi live market card ke saath. Rate din bhar badalte rehte hain, isliye kharidne-bechne se pehle check kar lena.",
 l:'Check Gold Rate',u:'gold-rate.html'},
{k:['market','nifty','sensex','share','stock','trading','chart','शेयर','बाजार'],
 en:"Live NIFTY, SENSEX, gold and silver cards are on the Daily Update and Market Update pages. We share market education only — no buy or sell tips, and no one can surely predict the market. Please do not trade with money you cannot afford to lose.",
 hi:"Live NIFTY, SENSEX, sona aur chandi ke card Daily Update aur Market Update page par hain. Hum sirf market ki jaankaari aur seekh dete hain — kharidne-bechne ki tip nahi, aur market ka koi pakka andaza nahi laga sakta. Jo paisa khone ki taakat na ho, usse trading mat karo.",
 l:'Open Market Update',u:'market-update.html'},
{k:['meesho','seller','bechna','sell','online earning','earn','kamai','paisa kama','पैसा','कमाई','मिशो'],
 en:"To earn with Meesho, read our free Meesho Earning Guide and the Meesho Seller Guide on the website. They explain affiliate earning and seller listing step by step, with real costs. Earning takes time and effort — anyone promising quick guaranteed money is usually a fraud.",
 hi:"Meesho se kamane ke liye website par hamari free Meesho Earning Guide aur Meesho Seller Guide padho. Unme affiliate earning aur seller listing step by step samjhaya hai, asal kharche ke saath. Kamai me samay aur mehnat lagti hai — jo jaldi pakke paise ka waada kare, wo aksar fraud hota hai.",
 l:'Read Meesho Guide',u:'meesho-earning-guide.html'},
{k:['finance','paisa','money','invest','bachat','saving','budget','वित्त','बचत'],
 en:"The Finance section explains money basics in simple words: saving, SIP, budgeting and market education. Start with the Finance Deep Guide and the SIP Calculator. This is education, not investment advice.",
 hi:"Finance section me paise ki basic baatein simple shabdon me samjhayi hain: bachat, SIP, budget aur market ki seekh. Finance Deep Guide aur SIP Calculator se shuru karo. Ye jaankaari hai, investment advice nahi.",
 l:'Open Finance',u:'finance.html'},
{k:['health','healthcare','doctor','bimari','dawai','medicine','bmi','सेहत','डॉक्टर'],
 en:"The Healthcare section shares general health awareness, and the BMI Calculator helps you check your body mass index. We do not sell medicine and make no cure claims — for any illness, please see a doctor first.",
 hi:"Healthcare section me aam sehat ki jaankaari hai, aur BMI Calculator se tum apna body mass index check kar sakte ho. Hum dawai nahi bechte aur ilaaj ka koi daava nahi karte — bimari ho to pehle doctor ko dikhao.",
 l:'Open Healthcare',u:'healthcare.html'},
{k:['real estate','property','ghar','plot','home cost','makaan','प्रॉपर्टी','घर'],
 en:"The Real Estate section explains property basics, and the Home Cost Calculator estimates the cost of building a home. Please verify documents and take local expert advice before any property decision.",
 hi:"Real Estate section me property ki basic jaankaari hai, aur Home Cost Calculator ghar banane ka andaza kharcha batata hai. Koi bhi property faisla lene se pehle kagaz check karo aur local expert ki raay lo.",
 l:'Open Real Estate',u:'realestate.html'},
{k:['foundation','donation','charity','help','madad','फाउंडेशन'],
 en:"AK Foundation is in the planning stage — a future step to help people through AK Ventures. We are not taking any donations right now. Anyone asking money in its name is not us.",
 hi:"AK Foundation abhi plan stage me hai — aage chal kar AK Ventures ke through logon ki madad ka kadam. Abhi hum koi donation nahi le rahe. Iske naam par koi paisa maange to wo hum nahi hain.",
 l:'About AK Foundation',u:'foundation.html'},
{k:['partnership','partner','collaborate','collaboration','brand','business','साझेदारी'],
 en:"For partnerships and collaboration, open the Collaborate page and send the enquiry form, or DM us on Instagram @alfaj__ak. Tell us clearly what you offer and what you expect.",
 hi:"Partnership aur collaboration ke liye Collaborate page kholo aur enquiry form bhejo, ya Instagram @alfaj__ak par DM karo. Saaf batao tum kya dete ho aur kya chahte ho.",
 l:'Open Collaborate',u:'collaboration.html'},
{k:['founder','owner','alfaj','who','kaun','malik','संस्थापक','कौन'],
 en:"AK Ventures was founded by Alfaj AK. The brand works across Finance, Healthcare, Real Estate, Partnerships, Daily Deals and Shopping.",
 hi:"AK Ventures ke founder Alfaj AK hain. Brand Finance, Healthcare, Real Estate, Partnerships, Daily Deals aur Shopping me kaam karta hai.",
 l:'Open Daily Update',u:'daily.html'},
{k:['contact','instagram','email','dm','baat','sampark','number','phone','whatsapp','संपर्क'],
 en:"You can contact us on Instagram @alfaj__ak or @ak.ventures__, and by the email given in the website footer. We do not share a phone or WhatsApp number publicly — please use Instagram DM.",
 hi:"Tum humse Instagram @alfaj__ak ya @ak.ventures__ par baat kar sakte ho, aur website ke footer me diye email par bhi. Hum phone ya WhatsApp number public nahi karte — Instagram DM use karo.",
 l:'Instagram @alfaj__ak',u:'https://www.instagram.com/alfaj__ak'},
{k:['quiz','rashifal','cricket','age','currency','dollar','tool','tools','क्विज','क्रिकेट'],
 en:"Our free daily tools include Money Quiz, Rashifal (for entertainment), Cricket page, Age Calculator and Currency Converter. Open the Daily Update page to reach them all quickly.",
 hi:"Hamare free daily tools me Money Quiz, Rashifal (manoranjan ke liye), Cricket page, Age Calculator aur Currency Converter hain. Daily Update page kholo, wahan se sab par turant ja sakte ho.",
 l:'Open Daily Tools',u:'daily.html'},
{k:['guide','article','padhna','seekhna','blog','insights','गाइड'],
 en:"Our guides explain share market basics, Meesho earning and online earning in detail, and a new large article is added every week. Start from the Insights page.",
 hi:"Hamari guides share market basics, Meesho earning aur online earning ko detail me samjhati hain, aur har hafte ek naya bada article judta hai. Insights page se shuru karo.",
 l:'Read Guides',u:'insights.html'},
{k:['hello','hi','hey','namaste','namaskar','salaam','नमस्ते','हैलो'],
 en:"Hello! I am AK Assistant. Ask me anything about this website — Lucky Draw, deals, ebook, calculators, gold rate, market or guides. I can answer in English and Hindi.",
 hi:"Namaste! Main AK Assistant hu. Website ke baare me kuch bhi poochho — Lucky Draw, deals, ebook, calculators, gold rate, market ya guides. Main Hindi aur English dono me jawab de sakta hu.",
 l:'Open Daily Update',u:'daily.html'},
{k:['thank','shukriya','dhanyavaad','धन्यवाद','शुक्रिया'],
 en:"You are welcome! Come back daily to the Daily Update page — and do not forget your free Lucky Draw entry.",
 hi:"Koi baat nahi! Roz Daily Update page par aate raho — aur apni free Lucky Draw entry mat bhoolna.",
 l:'Open Daily Update',u:'daily.html'}
];
function isHindi(q){return /[\u0900-\u097F]/.test(q)||/\b(kya|kaise|kahan|kab|kyun|hai|hain|mujhe|mera|meri|tum|aap|chahiye|batao|karu|karna|hoga|milega|aaj|roz|paisa|kamai|bechna|kharid|sasta|sona|chandi|ghar|madad|baat|kaun|shukriya|namaste)\b/i.test(q);}
function answer(q){
 var s=(' '+q.toLowerCase()+' '),best=null,score=0;
 KB.forEach(function(e){var sc=0;e.k.forEach(function(k){if(s.indexOf(k)>-1)sc+=k.length>4?3:2;});if(sc>score){score=sc;best=e;}});
 var hi=isHindi(q);
 if(!best||score===0){
  return {text:hi?"Maaf karo, ye sawal main samajh nahi paya. Tum Lucky Draw, deals, ebook, calculators, gold rate, market ya guides ke baare me poochh sakte ho. Zyada madad ke liye Instagram @alfaj__ak par DM karo."
   :"Sorry, I could not understand that. You can ask me about the Lucky Draw, deals, ebook, calculators, gold rate, market or guides. For more help, DM us on Instagram @alfaj__ak.",
   label:'Instagram @alfaj__ak',url:'https://www.instagram.com/alfaj__ak'};
 }
 var txt=hi?best.hi:best.en;
 if(best.u==='lucky-draw.html'&&window.AK_LD_LEFT)txt+=' '+window.AK_LD_LEFT(hi);
 return {text:txt,label:best.l,url:best.u};
}
window.__akAssistantAnswer=answer;
function init(){
 if(document.getElementById('ak-chat-btn'))return;
 var css=document.createElement('style');
 css.textContent=
 "#ak-chat-btn{position:fixed;right:16px;bottom:16px;z-index:9999;border:1px solid var(--gold,#d4af37);background:var(--card,#17130c);color:var(--text,#f5ead2);border-radius:999px;padding:12px 18px;font:600 15px system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.35);cursor:pointer}"+
 "#ak-chat{position:fixed;right:16px;bottom:76px;z-index:9999;width:min(380px,calc(100vw - 24px));height:min(560px,78vh);display:none;flex-direction:column;background:var(--card,#17130c);color:var(--text,#f5ead2);border:1px solid var(--gold,#d4af37);border-radius:18px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.45);font-family:system-ui,sans-serif}"+
 "#ak-chat.open{display:flex}"+
 ".ak-head{padding:14px 16px;border-bottom:1px solid var(--line,#3a2f1c);display:flex;justify-content:space-between;align-items:center}"+
 ".ak-head b{font-size:17px}.ak-head small{display:block;color:var(--muted,#b8a888);font-weight:400}"+
 ".ak-x{background:none;border:0;color:inherit;font-size:22px;cursor:pointer}"+
 "#ak-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}"+
 ".ak-m{max-width:86%;padding:10px 13px;border-radius:14px;line-height:1.45;font-size:14.5px;white-space:pre-wrap}"+
 ".ak-bot{align-self:flex-start;background:rgba(212,175,55,.13);border:1px solid var(--line,#3a2f1c)}"+
 ".ak-me{align-self:flex-end;background:var(--gold,#d4af37);color:#1a1408}"+
 ".ak-link{display:inline-block;margin-top:9px;padding:8px 13px;border-radius:999px;background:var(--gold,#d4af37);color:#1a1408!important;text-decoration:none;font-weight:700;font-size:13.5px}"+
 "#ak-quick{display:flex;gap:7px;flex-wrap:wrap;padding:0 14px 10px}"+
 "#ak-quick button{border:1px solid var(--gold,#d4af37);background:transparent;color:inherit;border-radius:999px;padding:7px 12px;cursor:pointer;font-size:13px}"+
 ".ak-row{display:flex;gap:8px;padding:12px;border-top:1px solid var(--line,#3a2f1c)}"+
 "#ak-in{flex:1;min-width:0;padding:11px 13px;border-radius:999px;border:1px solid var(--line,#3a2f1c);background:var(--bg,#100d08);color:inherit;font-size:15px}"+
 "#ak-send{border:0;border-radius:999px;padding:0 18px;background:var(--gold,#d4af37);color:#1a1408;font-weight:700;cursor:pointer}";
 document.head.appendChild(css);
 var btn=document.createElement('button');btn.id='ak-chat-btn';btn.type='button';btn.textContent='💬 AK Assistant';
 var box=document.createElement('div');box.id='ak-chat';box.setAttribute('role','dialog');box.setAttribute('aria-label','AK Assistant chat');
 box.innerHTML='<div class="ak-head"><div><b>AK Assistant</b><small>Hindi • English — website ki har jaankaari</small></div><button class="ak-x" type="button" aria-label="Close">×</button></div>'+
 '<div id="ak-msgs"></div><div id="ak-quick"></div>'+
 '<div class="ak-row"><input id="ak-in" type="text" placeholder="Sawal likho / Ask a question..." autocomplete="off"><button id="ak-send" type="button">Send</button></div>';
 document.body.appendChild(btn);document.body.appendChild(box);
 var msgs=box.querySelector('#ak-msgs'),input=box.querySelector('#ak-in'),quick=box.querySelector('#ak-quick'),greeted=false;
 function add(text,me,link){
  var d=document.createElement('div');d.className='ak-m '+(me?'ak-me':'ak-bot');d.textContent=text;
  if(link&&link.url){var a=document.createElement('a');a.className='ak-link';a.href=link.url;a.textContent=link.label+' →';
   if(/^https?:/.test(link.url)){a.target='_blank';a.rel='noopener';}
   d.appendChild(document.createElement('br'));d.appendChild(a);}
  msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;
 }
 function ask(q){
  q=(q||'').trim();if(!q)return;
  add(q,true);input.value='';
  setTimeout(function(){var r=answer(q);add(r.text,false,r);},250);
 }
 ['Lucky Draw entry kaise karu?','Aaj ki best deal','Ebook kaise milegi?','Calculators','Gold rate aaj ka'].forEach(function(q){
  var b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=function(){ask(q);};quick.appendChild(b);
 });
 btn.onclick=function(){
  box.classList.toggle('open');
  if(box.classList.contains('open')){
   if(!greeted){greeted=true;add('Namaste! Main AK Assistant hu. Website ke baare me kuch bhi poochho — Lucky Draw, deals, ebook, calculators, gold rate ya market. Hindi aur English dono chalegi.',false);}
   input.focus();
  }
 };
 box.querySelector('.ak-x').onclick=function(){box.classList.remove('open');};
 box.querySelector('#ak-send').onclick=function(){ask(input.value);};
 input.addEventListener('keydown',function(e){if(e.key==='Enter')ask(input.value);});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* ===== Global Referral Capture (?ref=AK-XXXXXX) + PWA Setup ===== */
(function(){
 // 1. Capture referral code on any landing page so it survives navigation to login.html
 try{
  var rawRef=new URLSearchParams(location.search).get('ref');
  if(rawRef){
   var cleanRef=rawRef.trim().toUpperCase();
   if(/^AK-[A-Z0-9]{6}$/.test(cleanRef)) localStorage.setItem('ak-ref',cleanRef);
  }
 }catch(e){}

 // 2. Ensure PWA manifest, theme-color, and apple-touch-icon are present on every page
 function ensureHeadTag(selector,tagName,attrs){
  if(document.head&&!document.head.querySelector(selector)){
   var el=document.createElement(tagName);
   Object.keys(attrs).forEach(function(k){el.setAttribute(k,attrs[k]);});
   document.head.appendChild(el);
  }
 }
 ensureHeadTag('link[rel="manifest"]','link',{rel:'manifest',href:'manifest.json'});
 ensureHeadTag('meta[name="theme-color"]','meta',{name:'theme-color',content:'#d4af37'});
 ensureHeadTag('link[rel="apple-touch-icon"]','link',{rel:'apple-touch-icon',href:'icons/icon-192.png'});

 // 3. Register lightweight service worker (HTTPS or localhost only)
 var isSecure=location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1';
 if(isSecure&&'serviceWorker' in navigator){
  window.addEventListener('load',function(){
   navigator.serviceWorker.register('./sw.js').catch(function(){});
  });
 }

 // 4. Compact, dismissible "Install AK Ventures App" banner on beforeinstallprompt
 var deferredPrompt=null;
 var banner=null;
 function isStandalone(){
  return (window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||window.navigator.standalone===true;
 }
 function dismissed(){
  try{return localStorage.getItem('ak-pwa-dismissed')==='1';}catch(e){return false;}
 }
 function removeBanner(){
  if(banner){banner.remove();banner=null;}
 }
 function showBanner(){
  if(banner||!deferredPrompt||isStandalone()||dismissed()||!document.body)return;
  banner=document.createElement('div');
  banner.className='ak-pwa-banner notranslate';
  banner.setAttribute('role','region');
  banner.setAttribute('aria-label','Install AK Ventures app');
  banner.innerHTML='<img src="icons/icon-192.png" alt="AK Ventures icon">'+
   '<div class="ak-pwa-text"><b>Install AK Ventures</b><span>Quick access to deals, quiz &amp; tools</span></div>'+
   '<button type="button" class="ak-pwa-install">Install</button>'+
   '<button type="button" class="ak-pwa-close" aria-label="Dismiss install banner">×</button>';
  document.body.appendChild(banner);
  banner.querySelector('.ak-pwa-install').addEventListener('click',async function(){
   if(!deferredPrompt)return;
   var p=deferredPrompt;deferredPrompt=null;
   try{p.prompt();await p.userChoice;}catch(e){}
   removeBanner();
  });
  banner.querySelector('.ak-pwa-close').addEventListener('click',function(){
   try{localStorage.setItem('ak-pwa-dismissed','1');}catch(e){}
   removeBanner();
  });
 }
 window.addEventListener('beforeinstallprompt',function(e){
  e.preventDefault();
  deferredPrompt=e;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',showBanner);
  else showBanner();
 });
 window.addEventListener('appinstalled',function(){
  deferredPrompt=null;
  removeBanner();
 });
})();

