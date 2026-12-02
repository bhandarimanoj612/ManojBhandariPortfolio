import { useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, useScroll } from "@react-three/drei";
import * as THREE from "three";

function Tree({position,scale=1,tone="#286044",flowering=false,pathT=0}) {
 const forestRef=useRef();
 const [leafVariant,setLeafVariant]=useState(0);
 const leafTone=leafVariant===0?tone:leafVariant===1?"#78964c":"#a36d49";
 const scroll=useScroll();
 useFrame(()=>{
  if(!forestRef.current)return;
  // Keep a small moving clearing around the traveller so trunks never hide him.
  const distance=Math.abs(scroll.offset-pathT);
  forestRef.current.visible=distance>.052;
 });
 return <group ref={forestRef} position={position} scale={scale} onClick={(e)=>{e.stopPropagation();setLeafVariant(v=>(v+1)%3)}} onPointerOver={(e)=>{e.stopPropagation();forestRef.current?.scale?.setScalar(scale*1.06)}} onPointerOut={()=>forestRef.current?.scale?.setScalar(scale)}>
 <mesh position={[0,.92,0]} castShadow><cylinderGeometry args={[.1,.18,1.85,7]}/><meshStandardMaterial color="#634b37" roughness={1}/></mesh>
 <mesh position={[-.28,1.45,0]} rotation={[0,0,-.48]}><cylinderGeometry args={[.045,.065,.92,6]}/><meshStandardMaterial color="#634b37" roughness={1}/></mesh>
 <mesh position={[.3,1.55,.02]} rotation={[0,0,.42]}><cylinderGeometry args={[.04,.06,.86,6]}/><meshStandardMaterial color="#634b37" roughness={1}/></mesh>
 <mesh position={[0,2.05,0]} castShadow><icosahedronGeometry args={[.82,1]}/><meshStandardMaterial color={leafTone} roughness={1} flatShading/></mesh>
 <mesh position={[-.48,1.88,.12]} castShadow scale={[.78,.72,.76]}><icosahedronGeometry args={[.68,1]}/><meshStandardMaterial color="#36764b" roughness={1} flatShading/></mesh>
 <mesh position={[.47,1.93,-.06]} castShadow scale={[.8,.76,.78]}><icosahedronGeometry args={[.7,1]}/><meshStandardMaterial color="#23583c" roughness={1} flatShading/></mesh>
 <mesh position={[.04,2.57,-.02]} castShadow scale={[.68,.65,.68]}><icosahedronGeometry args={[.62,1]}/><meshStandardMaterial color="#43814e" roughness={1} flatShading/></mesh>
 {flowering&&[[.48,2.18,.2],[-.42,2.3,.18],[.12,2.62,.28],[-.2,1.92,.48]].map((p,i)=><mesh key={i} position={p} castShadow><sphereGeometry args={[.13,7,6]}/><meshStandardMaterial color={i%2?"#d95c65":"#c84d5a"} roughness={1} flatShading/></mesh>)}
</group>}
function Bamboo({position,scale=1}){return <group position={position} scale={scale}>
 {Array.from({length:5},(_,i)=><group key={i} position={[(i-2)*.16,0,(i%2)*.12]} rotation={[0,0,(i-2)*.055]}>
  <mesh position={[0,1.12,0]} castShadow><cylinderGeometry args={[.035,.05,2.25,6]}/><meshStandardMaterial color="#68784a" roughness={1}/></mesh>
  {[.35,.88,1.42,1.96].map((y,j)=><mesh key={j} position={[0,y,0]}><cylinderGeometry args={[.051,.051,.035,6]}/><meshStandardMaterial color="#a2a36a" roughness={1}/></mesh>)}
  <mesh position={[.16,1.78,.02]} rotation={[0,0,-.9]}><coneGeometry args={[.1,.66,5]}/><meshStandardMaterial color="#39764a" roughness={1} flatShading/></mesh>
  <mesh position={[-.15,1.94,-.02]} rotation={[0,0,.82]}><coneGeometry args={[.09,.6,5]}/><meshStandardMaterial color="#4d8750" roughness={1} flatShading/></mesh>
 </group>)}
</group>}
function Fern({position,scale=1}){return <group position={position} scale={scale}>
 {Array.from({length:6},(_,i)=>{const a=i*Math.PI/3;return <group key={i} rotation={[0,a,0]}>
  <mesh position={[0,.28,.2]} rotation={[-.48,0,0]}><cylinderGeometry args={[.012,.02,.55,5]}/><meshStandardMaterial color="#477447" roughness={1}/></mesh>
  <mesh position={[0,.43,.34]} rotation={[-.12,0,0]} scale={[.16,.48,.09]}><icosahedronGeometry args={[1,1]}/><meshStandardMaterial color={i%2?"#4c8a50":"#367342"} roughness={1} flatShading/></mesh>
  <mesh position={[.11,.34,.16]} rotation={[0,0,-.7]} scale={[.12,.29,.07]}><icosahedronGeometry args={[1,1]}/><meshStandardMaterial color="#5c9654" roughness={1} flatShading/></mesh>
 </group>;})}
</group>}
function Hill({position,scale,color}){return <mesh position={position} scale={scale} castShadow receiveShadow><sphereGeometry args={[1,8,6]}/><meshStandardMaterial color={color} roughness={1} flatShading/></mesh>}
function Cloud({position,scale=1}){return <group position={position} scale={scale}>{[[0,0,0],[-.42,-.06,0],[.4,-.04,0],[.1,.2,0]].map((p,i)=><mesh key={i} position={p}><sphereGeometry args={[.38,8,6]}/><meshStandardMaterial color="#aeb8a8" roughness={1} flatShading/></mesh>)}</group>}
function MountainPeak({position,scale=1,tone="#315b42"}){return <group position={position} scale={scale}>
 <mesh position={[0,1.05,0]} castShadow receiveShadow><coneGeometry args={[2.25,3.9,6]}/><meshStandardMaterial color={tone} roughness={1} flatShading/></mesh>
 <mesh position={[-1.12,.58,.28]} castShadow receiveShadow><coneGeometry args={[1.45,2.65,6]}/><meshStandardMaterial color="#3b6848" roughness={1} flatShading/></mesh>
 <mesh position={[.88,.48,-.18]} castShadow receiveShadow><coneGeometry args={[1.22,2.3,6]}/><meshStandardMaterial color="#47764c" roughness={1} flatShading/></mesh>
 <mesh position={[0,.28,.82]} castShadow scale={[1.2,.42,.55]}><icosahedronGeometry args={[1,1]}/><meshStandardMaterial color="#27573b" roughness={1} flatShading/></mesh>
</group>}
function makeTrailGeometry(curve,width=.56){
 const segments=260,positions=[],indices=[];
 for(let i=0;i<=segments;i++){
  const t=i/segments,p=curve.getPointAt(t),tangent=curve.getTangentAt(t).normalize();
  const side=new THREE.Vector3(tangent.z,0,-tangent.x).normalize();
  positions.push(p.x+side.x*width,p.y+.025,p.z+side.z*width);
  positions.push(p.x-side.x*width,p.y+.025,p.z-side.z*width);
  if(i<segments){const a=i*2;indices.push(a,a+1,a+2,a+1,a+3,a+2);}
 }
 const geometry=new THREE.BufferGeometry();
 geometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
 geometry.setIndex(indices);
 geometry.computeVertexNormals();
 return geometry;
}
function Traveller(){
 const ref=useRef(),sash=useRef(),sashFront=useRef(),topi=useRef(),leftLeg=useRef(),rightLeg=useRef(),leftArm=useRef(),rightArm=useRef(),kurta=useRef();
 const [frontView,setFrontView]=useState(false);
 const [outfitIndex,setOutfitIndex]=useState(0);
 const outfits=[{sash:"#8f303b",topi:"#211f1d",kurta:"#263f38",trousers:"#252b27"},{sash:"#a65b32",topi:"#25211f",kurta:"#29394b",trousers:"#292c32"},{sash:"#9b7335",topi:"#211f1d",kurta:"#3c302b",trousers:"#30352c"}];
 const scroll=useScroll();
 const stages=[
  {at:0,sash:"#9b3541",topi:"#542d35"},
  {at:.24,sash:"#bd8543",topi:"#49313a"},
  {at:.48,sash:"#35684b",topi:"#62313b"},
  {at:.72,sash:"#9b3541",topi:"#49313a"},
  {at:1,sash:"#9b3541",topi:"#542d35"}
 ];
 const sample=(t,key)=>{
  let a=stages[0],b=stages[stages.length-1];
  for(let i=0;i<stages.length-1;i++){if(t>=stages[i].at&&t<=stages[i+1].at){a=stages[i];b=stages[i+1];break}}
  const k=THREE.MathUtils.clamp((t-a.at)/(b.at-a.at),0,1);
  return new THREE.Color(a[key]).lerp(new THREE.Color(b[key]),k);
 };
 useFrame(()=>{
  const t=scroll.offset,gait=Math.sin(t*Math.PI*2*28);
  if(ref.current){ref.current.rotation.z=Math.sin(t*Math.PI*2*56)*.014;ref.current.position.y=Math.abs(gait)*.03;ref.current.rotation.y=THREE.MathUtils.damp(ref.current.rotation.y,frontView?Math.PI:0,5,1/60);}
  const outfit=outfits[outfitIndex];
  if(kurta.current)kurta.current.color.set(outfit.kurta);
  if(sash.current)sash.current.color.set(outfit.sash);
  if(sashFront.current)sashFront.current.color.set(outfit.sash);
  if(topi.current)topi.current.color.set(outfit.topi);
  if(leftLeg.current)leftLeg.current.rotation.x=gait*.34;
  if(rightLeg.current)rightLeg.current.rotation.x=-gait*.34;
  if(leftArm.current)leftArm.current.rotation.x=-gait*.2;
  if(rightArm.current)rightArm.current.rotation.x=gait*.2;
  if(outfitIndex===0){if(sash.current)sash.current.color.copy(sample(t,"sash"));if(sashFront.current)sashFront.current.color.copy(sample(t,"sash"));if(topi.current)topi.current.color.copy(sample(t,"topi"));}
 });
 return <group ref={ref} scale={1.03} onClick={(e)=>{e.stopPropagation();setFrontView(v=>!v);setOutfitIndex(v=>(v+1)%outfits.length)}} onPointerOver={(e)=>{e.stopPropagation();}} onPointerOut={()=>{}}>
  {/* Subtle dark-gold paper halo separates the redesigned silhouette from the forest. */}
  <mesh position={[0,.78,-.42]}><circleGeometry args={[.91,24]}/><meshBasicMaterial color="#b18a50" transparent opacity={.13} depthWrite={false} side={THREE.DoubleSide}/></mesh>
  <mesh position={[0,.78,-.405]}><ringGeometry args={[.91,.965,24]}/><meshBasicMaterial color="#d0a85f" transparent opacity={.24} depthWrite={false} side={THREE.DoubleSide}/></mesh>
  {/* Charcoal tapered suruwal trousers, wrapped gaiters and rugged trekking boots. */}
  <group ref={leftLeg} position={[-.145,.24,0]}>
   <mesh position={[0,-.085,0]}><cylinderGeometry args={[.09,.105,.3,7]}/><meshStandardMaterial color={outfits[outfitIndex].trousers} roughness={1}/></mesh>
   <mesh position={[0,-.18,.018]}><cylinderGeometry args={[.105,.112,.12,7]}/><meshStandardMaterial color="#66503a" roughness={1}/></mesh>
   <mesh position={[0,-.25,.085]}><boxGeometry args={[.2,.15,.31]}/><meshStandardMaterial color="#493b2e" roughness={1}/></mesh>
   <mesh position={[0,-.11,.105]}><boxGeometry args={[.17,.025,.018]}/><meshStandardMaterial color="#b18a50" roughness={1}/></mesh>
  </group>
  <group ref={rightLeg} position={[.145,.24,0]}>
   <mesh position={[0,-.085,0]}><cylinderGeometry args={[.09,.105,.3,7]}/><meshStandardMaterial color={outfits[outfitIndex].trousers} roughness={1}/></mesh>
   <mesh position={[0,-.18,.018]}><cylinderGeometry args={[.105,.112,.12,7]}/><meshStandardMaterial color="#66503a" roughness={1}/></mesh>
   <mesh position={[0,-.25,.085]}><boxGeometry args={[.2,.15,.31]}/><meshStandardMaterial color="#493b2e" roughness={1}/></mesh>
   <mesh position={[0,-.11,.105]}><boxGeometry args={[.17,.025,.018]}/><meshStandardMaterial color="#b18a50" roughness={1}/></mesh>
  </group>

  {/* Full replacement: deep forest-green long tunic, not a pale/white kurta. */}
  <mesh position={[0,.62,0]} castShadow><cylinderGeometry args={[.29,.35,.72,9]}/><meshStandardMaterial ref={kurta} color="#263f38" roughness={1} flatShading/></mesh>
  <mesh position={[0,.315,.015]}><cylinderGeometry args={[.35,.36,.12,9]}/><meshStandardMaterial color="#1e302b" roughness={1}/></mesh>
  {/* Bold rust-red traditional waistcoat with broad panels, gold piping and brass fasteners. */}
  <mesh position={[-.105,.64,.272]} rotation={[0,0,-.035]}><boxGeometry args={[.19,.55,.055]}/><meshStandardMaterial color="#783c32" roughness={1} flatShading/></mesh>
  <mesh position={[.105,.64,.272]} rotation={[0,0,.035]}><boxGeometry args={[.19,.55,.055]}/><meshStandardMaterial color="#783c32" roughness={1} flatShading/></mesh>
  <mesh position={[0,.91,.278]}><boxGeometry args={[.18,.09,.045]}/><meshStandardMaterial color="#783c32" roughness={1}/></mesh>
  <mesh position={[0,.37,.26]}><boxGeometry args={[.49,.055,.05]}/><meshStandardMaterial color="#1e302b" roughness={1}/></mesh>
  {[-.19,.19].map((x,i)=><mesh key={i} position={[x,.65,.307]}><boxGeometry args={[.035,.5,.025]}/><meshStandardMaterial color="#c19a55" roughness={1}/></mesh>)}
  {[.78,.66,.54,.42].map((y,i)=><mesh key={i} position={[0,y,.315]}><sphereGeometry args={[.022,7,6]}/><meshStandardMaterial color="#c39a54" metalness={.28} roughness={.5}/></mesh>)}
  <mesh position={[0,.99,.265]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.095,.025,5,8,Math.PI]}/><meshStandardMaterial color="#9b3541" roughness={1}/></mesh>

  {/* Dark matching sleeves, leather wrist guards and hands swing with the walking steps. */}
  <group ref={leftArm} position={[-.31,.81,0]}>
   <mesh position={[0,-.16,0]} rotation={[0,0,-.08]}><capsuleGeometry args={[.085,.31,4,7]}/><meshStandardMaterial color="#263f38" roughness={1}/></mesh>
   <mesh position={[0,-.36,.025]}><sphereGeometry args={[.075,8,6]}/><meshStandardMaterial color="#b97852" roughness={1}/></mesh>
   <mesh position={[0,-.02,.015]}><torusGeometry args={[.083,.018,5,8]}/><meshStandardMaterial color="#8d5838" roughness={1}/></mesh>
  </group>
  <group ref={rightArm} position={[.31,.81,0]}>
   <mesh position={[0,-.16,0]} rotation={[0,0,.08]}><capsuleGeometry args={[.085,.31,4,7]}/><meshStandardMaterial color="#263f38" roughness={1}/></mesh>
   <mesh position={[0,-.36,.025]}><sphereGeometry args={[.075,8,6]}/><meshStandardMaterial color="#b97852" roughness={1}/></mesh>
   <mesh position={[0,-.02,.015]}><torusGeometry args={[.083,.018,5,8]}/><meshStandardMaterial color="#9d3541" roughness={1}/></mesh>
  </group>

  {/* Deep maroon patuka sash with a broad woven end and gold edge. */}
  <mesh position={[0,.39,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.3,.065,6,14]}/><meshStandardMaterial ref={sash} color="#9b3541" roughness={1} flatShading/></mesh>
  <mesh position={[.12,.36,.33]} rotation={[0,0,-.18]}><boxGeometry args={[.42,.13,.045]}/><meshStandardMaterial ref={sashFront} color="#8f303b" roughness={1}/></mesh>
  <mesh position={[.12,.292,.356]} rotation={[0,0,-.18]}><boxGeometry args={[.4,.018,.012]}/><meshStandardMaterial color="#c19a55" roughness={1}/></mesh>
  <mesh position={[-.23,.2,.24]} rotation={[0,0,.22]}><boxGeometry args={[.12,.31,.055]}/><meshStandardMaterial color="#9b3541" roughness={1}/></mesh>

  {/* Human face, dark hair and the black rounded Bhadgaunle Newari topi */}
  <mesh position={[0,1.12,0]} castShadow><sphereGeometry args={[.225,12,10]}/><meshStandardMaterial color="#b97852" roughness={1} flatShading/></mesh>
  <mesh position={[-.215,1.1,0]}><sphereGeometry args={[.055,7,6]}/><meshStandardMaterial color="#b97852" roughness={1}/></mesh>
  <mesh position={[.215,1.1,0]}><sphereGeometry args={[.055,7,6]}/><meshStandardMaterial color="#b97852" roughness={1}/></mesh>
  <mesh position={[-.078,1.14,.194]}><sphereGeometry args={[.022,6,6]}/><meshBasicMaterial color="#20251f"/></mesh>
  <mesh position={[.078,1.14,.194]}><sphereGeometry args={[.022,6,6]}/><meshBasicMaterial color="#20251f"/></mesh>
  <mesh position={[0,1.075,.218]} rotation={[Math.PI/2,0,0]}><coneGeometry args={[.035,.105,6]}/><meshStandardMaterial color="#a96646" roughness={1}/></mesh>
  <mesh position={[0,1.015,.203]}><boxGeometry args={[.075,.012,.014]}/><meshBasicMaterial color="#633d32"/></mesh>
  <mesh position={[0,1.31,0]}><sphereGeometry args={[.19,9,7,0,Math.PI*2,0,Math.PI*.56]}/><meshStandardMaterial color="#242a23" roughness={1}/></mesh>
  <mesh position={[0,1.405,0]} rotation={[0,0,-.13]}><cylinderGeometry args={[.105,.178,.18,8]}/><meshStandardMaterial ref={topi} color="#242522" roughness={1} flatShading/></mesh>
  <mesh position={[0,1.32,0]}><cylinderGeometry args={[.182,.182,.045,8]}/><meshStandardMaterial color="#282925" roughness={1}/></mesh>
  <mesh position={[0,1.43,.13]} rotation={[0,0,-.13]}><boxGeometry args={[.23,.035,.018]}/><meshStandardMaterial color="#b88d50" roughness={1}/></mesh>
  <mesh position={[0,1.43,.145]} rotation={[0,0,-.13]}><boxGeometry args={[.12,.018,.02]}/><meshStandardMaterial color="#9b3541" roughness={1}/></mesh>

  {/* Prominent moss-green trekking pack with tan roll-top and visible shoulder straps. */}
  <mesh position={[-.29,.48,-.18]} rotation={[0,0,.12]}><boxGeometry args={[.25,.36,.19]}/><meshStandardMaterial color="#344b38" roughness={1}/></mesh>
  <mesh position={[-.27,.68,-.11]} rotation={[0,0,-.38]}><boxGeometry args={[.055,.62,.035]}/><meshStandardMaterial color="#b18a50" roughness={1}/></mesh>
  <mesh position={[-.29,.3,-.08]}><boxGeometry args={[.19,.08,.2]}/><meshStandardMaterial color="#8a6743" roughness={1}/></mesh>

  {/* A sheathed Gorkha khukuri sits safely at the waist as part of the traditional kit. */}
  <group position={[.34,.47,.18]} rotation={[0,0,-.28]}>
   <mesh position={[0,.12,0]}><cylinderGeometry args={[.035,.035,.19,8]}/><meshStandardMaterial color="#69482f" roughness={1}/></mesh>
   <mesh position={[0,.22,0]}><cylinderGeometry args={[.045,.045,.035,8]}/><meshStandardMaterial color="#c29a55" metalness={.28} roughness={.5}/></mesh>
   <mesh><tubeGeometry args={[new THREE.CatmullRomCurve3([new THREE.Vector3(0,.025,0),new THREE.Vector3(.025,-.09,0),new THREE.Vector3(.11,-.19,0),new THREE.Vector3(.16,-.3,0),new THREE.Vector3(.09,-.42,0)]),20,.045,7,false]}/><meshStandardMaterial color="#3c3028" roughness={1}/></mesh>
   <mesh position={[0,-.05,.036]}><sphereGeometry args={[.018,6,6]}/><meshStandardMaterial color="#c29a55" metalness={.35} roughness={.45}/></mesh>
  </group>
 </group>
}
export function PaperWorld(){
 const scroll=useScroll(),traveller=useRef(),mouseRig=useRef();
 const { size } = useThree();
 const path=useMemo(()=>new THREE.CatmullRomCurve3([new THREE.Vector3(-1.8,.15,3),new THREE.Vector3(1.7,.15,0),new THREE.Vector3(-1.4,.15,-3),new THREE.Vector3(1.8,.15,-6),new THREE.Vector3(-1.6,.15,-9),new THREE.Vector3(1.5,.15,-12),new THREE.Vector3(-1.5,.15,-15),new THREE.Vector3(0,.15,-19)]),[]);
 const trail=useMemo(()=>makeTrailGeometry(path,.56),[path]);
 useFrame(({pointer})=>{
  const t=scroll.offset;
  if(mouseRig.current){
   mouseRig.current.rotation.y += (pointer.x * 0.018 - mouseRig.current.rotation.y) * 0.012;
   mouseRig.current.rotation.x += (-pointer.y * 0.01 - mouseRig.current.rotation.x) * 0.012;
   const sceneOffset = size.width < 760 ? 1.15 : 3.8;
   mouseRig.current.position.x += (sceneOffset + pointer.x * 0.065 - mouseRig.current.position.x) * 0.012;
   mouseRig.current.position.y += (pointer.y * 0.035 - mouseRig.current.position.y) * 0.012;
  }
  if(traveller.current){
   const progress=Math.min(.999,t);
   const p=path.getPointAt(progress);
   const tangent=path.getTangentAt(progress);
   traveller.current.position.set(p.x,p.y,p.z);
   traveller.current.rotation.y=Math.atan2(tangent.x,tangent.z);
   // Keep approximately the same screen size despite travelling away from the fixed camera.
   const cameraDepth=THREE.MathUtils.clamp((4.6-p.y)*.333+(13-p.z)*.943,10.5,32);
   const startDepth=(4.6-.15)*.333+(13-3)*.943;
   const scale=THREE.MathUtils.clamp(cameraDepth/startDepth,1,2.9);
   traveller.current.scale.setScalar(scale);
  }
 });
 return <group ref={mouseRig} position={[size.width < 760 ? 1.15 : 3.8,0,0]}>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.14,-8]} receiveShadow><planeGeometry args={[200,200]}/><meshStandardMaterial color="#202824" roughness={1}/></mesh>
  <Hill position={[-6,-.35,-5]} scale={[4,1.6,5]} color="#284f37"/><Hill position={[6,-.4,-10]} scale={[5,2,6]} color="#244b36"/><Hill position={[-5,-.6,-17]} scale={[5,2,5]} color="#31583b"/>
  {/* Layered paper-cut mountain peaks sit behind the trail, keeping the original palette. */}
  <MountainPeak position={[-6.8,-.65,-8.2]} scale={[1.6,1.15,1.35]} tone="#28553a"/>
  <MountainPeak position={[5.5,-.72,-11.8]} scale={[1.9,1.35,1.55]} tone="#2e6040"/>
  <MountainPeak position={[-5.4,-.78,-17.5]} scale={[2.05,1.45,1.7]} tone="#315c3d"/>
  <MountainPeak position={[5.9,-.8,-19.2]} scale={[2.2,1.5,1.8]} tone="#28533a"/>
  <mesh geometry={trail} receiveShadow><meshStandardMaterial color="#95724c" roughness={1} side={THREE.DoubleSide} flatShading/></mesh>
  {/* Exposed mountain trail: rock faces flank the path, with no arch, roof, or tunnel. */}
  {Array.from({length:22},(_,i)=>{const u=.12+i*.035;const p=path.getPointAt(Math.min(.98,u));const tangent=path.getTangentAt(Math.min(.98,u));return <group key={i} position={[p.x,p.y,p.z]} rotation={[0,Math.atan2(tangent.x,tangent.z),0]}>
   {[-1,1].map((side,j)=><group key={side} position={[side*(2.05+(i%3)*.12),-.08,0]}>
    <mesh position={[0,.55,0]} castShadow receiveShadow scale={[.52+(i%2)*.1,.52+(i%3)*.08,.62]}><icosahedronGeometry args={[1,1]}/><meshStandardMaterial color={j?(i%2?"#345c40":"#467049"):(i%2?"#52764b":"#3b6847")} roughness={1} flatShading/></mesh>
    <mesh position={[side*.35,1.18,-.12]} castShadow scale={[.32,.38,.42]}><dodecahedronGeometry args={[1,0]}/><meshStandardMaterial color="#648050" roughness={1} flatShading/></mesh>
    <mesh position={[-side*.28,.22,.38]} castShadow scale={[.42,.38,.48]}><icosahedronGeometry args={[1,0]}/><meshStandardMaterial color="#4b5b53" roughness={1} flatShading/></mesh>
   </group>)}
  </group>;})}
  {/* Lush Nepali forest stays dense at the edges, with a wide open sightline through the middle. */}
  {Array.from({length:15},(_,i)=>{const u=.035+i*.066,p=path.getPointAt(Math.min(.97,u)),tangent=path.getTangentAt(Math.min(.97,u)),side=new THREE.Vector3(tangent.z,0,-tangent.x).normalize();return <group key={i}>
   {[-1,1].map((sign,j)=><Tree key={sign} pathT={u} position={[p.x+side.x*sign*(4.45+(i%3)*.42),-.12,p.z+side.z*sign*(4.45+(i%3)*.42)]} scale={.72+((i+j)%3)*.12} tone={(i+j)%2?"#286044":"#347449"} flowering={i%5===0&&j===0}/>)}
   {i%3===0&&<Bamboo position={[p.x+side.x*(i%2?6.8:-6.8),-.12,p.z+side.z*(i%2?6.8:-6.8)]} scale={.58+(i%3)*.08}/>}
  </group>;})}
  {/* Low ferns are fewer, smaller and farther off the walking line so they don't cover the boy. */}
  {Array.from({length:10},(_,i)=>{const u=.045+i*.095,p=path.getPointAt(Math.min(.97,u)),tangent=path.getTangentAt(Math.min(.97,u)),side=new THREE.Vector3(tangent.z,0,-tangent.x).normalize(),sign=i%2?1:-1;return <Fern key={i} position={[p.x+side.x*sign*1.75,.0,p.z+side.z*sign*1.75]} scale={.32+(i%3)*.055}/>;})}

  {/* Small trail-edge stones make the route read as a footpath rather than a tube. */}
  {Array.from({length:34},(_,i)=>{const u=.035+i*.027,p=path.getPointAt(u),tangent=path.getTangentAt(u),side=new THREE.Vector3(tangent.z,0,-tangent.x).normalize(),sign=i%2?1:-1;return <mesh key={i} position={[p.x+side.x*sign*.63,p.y+.045,p.z+side.z*sign*.63]} rotation={[.08,i*.7,.12]} scale={[.15+(i%3)*.035,.075,.12+(i%2)*.025]} castShadow><dodecahedronGeometry args={[1,0]}/><meshStandardMaterial color={i%2?"#786f5c":"#94836a"} roughness={1} flatShading/></mesh>;})}
  <Cloud position={[-4,4,-3]} scale={1.1}/><Cloud position={[4.5,5,-9]} scale={.8}/><Cloud position={[-3.5,4.5,-16]} scale={1.2}/><Cloud position={[6,3.2,-21]} scale={1.5}/>
  <Float speed={1.1} rotationIntensity={.08} floatIntensity={.16}><mesh position={[-3.4,1.9,-2]}><dodecahedronGeometry args={[.52,0]}/><meshStandardMaterial color="#b89a60" roughness={1} flatShading/></mesh></Float>
  <group ref={traveller}><Traveller/></group><Hill position={[0,-.7,-24]} scale={[12,2.8,7]} color="#35443a"/>
 </group>
}