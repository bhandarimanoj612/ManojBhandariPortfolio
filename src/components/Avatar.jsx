import { useEffect, useRef } from "react";
import { useAnimations, useFBX, useGLTF } from "@react-three/drei";

export function Avatar({ animation = "Greeting", onClick, wireframe = false, ...props }) {
  const group = useRef();
  const { nodes, materials } = useGLTF("/models/664f332951f645a816a09f5e.glb");
  const { animations: greeting } = useFBX("/animations/Greeting.fbx");
  const { animations: fallLoop } = useFBX("/animations/FallBLoop.fbx");
  const { animations: highGreeting } = useFBX("/animations/HGreeting.fbx");
  const { animations: pool } = useFBX("/animations/Pool.fbx");
  const { animations: swing } = useFBX("/animations/Swing.fbx");
  const { animations: dice } = useFBX("/animations/Dice.fbx");

  greeting[0].name = "Greeting";
  fallLoop[0].name = "FallBLoop";
  highGreeting[0].name = "HGreeting";
  pool[0].name = "Pool";
  swing[0].name = "Swing";
  dice[0].name = "Dice";

  const { actions } = useAnimations(
    [greeting[0], fallLoop[0], highGreeting[0], pool[0], swing[0], dice[0]],
    group
  );

  useEffect(() => {
    const action = actions?.[animation];
    if (!action) return undefined;
    action.reset().fadeIn(0.45).play();
    return () => action.fadeOut(0.3);
  }, [actions, animation]);

  useEffect(() => {
    Object.values(materials).forEach((material) => {
      material.wireframe = wireframe;
    });
  }, [materials, wireframe]);

  return (
    <group {...props} ref={group} dispose={null} onClick={onClick}>
      <primitive object={nodes.Hips} />
      <skinnedMesh geometry={nodes.Wolf3D_Hair.geometry} material={materials.Wolf3D_Hair} skeleton={nodes.Wolf3D_Hair.skeleton} />
      <skinnedMesh geometry={nodes.Wolf3D_Glasses.geometry} material={materials.Wolf3D_Glasses} skeleton={nodes.Wolf3D_Glasses.skeleton} />
      <skinnedMesh geometry={nodes.Wolf3D_Body.geometry} material={materials.Wolf3D_Body} skeleton={nodes.Wolf3D_Body.skeleton} />
      <skinnedMesh geometry={nodes.Wolf3D_Outfit_Bottom.geometry} material={materials.Wolf3D_Outfit_Bottom} skeleton={nodes.Wolf3D_Outfit_Bottom.skeleton} />
      <skinnedMesh geometry={nodes.Wolf3D_Outfit_Footwear.geometry} material={materials.Wolf3D_Outfit_Footwear} skeleton={nodes.Wolf3D_Outfit_Footwear.skeleton} />
      <skinnedMesh geometry={nodes.Wolf3D_Outfit_Top.geometry} material={materials.Wolf3D_Outfit_Top} skeleton={nodes.Wolf3D_Outfit_Top.skeleton} />
      <skinnedMesh name="EyeLeft" geometry={nodes.EyeLeft.geometry} material={materials.Wolf3D_Eye} skeleton={nodes.EyeLeft.skeleton} morphTargetDictionary={nodes.EyeLeft.morphTargetDictionary} morphTargetInfluences={nodes.EyeLeft.morphTargetInfluences} />
      <skinnedMesh name="EyeRight" geometry={nodes.EyeRight.geometry} material={materials.Wolf3D_Eye} skeleton={nodes.EyeRight.skeleton} morphTargetDictionary={nodes.EyeRight.morphTargetDictionary} morphTargetInfluences={nodes.EyeRight.morphTargetInfluences} />
      <skinnedMesh name="Wolf3D_Head" geometry={nodes.Wolf3D_Head.geometry} material={materials.Wolf3D_Skin} skeleton={nodes.Wolf3D_Head.skeleton} morphTargetDictionary={nodes.Wolf3D_Head.morphTargetDictionary} morphTargetInfluences={nodes.Wolf3D_Head.morphTargetInfluences} />
      <skinnedMesh name="Wolf3D_Teeth" geometry={nodes.Wolf3D_Teeth.geometry} material={materials.Wolf3D_Teeth} skeleton={nodes.Wolf3D_Teeth.skeleton} />
    </group>
  );
}

useGLTF.preload("/models/664f332951f645a816a09f5e.glb");
