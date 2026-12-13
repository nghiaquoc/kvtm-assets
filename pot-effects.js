// KVTM light effects: never translate, rotate, or scale pot sprites.
const colors=["#b56f46","#b7763c","#b0bfce","#efb340","#a760f3","#52bdfa","#ee4966","#25d6c4","#f4cc6c","#2e84e9","#86d8fa","#ff823d"];
const randomGenerator=seed=>{let x=seed>>>0;return()=>{x=(1664525*x+1013904223)>>>0;return x/4294967296}};
export function mountPotEffect(canvas,id,source,{stars=1}={}){
 id=Number(id);if(id<1||id>12)throw Error('Pot ID 1-12 required');
 const ctx=canvas.getContext('2d'),ratio=Math.min(window.devicePixelRatio||1,2),W=320,H=320;
 canvas.width=W*ratio;canvas.height=H*ratio;canvas.style.width='100%';canvas.style.aspectRatio='1';
 let frame=0,disposed=false;const img=new Image(),rand=randomGenerator(id*98317);
 const particles=Array.from({length:8+Math.max(0,id-5)*5},()=>({x:rand(),y:rand(),r:1+2*rand(),phase:rand()*6.283}));
 const rgb=colors[id-1].slice(1).match(/../g).map(h=>parseInt(h,16));
 const color=a=>'rgba('+rgb.join(',')+','+Math.max(0,Math.min(1,a))+')';
 const draw=(ms=0)=>{
  if(disposed)return;ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,W,H);
  if(img.complete&&img.naturalWidth){const scale=Math.min(290/img.naturalWidth,290/img.naturalHeight);const w=img.naturalWidth*scale,h=img.naturalHeight*scale;ctx.drawImage(img,(W-w)/2,(H-h)/2,w,h)}
  if(id<=4)return;
  const t=ms/1000,power=(id-4)/8,pulse=.7+.3*Math.sin(t*(1.3+id*.06));
  ctx.save();ctx.globalCompositeOperation='screen';
  const glow=ctx.createRadialGradient(160,205,12,160,205,145);glow.addColorStop(0,color(.15*power*pulse));glow.addColorStop(.62,color(.07*power*pulse));glow.addColorStop(1,color(0));ctx.fillStyle=glow;ctx.fillRect(0,0,320,320);
  for(const [i,p] of particles.entries()){const x=160+Math.sin(p.phase+t*(.2+id*.02))*(45+100*p.x),y=270-((p.y*225+t*(10+id*2))%225),alpha=(.08+.35*(.5+.5*Math.sin(t*2+p.phase)))*power;ctx.fillStyle=color(alpha);ctx.beginPath();ctx.arc(x,y,p.r*(id>=10?1.5:1),0,Math.PI*2);ctx.fill();
   if(i%Math.max(2,14-id)===0){ctx.strokeStyle=color(alpha*2);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-4,y);ctx.lineTo(x+4,y);ctx.moveTo(x,y-4);ctx.lineTo(x,y+4);ctx.stroke()}}
  if(id>=9){ctx.strokeStyle=color(.22*power*pulse);ctx.lineWidth=id>=11?3:1.5;ctx.beginPath();ctx.ellipse(160,271,95,12,0,0,Math.PI*2);ctx.stroke()}
  if(id===11){ctx.strokeStyle=color(.18*pulse);ctx.beginPath();ctx.arc(160,175,112,t*.2,t*.2+Math.PI);ctx.stroke()}
  if(id===12){for(let i=0;i<10;i++){const x=(i%2?276:44)+Math.sin(t*2+i)*11,y=270-((t*(24+i)+i*31)%200);ctx.fillStyle=color(.25+.2*pulse);ctx.beginPath();ctx.arc(x,y,2+i%3,0,Math.PI*2);ctx.fill()}}
  ctx.restore();if(!document.hidden&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)frame=requestAnimationFrame(draw);
 };
 const restart=()=>{cancelAnimationFrame(frame);draw(performance.now())};
 const visibility=()=>{if(!document.hidden&&!disposed)restart()};
 document.addEventListener('visibilitychange',visibility);img.onload=restart;img.onerror=()=>console.warn('Missing pot sprite',source);img.src=source;if(img.complete&&img.naturalWidth)restart();
 return {dispose(){disposed=true;cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',visibility)},setStars(value){stars=Math.max(1,Math.min(10,Number(value)||1))}};
}