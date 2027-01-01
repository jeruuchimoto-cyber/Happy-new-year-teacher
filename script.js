const MAX=10;
const LINES=["Hehe, nope! 😏","Too slow!","Are you sure about that?","Try harder 😂","You can't catch me!","Halfway there...","Just click Yes already 🥺","Uno is a great grade, you know?","One more time...","Okay okay... 😅"];
const yes=document.getElementById('yes'),no=document.getElementById('no'),btns=document.getElementById('btns');
const msg=document.getElementById('msg'),tries=document.getElementById('tries');
let count=0,last=0,both=false;

function overlap(a,b,pad){return !(a.right+pad<b.left||a.left-pad>b.right||a.bottom+pad<b.top||a.top-pad>b.bottom)}
function viewport(){
  const vv=window.visualViewport;
  return {w:document.documentElement.clientWidth,h:Math.min(innerHeight,vv?vv.height:innerHeight,document.documentElement.clientHeight||innerHeight)};
}
function moveNo(){
  /* the card uses backdrop-filter, which would make "fixed" relative to the card, so move the button to <body> */
  if(no.parentElement!==document.body){
    const r=no.getBoundingClientRect();
    document.body.appendChild(no);
    no.classList.add('runner');
    no.style.left=r.left+'px';no.style.top=r.top+'px';
    void no.offsetWidth;
  }
  const v=viewport(),w=no.offsetWidth,h=no.offsetHeight,m=14,yr=yes.getBoundingClientRect();
  const minX=m,minY=m,maxX=Math.max(v.w-w-m,minX),maxY=Math.max(v.h-h-m,minY);
  let x,y,n=0;
  do{
    x=minX+Math.random()*(maxX-minX);y=minY+Math.random()*(maxY-minY);n++;
  }while(n<40&&overlap({left:x,top:y,right:x+w,bottom:y+h},yr,20));
  no.style.left=Math.round(x)+'px';no.style.top=Math.round(y)+'px';
}
addEventListener('resize',()=>{
  if(no.parentElement===document.body&&!both){
    const v=viewport(),r=no.getBoundingClientRect();
    no.style.left=Math.min(Math.max(14,r.left),Math.max(14,v.w-r.width-14))+'px';
    no.style.top=Math.min(Math.max(14,r.top),Math.max(14,v.h-r.height-14))+'px';
  }
});
function attempt(){
  if(both)return;
  const now=Date.now();
  if(now-last<300){moveNo();return}
  last=now;count++;
  moveNo();
  msg.textContent=LINES[Math.min(count,MAX)-1];
  tries.hidden=false;tries.textContent='No attempts: '+count+' / '+MAX;
  if(count>=MAX)setTimeout(bothYes,500);
}
function bothYes(){
  both=true;
  no.classList.remove('runner');no.style.left=no.style.top='';
  btns.appendChild(no);
  no.classList.add('final');no.textContent='Yes';
  msg.textContent='Fine! Both buttons say Yes now 😄';
  tries.hidden=true;
}
no.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')attempt()});
no.addEventListener('pointerdown',e=>{if(!both){e.preventDefault();attempt()}});
no.addEventListener('click',e=>{if(both)celebrate();else if(e.detail===0)attempt()});
yes.addEventListener('click',celebrate);

/* celebration */
const cv=document.getElementById('fx'),cx=cv.getContext('2d');
let P=[];
function size(){const d=devicePixelRatio||1;cv.width=innerWidth*d;cv.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0)}size();addEventListener('resize',size);
function celebrate(){
  document.getElementById('ask').hidden=true;document.getElementById('done').hidden=false;
  no.hidden=true;
  const cols=['#ffd86b','#ff7eb6','#7df0c8','#a78bfa','#fff','#ff9a5a'];
  for(let i=0;i<220;i++)P.push({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*18,vy:-Math.random()*17-3,s:Math.random()*8+4,c:cols[i%6],r:Math.random()*6,vr:(Math.random()-.5)*.4});
  tick();
}
function tick(){
  cx.clearRect(0,0,innerWidth,innerHeight);
  P.forEach(p=>{p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);cx.restore()});
  P=P.filter(p=>p.y<innerHeight+20);
  if(P.length)requestAnimationFrame(tick);
}

document.getElementById('next').addEventListener('click',()=>{document.getElementById('intro').hidden=true;document.getElementById('ask').hidden=false});
