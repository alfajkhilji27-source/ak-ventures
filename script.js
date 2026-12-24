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
  'meesho-earning-guide.html':['online-earning-guide.html','Online Earning Guide','Next: starting with just a phone'],
  'online-earning-guide.html':['products.html','Daily Deals','See a live example today'],
  'privacy.html':['index.html','Back to Home','Continue exploring AK Ventures'],
  'terms.html':['index.html','Back to Home','Continue exploring AK Ventures'],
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
