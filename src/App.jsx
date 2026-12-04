import { Canvas, useFrame } from '@react-three/fiber'
import { useRef, useState, useEffect } from 'react'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

function RotatingBoxBlue() {
  const meshRef = useRef()
  useFrame((state, delta) => {
  
    meshRef.current.rotation.z += delta * 1.5
  })
  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[5, 5, 3]} />
      <meshStandardMaterial color="blue" />
    </mesh>
    
    
  )
}

function RotatingBox() {
  const meshRef = useRef()
  useFrame((state, delta) => {

    meshRef.current.rotation.z += delta * -1.5
    
  })
return (
    <mesh ref={meshRef}>
      <boxGeometry args={[7, 7, 2.5]} />
      <meshStandardMaterial color="Pink" />
    </mesh>


  )
}

function CameraRig({ children }) {
  const [pointerActive, setPointerActive] = useState(true)
  useEffect(() => {
    
    const handleLeave = () => setPointerActive(false)
    const handleMove = () => setPointerActive(true)
    window.addEventListener('pointerleave', handleLeave)
    window.addEventListener('pointermove', handleMove)
    return () => {
      window.removeEventListener('pointerleave', handleLeave)
      window.removeEventListener('pointermove', handleMove)
    }
  }, [])
  return <>{children}</>
}

export default function App() {
  return (
    <div className="w-screen h-screen bg-white relative">
      <Canvas camera={{ position: [0, 0, 10] }}>
        <RotatingBoxBlue />
        <RotatingBox />
        <CameraRig>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <RotatingBox />
          <Text position={[0, 0, 4]} color="orange" fontSize={2}>
           N I T I S A K
          </Text>
        </CameraRig>
      </Canvas>
    </div>
  )
}





