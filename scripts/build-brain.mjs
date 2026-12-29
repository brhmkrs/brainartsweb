import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import fs from 'fs';
const [,,src,out,levels='1']=process.argv;
await MeshoptEncoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
const doc=await io.read(src);
const R={cereb1:'cerebellum',frontal1:'frontal',occipit1:'occipital',pariet1:'parietal',temp1:'temporal',brain1:'brainstem'};
const names=['frontal','temporal','parietal','occipital','cerebellum','brainstem'];
const parent=new Map(); for(const n of doc.getRoot().listNodes()) for(const c of n.listChildren()) parent.set(c,n);
let P=[],F=[],G=[]; const key=new Map();
for(const n of doc.getRoot().listNodes()){ const m=n.getMesh(); if(!m)continue;
  let q=parent.get(n),r=null; while(q&&!r){r=R[q.getName()];q=parent.get(q)} 
  const M=n.getWorldMatrix(); const g=names.indexOf(r??'brainstem');
  for(const p of m.listPrimitives()){ const a=p.getAttribute('POSITION'),ix=p.getIndices(),id=[]; const v=[];
    for(let i=0;i<a.getCount();i++){a.getElement(i,v); const w=[0,1,2].map(k=>M[k]*v[0]+M[4+k]*v[1]+M[8+k]*v[2]+M[12+k]);
      id.push(w)}
    p._w=id; for(let i=0;i<ix.getCount();i+=3){F.push([id[ix.getScalar(i)],id[ix.getScalar(i+1)],id[ix.getScalar(i+2)]]);G.push(g)} } }
let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9]; for(const f of F)for(const w of f)for(let k=0;k<3;k++){mn[k]=Math.min(mn[k],w[k]);mx[k]=Math.max(mx[k],w[k])}
const size=Math.max(...mx.map((x,k)=>x-mn[k])), c=mx.map((x,k)=>(x+mn[k])/2), sc=4/size;
const idx=w=>{const q=w.map((x,k)=>(x-c[k])*sc),s=q.map(x=>Math.round(x*2000)).join(); let i=key.get(s); if(i===undefined){i=P.length;P.push(q);key.set(s,i)} return i};
{const seen=new Set(),f2=[],g2=[]; F.forEach((f,i)=>{const t=f.map(idx); if(t[0]===t[1]||t[1]===t[2]||t[0]===t[2])return; const s=[...t].sort((a,b)=>a-b).join(); if(seen.has(s))return; seen.add(s); f2.push(t);g2.push(G[i])}); F=f2;G=g2}
const ek=(a,b)=>a<b?a*4e6+b:b*4e6+a;
const stats=()=>{const E=new Map();F.forEach(f=>{for(let k=0;k<3;k++){const e=ek(f[k],f[(k+1)%3]);E.set(e,(E.get(e)||0)+1)}});let b=0;for(const v of E.values())if(v!==2)b++;return{verts:P.length,tris:F.length,openEdges:b,edges:E.size}};
console.log('welded',stats());
for(let L=0;L<+levels;L++){
  const E=new Map(); F.forEach(f=>{for(let k=0;k<3;k++){const a=f[k],b=f[(k+1)%3],o=f[(k+2)%3],e=ek(a,b);let r=E.get(e);if(!r)E.set(e,r={a,b,o:[]});r.o.push(o)}});
  const nb=P.map(()=>[]),bd=P.map(()=>[]); for(const r of E.values()){nb[r.a].push(r.b);nb[r.b].push(r.a);if(r.o.length!==2){bd[r.a].push(r.b);bd[r.b].push(r.a)}}
  const Q=P.map((p,i)=>{ if(bd[i].length===2)return p.map((x,k)=>.75*x+.125*(P[bd[i][0]][k]+P[bd[i][1]][k])); if(bd[i].length)return p;
    const n=nb[i].length; if(n<3)return p; const be=n===3?3/16:3/(8*n); return p.map((x,k)=>(1-n*be)*x+be*nb[i].reduce((s,j)=>s+P[j][k],0))});
  for(const r of E.values()){r.i=Q.length; const A=P[r.a],B=P[r.b]; Q.push(r.o.length===2?A.map((x,k)=>.375*(x+B[k])+.125*(P[r.o[0]][k]+P[r.o[1]][k])):A.map((x,k)=>.5*(x+B[k])))}
  const f2=[],g2=[]; F.forEach((f,i)=>{const m=[0,1,2].map(k=>E.get(ek(f[k],f[(k+1)%3])).i); f2.push([f[0],m[0],m[2]],[f[1],m[1],m[0]],[f[2],m[2],m[1]],m);g2.push(G[i],G[i],G[i],G[i])});
  P=Q;F=f2;G=g2; }
console.log('subdivided',stats());
const N=P.map(()=>[0,0,0]); for(const f of F){const[a,b,d]=f.map(i=>P[i]);const u=b.map((x,k)=>x-a[k]),v=d.map((x,k)=>x-a[k]);const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];for(const i of f)for(let k=0;k<3;k++)N[i][k]+=n[k]}
for(const n of N){const l=Math.hypot(...n)||1;for(let k=0;k<3;k++)n[k]/=l}
// cavity = how far a vertex sits below its (widely smoothed) neighbourhood, along the normal
const nb=P.map(()=>new Set());for(const f of F)for(let k=0;k<3;k++){nb[f[k]].add(f[(k+1)%3]);nb[f[(k+1)%3]].add(f[k])}
let S=P.map(p=>[...p]); const cav=new Float32Array(P.length);
for(let it=1;it<=24;it++){S=S.map((p,i)=>{const s=[0,0,0];for(const j of nb[i])for(let k=0;k<3;k++)s[k]+=S[j][k];const n=nb[i].size||1;return p.map((x,k)=>.4*x+.6*s[k]/n)}); if(it===6||it===24)for(let i=0;i<P.length;i++)cav[i]+=N[i].reduce((s,n,k)=>s+n*(S[i][k]-P[i][k]),0)*(it===6?1.4:1)}
const sd=Math.sqrt(cav.reduce((s,x)=>s+x*x,0)/cav.length); const occ=[...cav].map(x=>Math.min(1,Math.max(0,.5-x/(3.2*sd))));
const d2=new (doc.constructor)(); const buf=d2.createBuffer(),scn=d2.createScene(),mat=d2.createMaterial('brain');
names.forEach((nm,g)=>{const mp=new Map(),p=[],n=[],col=[],ix=[];F.forEach((f,i)=>{if(G[i]!==g)return;for(const v of f){let j=mp.get(v);if(j===undefined){j=mp.size;mp.set(v,j);p.push(...P[v]);n.push(...N[v]);col.push(occ[v],occ[v],occ[v],1)}ix.push(j)}});
  if(!ix.length)return; const A=(t,x)=>d2.createAccessor().setType(t).setArray(x).setBuffer(buf);
  const pr=d2.createPrimitive().setMaterial(mat).setIndices(A('SCALAR',new Uint32Array(ix))).setAttribute('POSITION',A('VEC3',new Float32Array(p))).setAttribute('NORMAL',A('VEC3',new Float32Array(n))).setAttribute('COLOR_0',A('VEC4',new Float32Array(col)));
  scn.addChild(d2.createNode(nm).setMesh(d2.createMesh(nm).addPrimitive(pr))); console.log(nm,ix.length/3)});
d2.getRoot().getAsset().extras={title:'Human Brain (smoothed derivative)',author:'Versal (https://sketchfab.com/versal)',license:'CC-BY-4.0',source:'https://sketchfab.com/3d-models/human-brain-49bcdf19c1904c76a456b31838b0d7ac'};
await d2.transform(meshopt({encoder:MeshoptEncoder,level:'high'})); await io.write(out,d2); console.log(out,Math.round(fs.statSync(out).size/1024)+'KB');
