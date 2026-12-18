export class TweenBank{
 constructor(){this.items=[];this.last=performance.now();}
 add(from,to,duration,update,done=()=>{},ease=t=>1-Math.pow(1-t,3)){this.items.push({from,to,duration,update,done,ease,start:performance.now()});}
 tick(now=performance.now()){this.items=this.items.filter(t=>{const p=Math.min(1,(now-t.start)/t.duration),v=t.from+(t.to-t.from)*t.ease(p);t.update(v);if(p>=1){t.done();return false;}return true;});this.last=now;return this.items.length>0;}
}
export function animateCardSlideAndSnap(bank,card,from,to,redraw){bank.add(0,1,360,t=>{card.motion={x:from.x+(to.x-from.x)*t,y:from.y+(to.y-from.y)*t,scale:.82+.18*t,rotation:(from.rotation||0)*(1-t)};redraw();},()=>{card.motion=null;redraw();});}
export function animateDealArc(bank,items,redraw){items.forEach((item,i)=>bank.add(0,1,420+i*65,t=>{item.deal=t;redraw();}));}
export function animateFlip(bank,item,redraw){bank.add(0,1,260,t=>{item.flip=t;redraw();});}
export function animateFloatingNumber(bank,particle,redraw){bank.add(0,1,850,t=>{particle.alpha=1-t;particle.y-=.28;redraw();});}
export function triggerVictoryFlourish(bank,particles,redraw){for(let i=0;i<44;i++){const p={x:500+(i*73)%280,y:240+(i*37)%180,vx:Math.sin(i*2.2)*1.4,vy:-1.5-(i%5)*.35,life:1,color:['#f3c96c','#fff0bd','#5ed39a','#ef695b'][i%4]};particles.push(p);bank.add(0,1,1100+(i%5)*100,t=>{p.x+=p.vx;p.y+=p.vy;p.life=1-t;redraw();},()=>{const n=particles.indexOf(p);if(n>=0)particles.splice(n,1);});}}
export function animateImpactArc(bank,redraw){bank.add(0,1,500,()=>redraw());}
