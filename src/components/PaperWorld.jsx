import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, useScroll } from "@react-three/drei";
import * as THREE from "three";

function Tree({position,scale=1,tone="#536d5a"}){return <group position={position} scale={scale}><mesh position={[0,.48,0]} castShadow><cylinderGeometry args={[.07,.11,.95,5]}/><meshStandardMaterial color="#80634f" roughness={1}/></mesh><mesh position={[0,1.12,0]} castShadow><coneGeometry args={[.62,1.15,6]}/><meshStandardMaterial color={tone} roughness={1} flatShading/></mesh><mesh position={[0,1.55,.02]}><coneGeometry args={[.43,.88,6]}/><meshStandardMaterial color="#647c68" roughness={1} flatShading/></mesh></group>}
function Hill({position,scale,color}){return <mesh position={position} scale={scale} castShadow receiveShadow><sphereGeometry args={[1,8,6]}/><meshStandardMaterial color={color} roughness={1} flatShading/></mesh>}
function Cloud({position,scale=1}){return <group position={position} scale={scale}>{[[0,0,0],[-.42,-.06,0],[.4,-.04,0],[.1,.2,0]].map((p,i)=><mesh key={i} position={p}><sphereGeometry args={[.38,8,6]}/><meshStandardMaterial color="#aeb8a8" roughness={1} flatShading/></mesh>)}</group>}
function Traveller(){const ref=useRef();useFrame(({clock})=>{if(ref.current)ref.current.rotation.z=Math.sin(clock.elapsedTime*1.5)*.022});return <group ref={ref}><mesh position={[0,.34,0]} castShadow><sphereGeometry args={[.34,10,8]}/><meshStandardMaterial color="#e5e4d9" roughness={1} flatShading/></mesh><mesh position={[0,.82,0]} castShadow><sphereGeometry args={[.245,10,8]}/><meshStandardMaterial color="#f0eee3" roughness={1} flatShading/></mesh><mesh position={[0,1.18,0]} castShadow><cylinderGeometry args={[.19,.19,.12,8]}/><meshStandardMaterial color="#a66f50" roughness={1} flatShading/></mesh><mesh position={[0,1.31,0]} castShadow><cylinderGeometry args={[.12,.16,.2,8]}/><meshStandardMaterial color="#39483d" roughness={1} flatShading/></mesh><mesh position={[-.085,.86,.205]}><sphereGeometry args={[.025,6,6]}/><meshBasicMaterial color="#242a26"/></mesh><mesh position={[.085,.86,.205]}><sphereGeometry args={[.025,6,6]}/><meshBasicMaterial color="#242a26"/></mesh><mesh position={[0,.82,.25]} rotation={[Math.PI/2,0,0]}><coneGeometry args={[.065,.25,6]}/><meshStandardMaterial color="#d58a55" roughness={1} flatShading/></mesh><mesh position={[0,.59,.01]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.3,.055,5,12]}/><meshStandardMaterial color="#b87859" roughness={1} flatShading/></mesh><mesh position={[0,.04,.02]}><boxGeometry args={[.48,.12,.32]}/><meshStandardMaterial color="#b89a60" roughness={1} flatShading/></mesh></group>}
export function PaperWorld(){
 const scroll=useScroll(),traveller=useRef(),mouseRig=useRef();
 const { size } = useThree();
 const path=useMemo(()=>new THREE.CatmullRomCurve3([new THREE.Vector3(-1.8,.15,3),new THREE.Vector3(1.7,.15,0),new THREE.Vector3(-1.4,.15,-3),new THREE.Vector3(1.8,.15,-6),new THREE.Vector3(-1.6,.15,-9),new THREE.Vector3(1.5,.15,-12),new THREE.Vector3(-1.5,.15,-15),new THREE.Vector3(0,.15,-19)]),[]);
 const road=useMemo(()=>new THREE.TubeGeometry(path,180,.72,8,false),[path]);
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
  <mesh geometry={road} receiveShadow><meshStandardMaterial color="#65513d" roughness={1} flatShading/></mesh>
  {/* A small timber tunnel sits on the back bend, kept in the side of the composition so the snowman remains visible as he passes through. */}
  {Array.from({length:5},(_,i)=>{const u=.39+i*.045;const p=path.getPointAt(u);const tangent=path.getTangentAt(u);return <group key={i} position={[p.x,p.y+1.12,p.z]} rotation={[0,Math.atan2(tangent.x,tangent.z),0]}><mesh castShadow><torusGeometry args={[1.12,.13,7,16]}/><meshStandardMaterial color="#80634f" roughness={1} flatShading/></mesh><mesh position={[0,.02,-.035]}><torusGeometry args={[.94,.035,5,16]}/><meshStandardMaterial color="#b89a60" roughness={1} flatShading/></mesh></group>;})}
  {Array.from({length:18},(_,i)=><Tree key={i} position={[Math.sin(i*2.4)*5.3,-.1,-i*1.2+2]} scale={.65+(i%3)*.18} tone={i%2?"#536d5a":"#64775d"}/>)}
  <Cloud position={[-4,4,-3]} scale={1.1}/><Cloud position={[4.5,5,-9]} scale={.8}/><Cloud position={[-3.5,4.5,-16]} scale={1.2}/>
  <Float speed={1.1} rotationIntensity={.08} floatIntensity={.16}><mesh position={[-3.4,1.9,-2]}><dodecahedronGeometry args={[.52,0]}/><meshStandardMaterial color="#b89a60" roughness={1} flatShading/></mesh></Float>
  <group ref={traveller}><Traveller/></group><Hill position={[0,-.7,-24]} scale={[12,2.8,7]} color="#35443a"/>
 </group>
}