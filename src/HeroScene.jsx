import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function paperTexture(side) {
  const c = document.createElement('canvas'); c.width = 768; c.height = 1024;
  const g = c.getContext('2d');
  const shade = g.createLinearGradient(0, 0, 768, 0);
  shade.addColorStop(0, side > 0 ? '#b99b73' : '#ebd9b8');
  shade.addColorStop(.14, '#f7e9cd'); shade.addColorStop(.75, '#f4e3c3');
  shade.addColorStop(1, side < 0 ? '#b99b73' : '#ddc39a');
  g.fillStyle = shade; g.fillRect(0,0,768,1024);
  g.fillStyle = '#796246'; g.textAlign = 'center';
  g.font = '18px Georgia'; g.fillText(side < 0 ? 'STUDIES IN KNOWLEDGE' : 'THE ART OF LEARNING',384,82);
  g.fillRect(90,100,588,2);
  g.font = 'italic 32px Georgia'; g.fillText(side < 0 ? 'The geometry of ideas' : 'Patterns & principles',384,161);
  g.strokeStyle = '#9b7950'; g.lineWidth = 2;
  const cx=384,cy=345,r=125;
  for(let i=0;i<3;i++){g.beginPath();g.arc(cx,cy,r-i*26,0,Math.PI*2);g.stroke();}
  for(let i=0;i<12;i++){let a=i*Math.PI/6;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);g.stroke();}
  g.beginPath();g.moveTo(235,453);g.lineTo(384,200);g.lineTo(530,453);g.closePath();g.stroke();
  g.textAlign='left';
  const words=['Knowledge grows through observation and practice.','The relationship between form and proportion','reveals a language of structure and imagination.','Each principle connects to a broader understanding.'];
  for(let row=0;row<18;row++){
    g.font='18px Georgia';g.fillStyle='rgba(92,71,48,.76)';
    g.fillText(words[row%4],90,535+row*22,588);
  }
  g.textAlign='center';g.fillText(side<0?'24':'25',384,975);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
}
function curvedPage(side, offset=0) {
  const geo=new THREE.PlaneGeometry(1.72,2.28,36,12);
  const p=geo.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i), y=p.getY(i);
    const u=(x+.86)/1.72;
    const outward=side>0?u:1-u;
    p.setXYZ(i,side*(.025+outward*1.72),y,.10+Math.sin(outward*Math.PI)*.19 + offset);
  }
  // Both leaves retain their original left-to-right UV orientation.

  geo.computeVertexNormals();return geo;
}
function box(w,h,d,color,metalness=0) {
  return new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color,metalness,roughness:.48}));
}
export default function HeroScene(){
 const host=useRef(null); const [ready,setReady]=useState(false);
 useEffect(()=>{
  const el=host.current; let renderer;
  try { renderer=new THREE.WebGLRenderer({alpha:true,antialias:true}); } catch {return;}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.7));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=0.9;
  el.appendChild(renderer.domElement);
  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(34,1,.1,60);
  camera.position.set(0,0,7.2);
  scene.add(new THREE.AmbientLight(0xffe9ca,1.25));
  const key=new THREE.DirectionalLight(0xffe1ac,2.4);key.position.set(-3,5,6);scene.add(key);
  const rim=new THREE.DirectionalLight(0xffffff,1.8);rim.position.set(3,1,-2);scene.add(rim);
  const book=new THREE.Group();scene.add(book);
  const coverMat=new THREE.MeshStandardMaterial({color:0x51301e,roughness:.58,metalness:.18});
  const goldMat=new THREE.MeshStandardMaterial({color:0xc18a41,metalness:.65,roughness:.3});
  const pagesMat=new THREE.MeshStandardMaterial({color:0xe0c69b,roughness:.85});
  const leaves=[];
  for(const s of [-1,1]){
    const leaf=new THREE.Group();book.add(leaf);leaves.push(leaf);
    const cover=new THREE.Mesh(new THREE.BoxGeometry(1.84,2.43,.12),coverMat);
    cover.position.set(s*.92,0,-.17);cover.rotation.y=-s*.075;leaf.add(cover);
    const edge=new THREE.Mesh(new THREE.BoxGeometry(1.76,2.31,.19),pagesMat);
    edge.position.set(s*.9,0,-.025);edge.rotation.y=-s*.045;leaf.add(edge);
    for(let j=0;j<8;j++){
      const line=box(1.755,2.312,.003,0xbaa078);
      line.position.set(s*.9,0,-.112+j*.022);line.rotation.y=-s*.045;leaf.add(line);
    }
    const page=new THREE.Mesh(curvedPage(s),new THREE.MeshStandardMaterial({map:paperTexture(s),side:THREE.DoubleSide,roughness:.9}));
    leaf.add(page);
    const trim=box(1.81,.012,.013,0xb78542,.55);trim.position.set(s*.92,-1.19,-.09);leaf.add(trim);
  }
  const spine=box(.13,2.42,.2,0x51301e,.2);spine.position.z=-.13;book.add(spine);
  const cap=new THREE.Group();
  const base=new THREE.Mesh(new THREE.CylinderGeometry(.32,.24,.23,32),coverMat);cap.add(base);
  const top=box(.84,.065,.84,0x51301e,.22);top.rotation.y=Math.PI/4;top.position.y=.15;cap.add(top);
  const button=new THREE.Mesh(new THREE.SphereGeometry(.055,16,12),goldMat);button.position.y=.21;cap.add(button);
  const cord=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0,.22,0),new THREE.Vector3(.38,.2,.1),new THREE.Vector3(.47,-.18,.13)]),20,.018,8,false),goldMat);cap.add(cord);
  cap.position.set(1.6,1.48,-.8);scene.add(cap);
  const accents=[];
  [[-2.2,1.12,-.5,.15],[2.05,-1.18,-.5,.18],[-1.65,-1.55,-.6,.10]].forEach(([x,y,z,r])=>{
    const mesh=new THREE.Mesh(new THREE.IcosahedronGeometry(r,0),goldMat);mesh.position.set(x,y,z);scene.add(mesh);accents.push(mesh);
  });
  const points=new Float32Array(90*3);
  for(let i=0;i<90;i++){const a=i*2.39996,r=1.5+(i%13)*.105;points[i*3]=Math.cos(a)*r;points[i*3+1]=Math.sin(a)*r*.8;points[i*3+2]=-1-(i%7)*.13;}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(points,3));
  scene.add(new THREE.Points(pg,new THREE.PointsMaterial({color:0xb78641,size:.027,transparent:true,opacity:.75})));
  let mx=0,my=0,frame=0;const clock=new THREE.Clock();
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();};
  const ro=new ResizeObserver(resize);ro.observe(el);resize();
  const move=e=>{const r=el.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5;};
  const leave=()=>{mx=0;my=0;};
  el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);
  function render(){
   const t=clock.getElapsedTime();book.rotation.set(-.58+my*.25,-.12+mx*.35,-.16+Math.sin(t*.65)*.025);
   const opening=reduce?0:Math.pow(Math.max(0,1-t/1.6),3)*.85;leaves[0].rotation.y=opening;leaves[1].rotation.y=-opening;
   book.position.set(-.17,Math.sin(t*1.15)*.07,0);
   cap.rotation.set(.62+Math.sin(t)*.09,-.3,.2);cap.position.y=1.48+Math.sin(t*1.1)*.08;
   accents.forEach((m,i)=>{m.rotation.set(t*.3+i,t*.4,0);});
   renderer.render(scene,camera);if(!reduce)frame=requestAnimationFrame(render);
  }
  render();setReady(true);
  return()=>{cancelAnimationFrame(frame);ro.disconnect();el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);
   scene.traverse(o=>{o.geometry?.dispose();if(o.material){const mats=Array.isArray(o.material)?o.material:[o.material];mats.forEach(m=>{m.map?.dispose();m.dispose();});}});renderer.dispose();renderer.domElement.remove();};
 },[]);
 return <div className="scene" ref={host} role="img" aria-label="Floating illustrated open book and graduation cap">{!ready&&<div className="book-fallback">📖</div>}</div>;
}


