'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import * as THREE from 'three';

function LiquidOrb() {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    ref.current.rotation.x = t * 0.2;
    ref.current.rotation.y = t * 0.4;

    ref.current.position.x = Math.sin(t * 0.5) * 0.2;
  });

  return (
    <Sphere args={[1.2, 256, 256]} ref={ref} scale={2.8}>
      <MeshDistortMaterial
        color="#9333ea"
        emissive="#7c3aed"
        emissiveIntensity={2}
        roughness={0}
        metalness={1}
        distort={0.7}
        speed={4}
      />
    </Sphere>
  );
}

export default function LiquidHero() {
  return (
    <section
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-black
        text-white
      "
    >
      {/* LEFT SIDE */}
      <div
        className="
          absolute
          left-0
          top-0
          h-full
          w-1/2
          overflow-hidden
        "
      >
        <img
          src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1800&auto=format&fit=crop"
          alt="Poor Artist"
          className="
            h-full
            w-full
            object-cover
            grayscale
            brightness-[0.22]
            scale-110
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-r
            from-black
            via-black/70
            to-transparent
          "
        />
      </div>

      {/* RIGHT SIDE */}
      <div
        className="
          absolute
          right-0
          top-0
          h-full
          w-1/2
          overflow-hidden
        "
      >
        <img
          src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1800&auto=format&fit=crop"
          alt="Successful Artist"
          className="
            h-full
            w-full
            object-cover
            scale-110
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-l
            from-purple-900/40
            via-transparent
            to-transparent
          "
        />
      </div>

      {/* CENTER LIQUID ENERGY */}
      <div
        className="
          absolute
          inset-0
          z-20
        "
      >
        <Canvas camera={{ position: [0, 0, 5] }}>
          {/* LIGHTS */}
          <ambientLight intensity={0.4} />

          <directionalLight
            position={[3, 2, 5]}
            intensity={3}
            color="#c084fc"
          />

          <pointLight position={[0, 0, 2]} intensity={6} color="#9333ea" />

          {/* ORB */}
          <LiquidOrb />
        </Canvas>
      </div>

      {/* CENTER GLOW */}
      <motion.div
        animate={{
          opacity: [0.5, 1, 0.5],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="
          absolute
          left-1/2
          top-1/2
          z-30
          h-[700px]
          w-[260px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-purple-500/20
          blur-[160px]
        "
      />

      {/* PARTICLES */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -120, 0],
            opacity: [0, 1, 0],
            x: [0, Math.random() * 100 - 50, 0],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            delay: i * 0.2,
          }}
          className="
            absolute
            z-30
            rounded-full
            bg-white
            blur-sm
          "
          style={{
            width: `${4 + i}px`,
            height: `${4 + i}px`,
            left: `${45 + Math.random() * 10}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
        />
      ))}

      {/* CONTENT */}
      <div
        className="
          relative
          z-40
          flex
          min-h-screen
          items-center
          px-6
          md:px-20
        "
      >
        <div className="max-w-4xl">
          {/* BADGE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="
              inline-flex
              items-center
              gap-3
              rounded-full
              border
              border-white/10
              bg-white/5
              px-6
              py-3
              backdrop-blur-2xl
            "
          >
            <div
              className="
                h-2
                w-2
                rounded-full
                bg-purple-400
              "
            />

            <span
              className="
                text-sm
                uppercase
                tracking-[0.3em]
                text-purple-300
              "
            >
              Cinematic Music Production
            </span>
          </motion.div>

          {/* HEADING */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.2,
              duration: 1,
            }}
            className="
              mt-10
              text-6xl
              font-black
              uppercase
              leading-[0.9]
              md:text-8xl
            "
          >
            Transforming
            <br />
            Unknown Artists
            <br />
            Into
            <br />
            <span
              className="
                bg-gradient-to-r
                from-purple-400
                via-fuchsia-500
                to-blue-400
                bg-clip-text
                text-transparent
              "
            >
              Music Legends.
            </span>
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="
              mt-10
              max-w-2xl
              text-xl
              leading-relaxed
              text-gray-300
              md:text-2xl
            "
          >
            Every artist starts in darkness. We transform passion into
            cinematic, industry-level success.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="
              mt-14
              flex
              flex-col
              gap-5
              md:flex-row
            "
          >
            <button
              className="
                rounded-full
                bg-gradient-to-r
                from-purple-500
                to-blue-500
                px-10
                py-5
                text-lg
                font-semibold
                shadow-[0_0_50px_rgba(168,85,247,0.6)]
                transition
                hover:scale-105
              "
            >
              Start Your Project
            </button>

            <button
              className="
                rounded-full
                border
                border-white/10
                bg-white/5
                px-10
                py-5
                text-lg
                font-semibold
                backdrop-blur-2xl
                transition
                hover:bg-white/10
              "
            >
              Explore Our Work
            </button>
          </motion.div>
        </div>
      </div>

      {/* NOISE TEXTURE */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.04]
          mix-blend-soft-light
          bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]
        "
      />
    </section>
  );
}
