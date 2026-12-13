import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, RenderPass, EffectPass, ToneMappingEffect, ToneMappingMode, BloomEffect } from "postprocessing";
const Post: React.FC = () => {
  const { gl, scene, camera, size } = useThree();
  const comp = useMemo(() => { const c = new EffectComposer(gl, { multisampling: 4, frameBufferType: THREE.HalfFloatType });
    c.addPass(new RenderPass(scene, camera)); c.addPass(new EffectPass(camera, new BloomEffect(), new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }))); return c; }, [gl, scene, camera]);
  useEffect(() => { comp.setSize(size.width, size.height); }, [comp, size]);
  useFrame(() => { comp.render(); }, 1);
  return null;
};
const C: React.FC = () => { const f = useCurrentFrame(); return (
  <ThreeCanvas width={1080} height={1920} camera={{ position: [0, 0, 5] }}>
    <ambientLight intensity={1} /><mesh rotation={[f / 20, f / 30, 0]}><boxGeometry args={[2, 2, 2]} /><meshStandardMaterial color="red" /></mesh>
    <Post />
  </ThreeCanvas>); };
registerRoot(() => <Composition id="BridgeShort" component={C} durationInFrames={60} fps={30} width={1080} height={1920} />);
