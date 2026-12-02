import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, useScroll } from "@react-three/drei";
import * as THREE from "three";

function Tree({position,scale=1,tone="#718a70"}){return <group position={position} scale={scale}><mesh position={[0,.48,0]} castShadow><cylinderGeometry args={[.07,.11,.95,5]}/><meshStandardMaterial color="#a87854" roughness={1}/></mesh><mesh position={[0,1.12,0]} castShadow><coneGeometry args={[.62,1.15,6]}/><meshStandardMaterial color={tone} roughness={1} flatShading/></mesh><mesh position={[0,1.55,.02]}><coneGeometry args={[.43,.88,6]}/><meshStandardMaterial color="#91a17a" roughness={1} flatShading/></mesh></group>}
function Hill({position,scale,color}){return <mesh position={position} scale={scale} castShadow receiveShadow><sphereGeometry args={[1,8,6]}/><meshStandardMaterial color={color} roughness={1} flatShading/></mesh>}
function Cloud({position,scale=1}){return <group position={position} scale={scale}>{[[0,0,0],[-.42,-.06,0],[.4,-.04,0],[.1,.2,0]].map((p,i)=><mesh key={i} position={p}><sphereGeometry args={[.38,8,6]}/><meshStandardMaterial color="#fffaf0" roughness={1} flatShading/></mesh>)}</group>}
function Traveller(){const ref=useRef();useFrame(({clock})=>{if(ref.current)ref.current.rotation.z=Math.sin(clock.elapsedTime*2.2)*.035});return <group ref={ref}><mesh position={[0,.3,0]} castShadow><capsuleGeometry args={[.25,.48,4,7]}/><meshStandardMaterial color="#d66f4d" roughness={1} flatShading/></mesh><mesh position={[0,.78,0]} castShadow><sphereGeometry args={[.25,9,7]}/><meshStandardMaterial color="#e7b88c" roughness={1} flatShading/></mesh><mesh position={[-.09,.82,.2]}><sphereGeometry args={[.025,6,6]}/><meshBasicMaterial color="#39342e"/></mesh><mesh position={[.09,.82,.2]}><sphereGeometry args={[.025,6,6]}/><meshBasicMaterial color="#39342e"/></mesh><mesh position={[0,.05,.02]}><boxGeometry args={[.46,.12,.3]}/><meshStandardMaterial color="#f1c65c" roughness={1} flatShading/></mesh></group>}
export function PaperWorld(){
 const scroll=useScroll(),traveller=useRef();
 const path=useMemo(()=>new THREE.CatmullRomCurve3([new THREE.Vector3(-1.8,.15,3),new THREE.Vector3(1.7,.15,0),new THREE.Vector3(-1.4,.15,-3),new THREE.Vector3(1.8,.15,-6),new THREE.Vector3(-1.6,.15,-9),new THREE.Vector3(1.5,.15,-12),new THREE.Vector3(-1.5,.15,-15),new THREE.Vector3(0,.15,-19)]),[]);
 const road=useMemo(()=>new THREE.TubeGeometry(path,180,.72,8,false),[path]);
 useFrame(()=>{const t=scroll.offset;if(traveller.current){const p=path.getPointAt(Math.min(.999,t));traveller.current.position.set(p.x,p.y,p.z);traveller.current.rotation.y=Math.sin(t*Math.PI*8)*.12;}});
 return <group>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.14,-8]} receiveShadow><planeGeometry args={[200,200]}/><meshStandardMaterial color="#e9e0cc" roughness={1}/></mesh>
  <Hill position={[-6,-.35,-5]} scale={[4,1.6,5]} color="#c5c5a0"/><Hill position={[6,-.4,-10]} scale={[5,2,6]} color="#b7c2a0"/><Hill position={[-5,-.6,-17]} scale={[5,2,5]} color="#d5b58b"/>
  <mesh geometry={road} receiveShadow><meshStandardMaterial color="#d5a66e" roughness={1} flatShading/></mesh>
  {Array.from({length:18},(_,i)=><Tree key={i} position={[Math.sin(i*2.4)*5.3,-.1,-i*1.2+2]} scale={.65+(i%3)*.18} tone={i%2?"#718a70":"#87966d"}/>)}
  <Cloud position={[-4,4,-3]} scale={1.1}/><Cloud position={[4.5,5,-9]} scale={.8}/><Cloud position={[-3.5,4.5,-16]} scale={1.2}/>
  <Float speed={1.1} rotationIntensity={.08} floatIntensity={.16}><mesh position={[-3.4,1.9,-2]}><dodecahedronGeometry args={[.52,0]}/><meshStandardMaterial color="#e8b957" roughness={1} flatShading/></mesh></Float>
  <group ref={traveller}><Traveller/></group><Hill position={[0,-.7,-24]} scale={[12,2.8,7]} color="#a9b69a"/>
 </group>
}