// @ts-nocheck -- ported animation script; kept as plain JS for clarity.
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/** Mounts the cinematic WebGL scroll scene inside `root`. Returns a cleanup function. */
export function startCinematic(root: HTMLElement): () => void {
  gsap.registerPlugin(ScrollTrigger);
  let cleanup = () => {};
  const ctx = gsap.context(() => {



const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis=null;const raf=t=>lenis&&lenis.raf(t*1000);if(!reduce){lenis=new Lenis({lerp:.07});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(raf);gsap.ticker.lagSmoothing(0);}

const mob=innerWidth<760;
const N=mob?7000:14000;
const cv=root.querySelector('#gl');
const r=new THREE.WebGLRenderer({canvas:cv,antialias:false,alpha:false});
r.setPixelRatio(Math.min(devicePixelRatio,2));r.setClearColor(0x030405);
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.set(0,0,14);

// target shapes
const A=new Float32Array(N*3),B=new Float32Array(N*3),C=new Float32Array(N*3),D=new Float32Array(N*3),R=new Float32Array(N),H=new Float32Array(N);
const rnd=Math.random;
// A: lines of code (a diff): rows with random line lengths and indentation
const rows=22;const lens=[...Array(rows)].map((_,i)=>[i%7===6?0:0.25+rnd()*0.75,[0,1,1,2,2,1,0][i%7]]);const CW=.2,COLS=34;
const bad=9;const OX=innerWidth<760?-3.4:0.6,OY=innerWidth<760?3:0;
for(let i=0;i<N;i++){
  let row=i%rows;if(lens[row][0]===0)row=(row+1)%rows;const [len,ind]=lens[row];
  const cell=ind*2+Math.floor(rnd()*Math.max(1,len*(COLS-ind*2)));
  const x=OX+cell*CW+(rnd()-.5)*CW*.7;const y=OY+4.3-row*.41+(rnd()-.5)*.17;
  A[i*3]=x;A[i*3+1]=y;A[i*3+2]=(rnd()-.5)*.05;H[i]=row===bad?1:0;
  // B: a flowing scanning wave field
  const u=rnd()*2-1,v=rnd()*2-1;B[i*3]=u*9;B[i*3+1]=Math.sin(u*3)*1.4+v*.9;B[i*3+2]=Math.cos(v*4+u*2)*2;
  // C: a sphere shell (the gate) with a gap
  const th=rnd()*Math.PI*2,ph=Math.acos(2*rnd()-1);const rad=4.2+(rnd()<.06?rnd()*2:0);
  C[i*3]=rad*Math.sin(ph)*Math.cos(th);C[i*3+1]=rad*Math.cos(ph);C[i*3+2]=rad*Math.sin(ph)*Math.sin(th);
  // D: the pulse — an ECG line
  const t=rnd();const xx=-9+t*18;const pp=((t*2.2)%1);
  const bt=x=>{if(x<.40)return 0;if(x<.44)return -(x-.40)*8;if(x<.47)return -.32+(x-.44)*40;if(x<.51)return .88-(x-.47)*36;if(x<.54)return -.56+(x-.51)*19;if(x<.62)return Math.sin((x-.54)/.08*Math.PI)*.16;return 0};
  D[i*3]=xx;D[i*3+1]=bt(pp)*4.2+(rnd()-.5)*.1;D[i*3+2]=(rnd()-.5)*.25;
  R[i]=rnd();
}
const g=new THREE.BufferGeometry();
g.setAttribute('position',new THREE.BufferAttribute(A,3));
g.setAttribute('pB',new THREE.BufferAttribute(B,3));g.setAttribute('pC',new THREE.BufferAttribute(C,3));g.setAttribute('pD',new THREE.BufferAttribute(D,3));
g.setAttribute('rnd',new THREE.BufferAttribute(R,1));g.setAttribute('hot',new THREE.BufferAttribute(H,1));
const U={uS:{value:0},uT:{value:0},uM:{value:new THREE.Vector2()},uPx:{value:r.getPixelRatio()}};
const m=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
vertexShader:`
uniform float uS,uT,uPx;uniform vec2 uM;attribute vec3 pB,pC,pD;attribute float rnd,hot;varying float vA;varying vec3 vC;
float e(float x){return x*x*(3.-2.*x);}
void main(){
  float s=uS;vec3 p;
  float k1=e(clamp((s-rnd*.25)/0.75,0.,1.)), k2=e(clamp((s-1.-rnd*.25)/0.75,0.,1.)), k3=e(clamp((s-2.-rnd*.25)/0.75,0.,1.));
  k1=clamp(k1,0.,1.);k2=clamp(k2,0.,1.);k3=clamp(k3,0.,1.);
  vec3 b=pB; b.y+=sin(b.x*.8+uT*1.4)*.6; b.z+=cos(b.x*.5+uT)*.5;
  vec3 c=pC; float a=uT*.15; c.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*c.xz;
  vec3 d=pD; d.y*=1.+.15*sin(uT*6.);
  p=mix(position,b,k1);p=mix(p,c,k2);p=mix(p,d,k3);
  p+=vec3(sin(uT+rnd*40.),cos(uT*.8+rnd*30.),0.)*.04;
  p.xy+=uM*.35*(1.-k3);
  vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
  float hotNow=hot*(1.-k1)+hot*k3*0.;
  gl_PointSize=(2.2+rnd*2.2+hotNow*2.4)*uPx*(14./-mv.z);
  vC=mix(vec3(.82,.88,.86),vec3(.49,.95,.76),k2*.6+k3);
  vC=mix(vC,vec3(1.,.42,.35),hotNow);
  vA=.7+rnd*.3;
}`,
fragmentShader:`varying float vA;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(vC,vA*smoothstep(.5,.0,d));}`});
const pts=new THREE.Points(g,m);scene.add(pts);

function size(){r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.position.z=innerWidth<760?20:14;cam.updateProjectionMatrix();}
size();window.addEventListener('resize',size);
const onMove=e=>{gsap.to(U.uM.value,{x:(e.clientX/innerWidth-.5)*2,y:-(e.clientY/innerHeight-.5)*2,duration:1.2,ease:'power3.out'})};window.addEventListener('pointermove',onMove);

// scroll drives the morph 0..3
const total={v:0};
ScrollTrigger.create({trigger:'main',start:'top top',end:'bottom bottom',scrub:1.2,onUpdate:s=>{U.uS.value=s.progress*3.4;root.querySelector('#pg').style.width=s.progress*100+'%';}});
root.querySelectorAll('.ch').forEach(ch=>{
  ScrollTrigger.create({trigger:ch,start:'top 50%',end:'bottom 50%',onToggle:s=>{if(s.isActive)root.querySelector('#chap').textContent=ch.dataset.name}});
  const kids=ch.querySelectorAll('.mono,h1 .ln>span,h2,.big,p,.btn');
  if(ch.dataset.s==='0'){gsap.to('#shade,#ftag',{opacity:0,ease:'none',scrollTrigger:{trigger:ch,start:'top top',end:'bottom 40%',scrub:true}});gsap.to(ch.querySelector('.blk'),{opacity:0,y:-60,filter:'blur(8px)',ease:'none',scrollTrigger:{trigger:ch,start:'top top',end:'bottom 40%',scrub:true}});return;}
  const last=ch.dataset.s==='3';
  const tl=gsap.timeline({scrollTrigger:{trigger:ch,start:'top 60%',end:last?'top top':'bottom 40%',scrub:true}})
    .fromTo(kids,{opacity:0,y:60,filter:'blur(12px)'},{opacity:1,y:0,filter:'blur(0px)',stagger:.08,duration:.35,ease:'power2.out'});
  if(!last)tl.to(kids,{opacity:0,y:-40,filter:'blur(8px)',stagger:.04,duration:.25,ease:'power2.in'},'+=.35');
});
// first chapter visible at load
gsap.from('.ch[data-s="0"] h1 .ln>span',{yPercent:110,duration:1.6,ease:'expo.out',stagger:.12,delay:.2});gsap.from('.ch[data-s="0"] .mono,.ch[data-s="0"] p,.hacts',{opacity:0,y:24,duration:1.4,ease:'expo.out',stagger:.1,delay:.6});
gsap.from(U.uPx,{value:0,duration:2,ease:'power2.out'});

const clock=new THREE.Clock();
let frame=0;(function loop(){U.uT.value=clock.getElapsedTime();pts.rotation.y=Math.sin(U.uT.value*.1)*.12;r.render(scene,cam);frame=requestAnimationFrame(loop);})();

  cleanup = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', size);
    window.removeEventListener('pointermove', onMove);
    gsap.ticker.remove(raf);
    lenis && lenis.destroy();
    g.dispose(); m.dispose(); r.dispose();
  };
  }, root);
  return () => { cleanup(); ctx.revert(); };
}
