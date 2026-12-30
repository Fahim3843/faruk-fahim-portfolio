'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, Sparkles } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

function Sculpture() {
  const root = useRef<THREE.Group>(null);
  const knot = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const crystal = useRef<THREE.Mesh>(null);
  const beads = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const beadData = useMemo(() => Array.from({length: 48}, (_,i) => ({a:i*2.399, r:1.9+(i%9)*.105, y:Math.sin(i*1.7)*1.35, s:.018+(i%4)*.009})), []);
  const scroll = useRef(0);
  useEffect(() => {
    const update = () => { const max = document.documentElement.scrollHeight - window.innerHeight; scroll.current = max > 0 ? window.scrollY/max : 0; };
    update(); window.addEventListener('scroll', update, {passive:true}); window.addEventListener('resize', update);
    return () => {window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};
  }, []);
  useFrame((state, delta) => {
    const p = scroll.current;
    if (root.current) { root.current.rotation.y += delta*.105; root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, .08 + p*.48, 3, delta); root.current.position.y = THREE.MathUtils.damp(root.current.position.y, .04 + Math.sin(state.clock.elapsedTime*.45)*.09 - p*.18, 3, delta); root.current.scale.setScalar(THREE.MathUtils.damp(root.current.scale.x, 1 - p*.18, 3, delta)); }
    if (knot.current) { knot.current.rotation.x += delta*.12; knot.current.rotation.z = p*1.1; knot.current.scale.setScalar(1-p*.2); }
    if (ringA.current) { ringA.current.rotation.x = .95 + p*1.1; ringA.current.rotation.y += delta*.16; ringA.current.position.x = -.1-p*.55; }
    if (ringB.current) { ringB.current.rotation.y = .75-p*.9; ringB.current.rotation.z += delta*.12; ringB.current.position.x = .1+p*.55; }
    if (crystal.current) { crystal.current.visible = p > .37; crystal.current.rotation.y += delta*.18; crystal.current.scale.setScalar(p>.37 ? .7 + Math.min(1,(p-.37)*2)*.45 : .001); }
    if (beads.current) beadData.forEach((b,i) => { const wave = Math.sin(b.a*2+state.clock.elapsedTime*.35)*.17; dummy.position.set(Math.cos(b.a)*b.r, b.y+wave, Math.sin(b.a)*b.r); dummy.scale.setScalar(b.s*(.9+Math.sin(state.clock.elapsedTime+i)*.12)); dummy.updateMatrix(); beads.current!.setMatrixAt(i,dummy.matrix); });
    if (beads.current) beads.current.instanceMatrix.needsUpdate = true;
  });
  return <group ref={root} position={[1.75,.02,0]}>
    <Float speed={.65} rotationIntensity={.12} floatIntensity={.2}>
      <mesh ref={knot}>
        <torusKnotGeometry args={[.82,.19,128,18,2,3]} />
        <meshPhysicalMaterial color="#9bbda8" metalness={.48} roughness={.22} clearcoat={1} clearcoatRoughness={.12} envMapIntensity={1.35} />
      </mesh>
      <mesh ref={ringA}>
        <torusGeometry args={[1.3,.035,12,128]} />
        <meshStandardMaterial color="#d6e2d8" metalness={.75} roughness={.2} />
      </mesh>
      <mesh ref={ringB}>
        <torusGeometry args={[1.58,.022,10,128]} />
        <meshStandardMaterial color="#4b8c68" metalness={.55} roughness={.25} />
      </mesh>
      <mesh ref={crystal}>
        <icosahedronGeometry args={[.95,1]} />
        <MeshTransmissionMaterial color="#d4e8d9" transmission={.88} thickness={1.2} roughness={.12} ior={1.25} chromaticAberration={.025} />
      </mesh>
    </Float>
    <instancedMesh ref={beads} args={[undefined,undefined,beadData.length]}>
      <sphereGeometry args={[1,10,10]} />
      <meshStandardMaterial color="#4e9870" metalness={.25} roughness={.32} />
    </instancedMesh>
    <Sparkles count={28} scale={[4.8,3.8,2.8]} size={1.8} speed={.22} opacity={.4} color="#82ae91" />
  </group>;
}
export default function Scene() {
  return <div className="scene-shell" aria-hidden="true"><Canvas camera={{position:[0,0,7.2],fov:42}} dpr={[1,1.25]} gl={{antialias:false,alpha:true,powerPreference:'high-performance'}}><Suspense fallback={null}><ambientLight intensity={1.35}/><hemisphereLight args={['#f5fff7','#a9c6b2',1.2]}/><directionalLight position={[4,5,5]} intensity={2.4} color="#ffffff"/><pointLight position={[-3,1,2]} intensity={1.5} color="#6aab80"/><pointLight position={[3,-2,-2]} intensity={1.2} color="#d5e7d9"/><Sculpture/><Environment preset="studio" /></Suspense></Canvas></div>;
}
