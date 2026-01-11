import { useRef, Suspense, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

function Globe() {
    const meshRef = useRef();
    const innerRef = useRef();
    
    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.005;
            meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
        }
        if (innerRef.current) {
            innerRef.current.rotation.y -= 0.003;
        }
    });

    return (
        <>
            {/* Outer Globe */}
            <mesh ref={meshRef}>
                <sphereGeometry args={[1.5, 64, 64]} />
                <meshStandardMaterial
                    color="#3b82f6"
                    roughness={0.4}
                    metalness={0.3}
                    transparent
                    opacity={0.6}
                    emissive="#2563eb"
                    emissiveIntensity={0.2}
                />
            </mesh>
            
            {/* Inner Globe */}
            <mesh ref={innerRef}>
                <sphereGeometry args={[1.3, 64, 64]} />
                <meshStandardMaterial
                    color="#2563eb"
                    roughness={0.3}
                    metalness={0.5}
                    transparent
                    opacity={0.4}
                />
            </mesh>
            
            {/* Grid Lines */}
            <mesh>
                <sphereGeometry args={[1.51, 32, 32]} />
                <meshBasicMaterial
                    color="#60a5fa"
                    wireframe
                    transparent
                    opacity={0.2}
                />
            </mesh>
        </>
    );
}

function Globe3D() {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return (
            <div style={{ 
                position: 'absolute', 
                top: '50%', 
                left: '50%', 
                transform: 'translate(-50%, -50%)',
                width: '500px',
                height: '500px',
                zIndex: 0,
                pointerEvents: 'none',
                opacity: 0.3
            }}>
                <div style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, rgba(37, 99, 235, 0.1) 100%)',
                    border: '2px solid rgba(59, 130, 246, 0.2)',
                    animation: 'spin 20s linear infinite'
                }}></div>
                <style>{`
                    @keyframes spin {
                        from { transform: rotate(0deg); }
                        to { transform: rotate(360deg); }
                    }
                `}</style>
            </div>
        );
    }

    return (
        <div style={{ 
            position: 'absolute', 
            top: '50%', 
            left: '50%', 
            transform: 'translate(-50%, -50%)',
            width: '500px',
            height: '500px',
            zIndex: 0,
            pointerEvents: 'none',
            opacity: 0.7
        }}>
            <Suspense fallback={
                <div style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, rgba(37, 99, 235, 0.1) 100%)',
                    border: '2px solid rgba(59, 130, 246, 0.2)'
                }}></div>
            }>
                <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                    <ambientLight intensity={0.6} />
                    <pointLight position={[10, 10, 10]} intensity={1} />
                    <pointLight position={[-10, -10, -10]} intensity={0.4} color="#3b82f6" />
                    <Globe />
                    <OrbitControls 
                        enableZoom={false} 
                        enablePan={false}
                        autoRotate
                        autoRotateSpeed={0.8}
                        enableDamping={false}
                    />
                </Canvas>
            </Suspense>
        </div>
    );
}

export default Globe3D;
