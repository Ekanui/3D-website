import { Canvas, useFrame } from '@react-three/fiber'
import { useRef, useState, useEffect, Suspense } from 'react'
import { Text, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
function Model() {
  const { scene } = useGLTF('/model.glb')
  return <primitive object={scene} scale={1.5} position={[0, -1, 0]} />
}
function FloatingStructure() {
  const group = useRef()
  useFrame((state, delta) => {
    group.current.rotation.y += delta * 0.1
    group.current.children[0].rotation.y += delta * 0.5
    group.current.children[1].rotation.y += delta * 0.3
  })
  return (
    <group ref={group}>
      <mesh>
        <dodecahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial color="#3b82f1"  />
      </mesh>
      {[
        { position: [3, 0, 0], materialColor: "yellow" },
        { position: [-3, 0, 0], materialColor: "cyan" }
      ].map(({ position, materialColor }) => (
        <mesh key={position} position={position}>
          <icosahedronGeometry args={[0.5, 0]} />
          <meshBasicMaterial color={materialColor} wireframe />
        </mesh>
      ))
      })
    </group>
  )
}
function SceneBackground() {
  return <></>
}
function CameraRig({ children }) {
  useFrame((state, delta) => {
    const { x, y } = state.pointer
    state.camera.rotation.x = THREE.MathUtils.lerp(state.camera.rotation.x, y * 0.1, 0.05)
    state.camera.rotation.y = THREE.MathUtils.lerp(state.camera.rotation.y, -x * 0.1, 0.05)
  })
  return <>{children}</>
}
export default function App() {
  return (
    <div className="relative w-full h-screen bg-slate-950 text-white overflow-hidden font-sans uppercase">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 10] }}>
          <CameraRig>
            <Suspense fallback={null}>
              <ambientLight intensity={0.3} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <FloatingStructure />
            </Suspense>
          </CameraRig>
        </Canvas>
      </div>
      {/* Game Menu UI */}
      <div className="relative z-10 w-full h-full p-12 flex flex-col justify-between pointer-events-none">
        <header className="pointer-events-auto">
          <h1 className="text-5xl font-black tracking-tighter">Nitisak HOUNGALOUNE</h1>
          <p className="text-blue-400 font-mono text-sm tracking-widest mt-2">// Computer Engineer</p>
        </header>
        <nav className="flex flex-col gap-4 w-64 pointer-events-auto">
          {[
            { title: "IoT Home Controller", desc: "C++ / MQTT" },
            { title: "Algorithm Visualizer", desc: "React / Logic" },
            { title: "Sentiment Analysis", desc: "Python / NN" },
          ].map((item, i) => (
            <button 
              key={i}
              className="group text-left border-l-4 border-slate-700 hover:border-blue-500 pl-6 py-4 bg-slate-900/40 backdrop-blur transition-all hover:translate-x-2"
            >
              <h3 className="text-lg font-bold group-hover:text-blue-400">{item.title}</h3>
              <p className="text-xs text-slate-500 font-mono">{item.desc}</p>
            </button>
          ))}
        </nav>
        <footer className="pointer-events-auto">
          <p className="text-slate-600 font-mono text-xs italic">System Status: Ready to build</p>
        </footer>
      </div>
    </div>
  )
}