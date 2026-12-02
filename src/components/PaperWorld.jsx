import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, useScroll } from "@react-three/drei";
import * as THREE from "three";

function Tree({position,scale=1,tone="#536d5a"}){return <group position={position} scale={scale}><mesh position={[0,.48,0]} castShadow><cylinderGeometry args={[.07,.11,.95,5]}/><meshStandardMaterial color="#80634f" roughness={1}/></mesh><mesh position={[0,1.12,0]} castShadow><coneGeometry args={[.62,1.15,6]}/><meshStandardMaterial color={tone} roughness={1} flatShading/></mesh><mesh position={[0,1.55,.02]}><coneGeometry args={[.43,.88,6]}/><meshStandardMaterial color="#647c68" roughness={1} flatShading/></mesh></group>}
function Hill({position,scale,color}){return <mesh position={position} scale={scale} castShadow receiveShadow><sphereGeometry args={[1,8,6]}/><meshStandardMaterial color={color} roughness={1} flatShading/></mesh>}
function Cloud({position,scale=1}){return <group position={position} scale={scale}>{[[0,0,0],[-.42,-.06,0],[.4,-.04,0],[.1,.2,0]].map((p,i)=><mesh key={i} position={p}><sphereGeometry args={[.38,8,6]}/><meshStandardMaterial color="#aeb8a8" roughness={1} flatShading/></mesh>)}</group>}
function MountainPeak({position,scale=1,tone="#43564c"}){return <group position={position} scale={scale}>
 <mesh position={[0,1.05,0]} castShadow receiveShadow><coneGeometry args={[2.25,3.9,5]}/><meshStandardMaterial color={tone} roughness={1} flatShading/></mesh>
 <mesh position={[-1.12,.58,.28]} castShadow receiveShadow><coneGeometry args={[1.45,2.65,5]}/><meshStandardMaterial color="#526457" roughness={1} flatShading/></mesh>
 <mesh position={[0,2.58,.015]} castShadow><coneGeometry args={[.82,1.12,5]}/><meshStandardMaterial color="#c9d0c2" roughness={1} flatShading/></mesh>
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
 const ref=useRef(),coat=useRef(),scarf=useRef(),scarfTail=useRef(),pack=useRef(),hat=useRef(),pole=useRef(),leftLeg=useRef(),rightLeg=useRef(),leftArm=useRef(),rightArm=useRef();
 const scroll=useScroll();
 const stages=[
  {at:0,coat:"#657b68",scarf:"#d58a55",pack:"#9a7952",hat:"#39483d"},
  {at:.24,coat:"#536b60",scarf:"#d9b36e",pack:"#80634f",hat:"#39483d"},
  {at:.48,coat:"#68765b",scarf:"#c47d57",pack:"#a66f50",hat:"#4b5947"},
  {at:.72,coat:"#765c4b",scarf:"#a9bd94",pack:"#8d654d",hat:"#39483d"},
  {at:1,coat:"#536b60",scarf:"#d58a55",pack:"#9a7952",hat:"#39483d"}
 ];
 const sample=(t,key)=>{
  let a=stages[0],b=stages[stages.length-1];
  for(let i=0;i<stages.length-1;i++){if(t>=stages[i].at&&t<=stages[i+1].at){a=stages[i];b=stages[i+1];break}}
  const k=THREE.MathUtils.clamp((t-a.at)/(b.at-a.at),0,1);
  return new THREE.Color(a[key]).lerp(new THREE.Color(b[key]),k);
 };
 useFrame(()=>{
  const t=scroll.offset;
  const gait=Math.sin(t*Math.PI*2*28);
  if(ref.current){ref.current.rotation.z=Math.sin(t*Math.PI*2*56)*.018;ref.current.position.y=Math.abs(gait)*.035;}
  if(leftLeg.current)leftLeg.current.rotation.x=gait*.32;
  if(rightLeg.current)rightLeg.current.rotation.x=-gait*.32;
  if(leftArm.current)leftArm.current.rotation.x=-gait*.2;
  if(rightArm.current)rightArm.current.rotation.x=gait*.2;
  if(coat.current)coat.current.color.copy(sample(t,"coat"));
  if(scarf.current)scarf.current.color.copy(sample(t,"scarf"));
  if(scarfTail.current)scarfTail.current.color.copy(sample(t,"scarf"));
  if(pack.current)pack.current.color.copy(sample(t,"pack"));
  if(hat.current)hat.current.color.copy(sample(t,"hat"));
  if(pole.current){pole.current.visible=t>.12&&t<.94;pole.current.rotation.z=Math.sin(t*Math.PI*2*14)*.05;}
 });
 return <group ref={ref}>
  {/* Snow body with a padded trekking jacket layered over it */}
  <mesh position={[0,.34,0]} castShadow><sphereGeometry args={[.34,10,8]}/><meshStandardMaterial color="#e5e4d9" roughness={1} flatShading/></mesh>
  <mesh position={[0,.35,.015]} castShadow><cylinderGeometry args={[.285,.34,.52,8]}/><meshStandardMaterial ref={coat} color="#657b68" roughness={1} flatShading/></mesh>
  <mesh position={[0,.82,0]} castShadow><sphereGeometry args={[.245,10,8]}/><meshStandardMaterial color="#f0eee3" roughness={1} flatShading/></mesh>
  {/* A long knitted scarf with a loose end that moves as he walks */}
  <mesh position={[0,.66,.015]} rotation={[0,0,-.08]} castShadow><torusGeometry args={[.255,.075,6,12]}/><meshStandardMaterial ref={scarf} color="#d58a55" roughness={1} flatShading/></mesh>
  <mesh position={[.19,.49,.13]} rotation={[0,0,-.18]} castShadow><boxGeometry args={[.105,.38,.055]}/><meshStandardMaterial ref={scarfTail} color="#d58a55" roughness={1} flatShading/></mesh>
  <mesh position={[0,1.18,0]} castShadow><cylinderGeometry args={[.19,.19,.12,8]}/><meshStandardMaterial color="#a66f50" roughness={1} flatShading/></mesh>
  {/* Folded hiking beanie */}
  <mesh position={[0,1.34,0]} castShadow><sphereGeometry args={[.18,8,6,0,Math.PI*2,0,Math.PI*.55]}/><meshStandardMaterial ref={hat} color="#39483d" roughness={1} flatShading/></mesh>
  <mesh position={[0,1.27,0]} castShadow><cylinderGeometry args={[.17,.17,.07,8]}/><meshStandardMaterial color="#d8d0bb" roughness={1} flatShading/></mesh>
  {/* Eyes and carrot nose */}
  <mesh position={[-.085,.86,.205]}><sphereGeometry args={[.025,6,6]}/><meshBasicMaterial color="#242a26"/></mesh>
  <mesh position={[.085,.86,.205]}><sphereGeometry args={[.025,6,6]}/><meshBasicMaterial color="#242a26"/></mesh>
  <mesh position={[0,.82,.25]} rotation={[Math.PI/2,0,0]}><coneGeometry args={[.065,.25,6]}/><meshStandardMaterial color="#d58a55" roughness={1} flatShading/></mesh>
  {/* Backpack, straps and rolled sleeping mat */}
  <mesh position={[0,.39,-.29]} castShadow><boxGeometry args={[.34,.46,.2]}/><meshStandardMaterial ref={pack} color="#9a7952" roughness={1} flatShading/></mesh>
  <mesh position={[0,.65,-.31]} castShadow><cylinderGeometry args={[.075,.075,.42,8]}/><meshStandardMaterial color="#b8a17b" roughness={1} flatShading/></mesh>
  <mesh position={[-.19,.39,.02]} rotation={[0,0,-.18]}><boxGeometry args={[.055,.43,.07]}/><meshStandardMaterial color="#c6b99e" roughness={1}/></mesh>
  <mesh position={[.19,.39,.02]} rotation={[0,0,.18]}><boxGeometry args={[.055,.43,.07]}/><meshStandardMaterial color="#c6b99e" roughness={1}/></mesh>
  {/* Hinged legs and boots: the alternating swing makes each step readable. */}
  <group ref={leftLeg} position={[-.15,.18,0]}><mesh position={[0,-.07,0]}><cylinderGeometry args={[.085,.09,.24,7]}/><meshStandardMaterial color="#596b59" roughness={1}/></mesh><mesh position={[0,-.18,.09]}><boxGeometry args={[.19,.13,.29]}/><meshStandardMaterial color="#9a7952" roughness={1}/></mesh></group>
  <group ref={rightLeg} position={[.15,.18,0]}><mesh position={[0,-.07,0]}><cylinderGeometry args={[.085,.09,.24,7]}/><meshStandardMaterial color="#596b59" roughness={1}/></mesh><mesh position={[0,-.18,.09]}><boxGeometry args={[.19,.13,.29]}/><meshStandardMaterial color="#9a7952" roughness={1}/></mesh></group>
  {/* Arms swing opposite to the legs. */}
  <group ref={leftArm} position={[-.29,.52,0]}><mesh position={[0,-.13,0]} rotation={[0,0,-.2]}><capsuleGeometry args={[.07,.25,4,6]}/><meshStandardMaterial color="#657b68" roughness={1}/></mesh></group>
  <group ref={rightArm} position={[.29,.52,0]}><mesh position={[0,-.13,0]} rotation={[0,0,.2]}><capsuleGeometry args={[.07,.25,4,6]}/><meshStandardMaterial color="#657b68" roughness={1}/></mesh></group>
  {/* Trekking pole becomes visible as the journey gets underway */}
  <group ref={pole} position={[.43,.36,.04]} rotation={[0,0,-.16]}>
   <mesh position={[0,-.12,0]}><cylinderGeometry args={[.018,.025,.78,6]}/><meshStandardMaterial color="#d8c7a4" roughness={1}/></mesh>
   <mesh position={[0,.31,0]}><cylinderGeometry args={[.025,.025,.12,6]}/><meshStandardMaterial color="#39483d" roughness={1}/></mesh>
   <mesh position={[0,-.53,0]}><coneGeometry args={[.035,.12,6]}/><meshStandardMaterial color="#b8a17b" roughness={1}/></mesh>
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
  if(traveller.current){const progress=Math.min(.999,t);const p=path.getPointAt(progress);const tangent=path.getTangentAt(progress);traveller.current.position.set(p.x,p.y,p.z);traveller.current.rotation.y=Math.atan2(tangent.x,tangent.z);}
 });
 return <group ref={mouseRig} position={[size.width < 760 ? 1.15 : 3.8,0,0]}>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.14,-8]} receiveShadow><planeGeometry args={[200,200]}/><meshStandardMaterial color="#202824" roughness={1}/></mesh>
  <Hill position={[-6,-.35,-5]} scale={[4,1.6,5]} color="#39483d"/><Hill position={[6,-.4,-10]} scale={[5,2,6]} color="#303e38"/><Hill position={[-5,-.6,-17]} scale={[5,2,5]} color="#514438"/>
  {/* Layered paper-cut mountain peaks sit behind the trail, keeping the original palette. */}
  <MountainPeak position={[-6.8,-.65,-8.2]} scale={[1.6,1.15,1.35]} tone="#435449"/>
  <MountainPeak position={[5.5,-.72,-11.8]} scale={[1.9,1.35,1.55]} tone="#3d5147"/>
  <MountainPeak position={[-5.4,-.78,-17.5]} scale={[2.05,1.45,1.7]} tone="#4b594b"/>
  <MountainPeak position={[5.9,-.8,-19.2]} scale={[2.2,1.5,1.8]} tone="#465649"/>
  <mesh geometry={trail} receiveShadow><meshStandardMaterial color="#8b6b4b" roughness={1} side={THREE.DoubleSide} flatShading/></mesh>
  {/* Exposed mountain trail: rock faces flank the path, with no arch, roof, or tunnel. */}
  {Array.from({length:22},(_,i)=>{const u=.12+i*.035;const p=path.getPointAt(Math.min(.98,u));const tangent=path.getTangentAt(Math.min(.98,u));return <group key={i} position={[p.x,p.y,p.z]} rotation={[0,Math.atan2(tangent.x,tangent.z),0]}>
   {[-1,1].map((side,j)=><group key={side} position={[side*(1.65+(i%3)*.12),-.08,0]}>
    <mesh position={[0,.55,0]} castShadow receiveShadow scale={[.72+(i%2)*.16,1.05+(i%3)*.18,.82]}><icosahedronGeometry args={[1,1]}/><meshStandardMaterial color={j?(i%2?"#56645d":"#68766b"):(i%2?"#747b70":"#626e66")} roughness={1} flatShading/></mesh>
    <mesh position={[side*.35,1.18,-.12]} castShadow scale={[.48,.66,.58]}><dodecahedronGeometry args={[1,0]}/><meshStandardMaterial color="#85877a" roughness={1} flatShading/></mesh>
    <mesh position={[-side*.28,.22,.38]} castShadow scale={[.42,.38,.48]}><icosahedronGeometry args={[1,0]}/><meshStandardMaterial color="#4b5b53" roughness={1} flatShading/></mesh>
   </group>)}
  </group>;})}
  {/* Dense conifers follow both sides of the winding path like a mountain forest. */}
  {Array.from({length:27},(_,i)=>{const u=.025+i*.035,p=path.getPointAt(u),tangent=path.getTangentAt(u),side=new THREE.Vector3(tangent.z,0,-tangent.x).normalize();return <group key={i}>
   {[-1,1].map((sign,j)=><Tree key={sign} position={[p.x+side.x*sign*(2.75+(i%4)*.42),-.1,p.z+side.z*sign*(2.75+(i%4)*.42)]} scale={.72+((i+j)%4)*.16} tone={(i+j)%2?"#536d5a":"#64775d"}/>)}
   {i%3===0&&<Tree position={[p.x+side.x*(i%2?4.65:-4.65),-.12,p.z+side.z*(i%2?4.65:-4.65)]} scale={.62+(i%4)*.12} tone="#536d5a"/>}
  </group>;})}
  {/* Small trail-edge stones make the route read as a footpath rather than a tube. */}
  {Array.from({length:34},(_,i)=>{const u=.035+i*.027,p=path.getPointAt(u),tangent=path.getTangentAt(u),side=new THREE.Vector3(tangent.z,0,-tangent.x).normalize(),sign=i%2?1:-1;return <mesh key={i} position={[p.x+side.x*sign*.63,p.y+.045,p.z+side.z*sign*.63]} rotation={[.08,i*.7,.12]} scale={[.15+(i%3)*.035,.075,.12+(i%2)*.025]} castShadow><dodecahedronGeometry args={[1,0]}/><meshStandardMaterial color={i%2?"#786f5c":"#94836a"} roughness={1} flatShading/></mesh>;})}
  <Cloud position={[-4,4,-3]} scale={1.1}/><Cloud position={[4.5,5,-9]} scale={.8}/><Cloud position={[-3.5,4.5,-16]} scale={1.2}/>
  <Float speed={1.1} rotationIntensity={.08} floatIntensity={.16}><mesh position={[-3.4,1.9,-2]}><dodecahedronGeometry args={[.52,0]}/><meshStandardMaterial color="#b89a60" roughness={1} flatShading/></mesh></Float>
  <group ref={traveller}><Traveller/></group><Hill position={[0,-.7,-24]} scale={[12,2.8,7]} color="#35443a"/>
 </group>
}