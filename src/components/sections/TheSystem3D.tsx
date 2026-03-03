import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ScrollControls, useScroll, RoundedBox, Html, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';

// Each individual layer of the phone
const PhoneLayer = ({ position, label, color, scrollOffset, index }: any) => {
    const ref = useRef<THREE.Mesh>(null);
    const scroll = useScroll();

    useFrame(() => {
        if (!ref.current) return;

        // The higher the index, the more it separates on Z axis based on scroll
        const separation = scroll.offset * scrollOffset;

        // Animate Z position
        ref.current.position.z = THREE.MathUtils.lerp(
            ref.current.position.z,
            position[2] + separation,
            0.1
        );

        // Fade opacity based on separation
        if (ref.current.material instanceof THREE.MeshPhysicalMaterial) {
            ref.current.material.opacity = THREE.MathUtils.lerp(
                ref.current.material.opacity,
                scroll.offset > 0.1 ? 0.9 : 0.4,
                0.1
            );
        }
    });

    return (
        <group position={position}>
            <RoundedBox ref={ref} args={[3, 6, 0.1]} radius={0.3} smoothness={4}>
                <meshPhysicalMaterial
                    color={color}
                    transmission={0.9}
                    opacity={0.4}
                    transparent
                    roughness={0.1}
                    thickness={0.5}
                    ior={1.5}
                />

                {/* Layer Label - Only visible when scrolling down */}
                <Html transform position={[1.8, 0, 0]} className="pointer-events-none w-64">
                    {scroll.offset > 0.15 && (
                        <div className="bg-dark-primary/60 backdrop-blur-md border border-white/10 p-4 rounded-xl text-left animate-in fade-in slide-in-from-left-4 duration-500">
                            <h4 className="text-brand-cyan text-sm tracking-widest uppercase mb-1">{`Camada 0${index + 1}`}</h4>
                            <p className="text-white font-display text-lg">{label}</p>
                        </div>
                    )}
                </Html>
            </RoundedBox>
        </group>
    );
};

const Scene = () => {
    const { width } = useThree((state) => state.viewport);
    const isMobile = width < 5;

    return (
        <group position={isMobile ? [0, 0, 0] : [0, 0, 0]} rotation={[0.4, -0.5, 0]}>
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                {/* Base Phone Body */}
                <RoundedBox position={[0, 0, -0.2]} args={[3.1, 6.1, 0.3]} radius={0.35} smoothness={4}>
                    <meshStandardMaterial color="#080C0E" metalness={0.9} roughness={0.2} />
                </RoundedBox>

                {/* 3 Glass Layers that separate on scroll */}
                <PhoneLayer
                    index={0}
                    position={[0, 0, 0]}
                    label="Integração de Dados (Wearables)"
                    color="#3BBFCF"
                    scrollOffset={1}
                />
                <PhoneLayer
                    index={1}
                    position={[0, 0, 0.1]}
                    label="Processamento e Algoritmo"
                    color="#8BB8D4"
                    scrollOffset={2.5}
                />
                <PhoneLayer
                    index={2}
                    position={[0, 0, 0.2]}
                    label="Protocolo Individualizado (Output)"
                    color="#A8D5B5"
                    scrollOffset={4}
                />
            </Float>
        </group>
    );
};

export const TheSystem3D = () => {
    return (
        <section id="o-sistema" className="relative h-[200vh] w-full bg-dark-primary border-t border-white/5">

            {/* Sticky Container for 3D Canvas */}
            <div className="sticky top-0 w-full h-screen flex flex-col items-center justify-center overflow-hidden">

                {/* Section Header */}
                <div className="absolute top-32 left-1/2 -translate-x-1/2 text-center z-20 pointer-events-none w-full px-4">
                    <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tighter mb-4">
                        <span className="text-glow">O Sistema</span>
                    </h2>
                    <p className="text-slate-400 font-light text-lg">
                        A tecnologia invisível que traduz seu esforço em resultado. Role para decodificar.
                    </p>
                </div>

                {/* 3D Canvas */}
                <div className="w-full h-full absolute inset-0 z-10">
                    <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
                        <ambientLight intensity={0.5} />
                        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                        <ScrollControls pages={2} damping={0.2}>
                            <Scene />
                        </ScrollControls>
                        <Environment preset="city" />
                    </Canvas>
                </div>

            </div>
        </section>
    );
};
