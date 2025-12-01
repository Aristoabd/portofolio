"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const LineMaterial = new THREE.LineBasicMaterial({
    color: 0x00e6e6,
    linewidth: 1,
    transparent: true,
    opacity: 0.2,
    blending: THREE.AdditiveBlending,
});

const GridLines = () => {
    const meshRef = useRef();
    const lineCount = 100;
    const gridSize = 15;
    const segmentCount = 50;

    const { positions } = useMemo(() => {
        const positions = [];

        const totalLineSegments = lineCount * segmentCount * 3 * 2;
        const linePositions = new Float32Array(totalLineSegments);

        let idx = 0;
        for (let i = 0; i < lineCount; i++) {
            for (let j = 0; j < segmentCount; j++) {
                const xOffset = (Math.random() - 0.5) * 0.5;
                const yOffset = (Math.random() - 0.5) * 0.5;
                const zOffset = (Math.random() - 0.5) * 0.5;

                linePositions[idx++] = -gridSize / 2 + (i / lineCount) * gridSize + xOffset;
                linePositions[idx++] = 0 + yOffset;
                linePositions[idx++] = -gridSize / 2 + (j / segmentCount) * gridSize + zOffset;

                linePositions[idx++] = -gridSize / 2 + (i / lineCount) * gridSize + xOffset + (Math.random() - 0.5) * 0.5;
                linePositions[idx++] = 0 + yOffset + (Math.random() - 0.5) * 0.5;
                linePositions[idx++] = -gridSize / 2 + ((j + 1) / segmentCount) * gridSize + zOffset;
            }
        }

        return { positions: linePositions };
    }, [lineCount, gridSize, segmentCount]);

    useFrame(({ clock }) => {
        if (meshRef.current) {
            const time = clock.getElapsedTime();
            const positionsArray = meshRef.current.geometry.attributes.position.array;

            for (let i = 0; i < positionsArray.length / 3; i++) {
                positionsArray[i * 3 + 1] = Math.sin(time * 0.5 + i * 0.1) * 0.2;

                const flickerFactor = Math.sin(time * 5 + i * 0.5) * 0.5 + 0.5;
                const finalOpacity = 0.1 + flickerFactor * 0.2;
                LineMaterial.opacity = finalOpacity;
            }
            meshRef.current.geometry.attributes.position.needsUpdate = true;

            meshRef.current.rotation.y += 0.0002;
            meshRef.current.rotation.x += 0.0001;
        }
    });

    return (
        <lineSegments ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={positions.length / 3}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <primitive attach="material" object={LineMaterial} />
        </lineSegments>
    );
};

const GlobalGridBackground = () => {
    return (
        <Canvas
            camera={{ position: [0, 0, 10], fov: 75 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 1
            }}
        >
            <color attach="background" args={['#000000']} />
            <GridLines />
        </Canvas>
    );
};

export default GlobalGridBackground;