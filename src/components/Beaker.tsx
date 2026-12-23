import { useMemo, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { VisualEffect } from "../data/reactions";

// Generates random bubble positions with deterministic seeding per render
function useParticles<T>(count: number, generator: (i: number) => T): T[] {
  return useMemo(() => Array.from({ length: count }, (_, i) => generator(i)), [count, generator]);
}

interface BeakerProps {
  liquidColor: string;
  effects: VisualEffect[];
  intensity: number;
  fillLevel: number; // 0-100
  precipitateColor?: string;
  animating: boolean;
  shake: boolean;
  isStirring: boolean;
}

export default function Beaker({
  liquidColor,
  effects,
  intensity,
  fillLevel,
  precipitateColor,
  animating,
  shake,
  isStirring,
}: BeakerProps) {
  const hasBubbles = effects.includes("bubbles") || effects.includes("fizz");
  const hasSmoke = effects.includes("smoke");
  const hasFlame = effects.includes("flame");
  const hasExplosion = effects.includes("explosion");
  const hasPrecipitate = effects.includes("precipitate") && precipitateColor;
  const hasGlow = effects.includes("glow");
  const hasSparks = effects.includes("sparks");
  const hasMist = effects.includes("mist");

  const bubbleCount = Math.min(16, Math.floor(intensity / 7));
  const smokeCount = Math.min(10, Math.floor(intensity / 10));
  const sparkCount = Math.min(12, Math.floor(intensity / 8));

  // Key to restart particle animations
  const [animKey, setAnimKey] = useState(0);
  useEffect(() => {
    if (animating) setAnimKey((k) => k + 1);
  }, [animating]);

  const bubbles = useParticles(animating ? bubbleCount : 0, (i) => ({
    id: i,
    left: 12 + ((i * 37) % 76),
    size: 3 + ((i * 13) % 9),
    delay: (i * 0.13) % 2,
    duration: 1.2 + ((i * 7) % 15) / 10,
  }));

  const smokeParticles = useParticles(animating ? smokeCount : 0, (i) => ({
    id: i,
    left: 20 + ((i * 29) % 60),
    size: 18 + ((i * 11) % 28),
    delay: (i * 0.2) % 2,
  }));

  const sparks = useParticles(animating ? sparkCount : 0, (i) => ({
    id: i,
    left: 30 + ((i * 23) % 40),
    delay: (i * 0.08) % 1.5,
    angle: (i * 47) % 360,
    distance: 30 + ((i * 13) % 40),
  }));

  const liquidHeight = Math.max(6, fillLevel * 0.72);
  const liquidTopY = 215 - liquidHeight * 1.6;

  return (
    <div className={`relative w-full h-full flex items-end justify-center ${shake ? "animate-shake" : ""}`}>
      {/* Ambient glow behind beaker */}
      {hasGlow && animating && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-full blur-3xl pointer-events-none"
          style={{ background: `radial-gradient(circle, ${liquidColor}40, transparent 70%)` }}
        />
      )}

      {/* Mist effect */}
      {hasMist && animating && (
        <div className="absolute inset-0 pointer-events-none z-20">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: [0, 0.5, 0], y: [-10, -60] }}
              transition={{ duration: 3, delay: i * 0.4, repeat: Infinity }}
              className="absolute rounded-full blur-xl"
              style={{
                left: `${20 + i * 15}%`,
                bottom: "60%",
                width: "60px",
                height: "60px",
                background: liquidColor,
              }}
            />
          ))}
        </div>
      )}

      {/* Explosion overlay */}
      <AnimatePresence>
        {hasExplosion && animating && (
          <>
            <motion.div
              key={`exp-core-${animKey}`}
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: [0, 2, 2.8, 0], opacity: [1, 1, 0.6, 0] }}
              transition={{ duration: 1.5, times: [0, 0.3, 0.6, 1] }}
              className="absolute bottom-[35%] left-1/2 -translate-x-1/2 z-30 pointer-events-none"
            >
              <div
                className="w-36 h-36 rounded-full"
                style={{
                  background: "radial-gradient(circle, #ffffff 0%, #ffd700 20%, #ff6b35 50%, #ff4757 80%, transparent 100%)",
                }}
              />
            </motion.div>
            {/* Shockwave rings */}
            {[0, 1].map((ring) => (
              <motion.div
                key={`exp-ring-${ring}-${animKey}`}
                initial={{ scale: 0, opacity: 0.8 }}
                animate={{ scale: [0, 3, 4], opacity: [0.8, 0.4, 0] }}
                transition={{ duration: 1, delay: ring * 0.15 }}
                className="absolute bottom-[35%] left-1/2 -translate-x-1/2 z-30 pointer-events-none"
              >
                <div className="w-24 h-24 rounded-full border-4 border-orange-400" />
              </motion.div>
            ))}
            {/* Debris particles */}
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={`debris-${i}-${animKey}`}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: (i % 2 === 0 ? 1 : -1) * (40 + i * 15),
                  y: -(60 + i * 20),
                  opacity: [1, 1, 0],
                  scale: [1, 0.5, 0],
                  rotate: i * 90,
                }}
                transition={{ duration: 1.2, delay: i * 0.05 }}
                className="absolute bottom-[40%] left-1/2 z-30 pointer-events-none w-2 h-2 rounded-full"
                style={{ background: i % 2 ? "#ffa502" : "#ff4757" }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Flame above beaker */}
      {hasFlame && animating && (
        <div className="absolute bottom-[55%] left-1/2 -translate-x-1/2 z-20 pointer-events-none">
          <div className="relative flex gap-0.5 items-end">
            {/* Main flame */}
            <motion.div
              animate={{ scaleY: [1, 1.3, 0.9, 1.2, 1], scaleX: [1, 0.9, 1.1, 0.95, 1] }}
              transition={{ duration: 0.3, repeat: Infinity }}
              className="relative"
              style={{
                width: "20px",
                height: "40px",
                background: "linear-gradient(to top, #ff4757 0%, #ff6b35 30%, #ffa502 60%, #ffd700 85%, #ffffff 100%)",
                borderRadius: "50% 50% 30% 30%",
                filter: "blur(0.5px)",
              }}
            >
              {/* Inner blue core */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2"
                style={{
                  width: "8px",
                  height: "16px",
                  background: "linear-gradient(to top, #00e5ff, #7c4dff)",
                  borderRadius: "50% 50% 30% 30%",
                  opacity: 0.7,
                }}
              />
            </motion.div>
            {/* Side flames */}
            {[0, 1].map((i) => (
              <motion.div
                key={i}
                animate={{ scaleY: [0.8, 1.2, 0.7, 1] }}
                transition={{ duration: 0.25, repeat: Infinity, delay: i * 0.1 }}
                style={{
                  width: "10px",
                  height: `${25 - i * 4}px`,
                  background: "linear-gradient(to top, #ff4757, #ffa502, #ffd700)",
                  borderRadius: "50% 50% 30% 30%",
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Sparks */}
      {hasSparks && animating && (
        <div className="absolute bottom-[45%] left-1/2 -translate-x-1/2 z-25 pointer-events-none">
          {sparks.map((s) => (
            <motion.div
              key={`spark-${s.id}-${animKey}`}
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{
                x: Math.cos((s.angle * Math.PI) / 180) * s.distance,
                y: Math.sin((s.angle * Math.PI) / 180) * s.distance,
                opacity: [1, 1, 0],
              }}
              transition={{ duration: 0.8, delay: s.delay, repeat: Infinity, repeatDelay: 0.5 }}
              className="absolute w-1 h-1 rounded-full"
              style={{
                background: "#ffd700",
                boxShadow: "0 0 6px #ffa502, 0 0 12px #ff6b35",
              }}
            />
          ))}
        </div>
      )}

      {/* Smoke above beaker */}
      {hasSmoke && animating && (
        <div className="absolute bottom-[60%] left-1/2 -translate-x-1/2 z-15 pointer-events-none w-full">
          {smokeParticles.map((p) => (
            <div
              key={`smoke-${p.id}-${animKey}`}
              className="smoke-particle absolute rounded-full"
              style={{
                left: `${p.left}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                background: "radial-gradient(circle, rgba(200,200,200,0.7), rgba(150,150,150,0.3) 70%, transparent)",
                animationDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* The beaker SVG */}
      <svg viewBox="0 0 200 240" className="w-full max-w-[260px] h-auto relative z-10 drop-shadow-2xl">
        <defs>
          {/* Glass gradient */}
          <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0.12)" />
            <stop offset="30%" stopColor="rgba(255,255,255,0.03)" />
            <stop offset="70%" stopColor="rgba(255,255,255,0.03)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.12)" />
          </linearGradient>

          {/* Liquid gradient */}
          <linearGradient id="liquidGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={liquidColor} stopOpacity="0.5" />
            <stop offset="50%" stopColor={liquidColor} stopOpacity="0.8" />
            <stop offset="100%" stopColor={liquidColor} stopOpacity="0.95" />
          </linearGradient>

          {/* Liquid surface highlight */}
          <radialGradient id="surfaceHighlight" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>

          {/* Glass rim shine */}
          <linearGradient id="rimGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(0,229,255,0.8)" />
            <stop offset="50%" stopColor="rgba(0,229,255,0.3)" />
            <stop offset="100%" stopColor="rgba(0,229,255,0.8)" />
          </linearGradient>

          <clipPath id="beakerClip">
            <path d="M 55 50 L 55 195 Q 55 210 70 210 L 130 210 Q 145 210 145 195 L 145 50 Z" />
          </clipPath>

          {/* Glow filter */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Beaker shadow on ground */}
        <ellipse cx="100" cy="218" rx="40" ry="3" fill="rgba(0,0,0,0.4)" />

        {/* Beaker body (glass) */}
        <path
          d="M 50 40 L 50 195 Q 50 215 70 215 L 130 215 Q 150 215 150 195 L 150 40"
          fill="url(#glassGrad)"
          stroke="url(#rimGrad)"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Beaker rim (top opening) */}
        <ellipse cx="100" cy="40" rx="50" ry="3" fill="rgba(0,229,255,0.1)" stroke="url(#rimGrad)" strokeWidth="2" />
        <line x1="42" y1="40" x2="60" y2="40" stroke="rgba(0,229,255,0.7)" strokeWidth="3" strokeLinecap="round" />
        <line x1="140" y1="40" x2="158" y2="40" stroke="rgba(0,229,255,0.7)" strokeWidth="3" strokeLinecap="round" />

        {/* Pouring spout */}
        <path d="M 150 40 Q 155 38 158 42 L 156 44" fill="rgba(255,255,255,0.05)" stroke="rgba(0,229,255,0.5)" strokeWidth="1.5" />

        {/* Measurement marks */}
        {[195, 170, 145, 120, 90].map((y, i) => (
          <g key={i}>
            <line x1="142" y1={y} x2="152" y2={y} stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
            <text x="155" y={y + 3} fill="rgba(255,255,255,0.35)" fontSize="7" fontFamily="monospace">
              {`${(i + 1) * 25}ml`}
            </text>
          </g>
        ))}

        {/* Liquid contents */}
        {fillLevel > 0 && (
          <g clipPath="url(#beakerClip)">
            {/* Main liquid body */}
            <rect
              x="50"
              y={liquidTopY}
              width="100"
              height={215 - liquidTopY}
              fill="url(#liquidGrad)"
              className="liquid-transition"
            />

            {/* Liquid surface wave */}
            {isStirring ? (
              <motion.ellipse
                animate={{ rx: [48, 52, 48], cy: [liquidTopY, liquidTopY - 2, liquidTopY] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                cx="100"
                ry="5"
                fill={liquidColor}
                opacity="0.7"
              />
            ) : (
              <>
                <ellipse
                  cx="100"
                  cy={liquidTopY}
                  rx="50"
                  ry="4"
                  fill={liquidColor}
                  opacity="0.7"
                  className="liquid-surface"
                />
                {/* Surface highlight */}
                <ellipse
                  cx="85"
                  cy={liquidTopY - 1}
                  rx="20"
                  ry="3"
                  fill="url(#surfaceHighlight)"
                  opacity="0.5"
                />
              </>
            )}

            {/* Bubbles inside liquid */}
            {hasBubbles && animating &&
              bubbles.map((b) => (
                <circle
                  key={`bubble-${b.id}-${animKey}`}
                  cx={20 + b.left * 1.6}
                  cy={210}
                  r={b.size / 2}
                  fill="rgba(255,255,255,0.6)"
                  style={{
                    animation: `bubble-rise ${b.duration}s ease-in infinite`,
                    animationDelay: `${b.delay}s`,
                  }}
                />
              ))}

            {/* Fizz foam on surface */}
            {effects.includes("fizz") && animating && (
              <g>
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.circle
                    key={`fizz-${i}-${animKey}`}
                    initial={{ y: 0, opacity: 0 }}
                    animate={{ y: [-2, -8, -2], opacity: [0, 0.8, 0] }}
                    transition={{ duration: 0.8, delay: i * 0.1, repeat: Infinity }}
                    cx={60 + i * 10}
                    cy={liquidTopY}
                    r={2 + (i % 2)}
                    fill="rgba(255,255,255,0.7)"
                  />
                ))}
              </g>
            )}

            {/* Precipitate particles falling */}
            {hasPrecipitate && animating &&
              Array.from({ length: 12 }).map((_, i) => (
                <circle
                  key={`prec-${i}-${animKey}`}
                  cx={58 + (i * 8) % 84}
                  cy={liquidTopY + 20}
                  r={2 + (i % 3)}
                  fill={precipitateColor}
                  className="precipitate"
                  style={{ animationDelay: `${i * 0.12}s` }}
                />
              ))}

            {/* Settled precipitate at bottom (after animation) */}
            {hasPrecipitate && !animating && (
              <ellipse
                cx="100"
                cy="208"
                rx="42"
                ry="6"
                fill={precipitateColor}
                opacity="0.8"
              />
            )}
          </g>
        )}

        {/* Glass shine reflection (left side) */}
        <path
          d="M 56 52 Q 54 120 56 188"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
        {/* Glass shine reflection (right) */}
        <path
          d="M 145 55 L 145 100"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Base highlight */}
        <ellipse cx="100" cy="212" rx="35" ry="2" fill="rgba(255,255,255,0.05)" />
      </svg>

      {/* Heat shimmer when temperature is high */}
      {animating && intensity > 60 && !hasExplosion && (
        <div className="absolute bottom-[65%] left-1/2 -translate-x-1/2 pointer-events-none">
          <motion.div
            animate={{ x: [-2, 2, -2], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 0.3, repeat: Infinity }}
            className="w-16 h-20 blur-md"
            style={{
              background: `radial-gradient(ellipse, ${liquidColor}30, transparent)`,
            }}
          />
        </div>
      )}
    </div>
  );
}
