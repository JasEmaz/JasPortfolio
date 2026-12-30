import React, {useState} from 'react';
import {
  motion,
  MotionValue,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {PillarItem} from '../types/portfolio';

interface VisualProps {
  hovered: boolean;
  springX: MotionValue<number>;
  springY: MotionValue<number>;
  reduced: boolean;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const SPRING_TILT = {
  stiffness: 210,
  damping: 24,
  mass: 0.72,
};

const SPRING_SOFT = {
  type: 'spring' as const,
  stiffness: 230,
  damping: 24,
  mass: 0.8,
};

const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 25,
};

function useTiltSpring(reduced: boolean, isDarkCard = false) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, SPRING_TILT);
  const springY = useSpring(rawY, SPRING_TILT);

  const rotateX = useTransform(springY, [-1, 1], reduced ? [0, 0] : [6.5, -6.5]);
  const rotateY = useTransform(springX, [-1, 1], reduced ? [0, 0] : [-6.5, 6.5]);

  const glareX = useTransform(springX, [-1, 1], [15, 85]);
  const glareY = useTransform(springY, [-1, 1], [15, 85]);

  const glareBackground = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, ${
    isDarkCard ? 'rgba(96, 165, 250, 0.16)' : 'rgba(37, 99, 235, 0.08)'
  }, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rawX.set(nx);
    rawY.set(ny);
  };

  const resetTilt = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return {
    springX,
    springY,
    rotateX,
    rotateY,
    glareBackground,
    handleMouseMove,
    resetTilt,
  };
}

/* ============================================================================
   CARD 01: TECHNOLOGY & DIGITAL INNOVATION
   Visual concept: Digital product coming to life (Browser + Mobile parallax,
   staggered UI components, connecting nodes, cursor interaction, progress bar)
============================================================================ */
function TechInnovationVisual({
  hovered,
  springX,
  springY,
  reduced,
}: VisualProps) {
  const browserX = useTransform(springX, [-1, 1], reduced ? [0, 0] : [8, -8]);
  const browserY = useTransform(springY, [-1, 1], reduced ? [0, 0] : [5, -5]);
  const mobileX = useTransform(springX, [-1, 1], reduced ? [0, 0] : [-11, 11]);
  const mobileY = useTransform(springY, [-1, 1], reduced ? [0, 0] : [-7, 7]);

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-gradient-to-br from-[#FFFFFF] via-[#F8FAFC] to-[#EFF6FF] dark:from-[#08101F] dark:via-[#0B1528] dark:to-[#0F1E3A]">
      <svg
        viewBox="0 0 360 176"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* Subtle blueprint grid */}
        <defs>
          <pattern
            id="techGrid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="currentColor"
              className="text-[#0B1221]/[0.04] dark:text-[#94A3B8]/[0.06]"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="360" height="176" fill="url(#techGrid)" />

        {/* Connecting Data Pathways between Browser & Mobile */}
        <motion.path
          d="M 222 68 C 242 68, 242 86, 260 86"
          fill="none"
          stroke="currentColor"
          className={
            hovered
              ? 'text-[#1D4ED8] dark:text-[#60A5FA]'
              : 'text-[#94A3B8]/60 dark:text-[#334155]'
          }
          strokeWidth={hovered ? 1.6 : 1.1}
          strokeDasharray="3 3"
          initial={{pathLength: 0, opacity: 0}}
          whileInView={{pathLength: 1, opacity: 1}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.7, delay: 0.3, ease: EASE}}
        />
        <motion.path
          d="M 222 114 C 244 114, 244 106, 260 106"
          fill="none"
          stroke="currentColor"
          className={
            hovered
              ? 'text-[#0F766E] dark:text-[#2DD4BF]'
              : 'text-[#94A3B8]/50 dark:text-[#334155]'
          }
          strokeWidth={hovered ? 1.5 : 1}
          initial={{pathLength: 0, opacity: 0}}
          whileInView={{pathLength: 1, opacity: 1}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.7, delay: 0.4, ease: EASE}}
        />

        {/* Ambient travelling packet along link */}
        {!reduced && (
          <motion.circle
            r="2.5"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA]"
            animate={{
              cx: [222, 242, 260],
              cy: [68, 77, 86],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: hovered ? 1.4 : 3.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        )}

        {/* FLOATING BROWSER INTERFACE (Spring Parallax Layer 1) */}
        <motion.g
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          style={{x: browserX, y: browserY}}
          transition={SPRING_SOFT}
        >
          {/* Browser Frame */}
          <rect
            x="22"
            y="20"
            width="202"
            height="132"
            rx="10"
            className="fill-white dark:fill-[#0F172A] stroke-[#D6D3C9] dark:stroke-[#1E293B]"
            strokeWidth="1.2"
          />
          {/* Window Top Bar */}
          <line
            x1="22"
            y1="40"
            x2="224"
            y2="40"
            className="stroke-[#E5E3DB] dark:stroke-[#1E293B]"
            strokeWidth="1"
          />
          <circle cx="34" cy="30" r="2.4" className="fill-[#CBD5E1] dark:fill-[#334155]" />
          <circle cx="43" cy="30" r="2.4" className="fill-[#CBD5E1] dark:fill-[#334155]" />
          <circle cx="52" cy="30" r="2.4" className="fill-[#CBD5E1] dark:fill-[#334155]" />
          {/* URL / Code Indicator */}
          <rect
            x="66"
            y="25"
            width="92"
            height="10"
            rx="4"
            className="fill-[#F1F5F9] dark:fill-[#1E293B]"
          />
          <text
            x="174"
            y="33"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px]"
          >
            &lt;/&gt;
          </text>

          {/* Staggered UI Component 1: Hero Card inside browser */}
          <motion.rect
            x="34"
            y="50"
            width="106"
            height="42"
            rx="6"
            className="fill-[#EFF6FF] dark:fill-[#172554]/60 stroke-[#BFDBFE] dark:stroke-[#1E3A8A]"
            strokeWidth="1"
            initial={{opacity: 0, x: -8}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.4, delay: 0.15, ease: EASE}}
          />
          <rect
            x="42"
            y="59"
            width="54"
            height="5"
            rx="2.5"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA]"
          />
          <rect
            x="42"
            y="69"
            width="78"
            height="4"
            rx="2"
            className="fill-[#94A3B8]/60 dark:fill-[#64748B]"
          />
          <rect
            x="42"
            y="77"
            width="62"
            height="4"
            rx="2"
            className="fill-[#94A3B8]/40 dark:fill-[#475569]"
          />

          {/* Staggered UI Component 2: Interactive Action Block */}
          <motion.rect
            x="148"
            y="50"
            width="64"
            height="42"
            rx="6"
            className={
              hovered
                ? 'fill-[#1D4ED8] dark:fill-[#2563EB] stroke-[#1D4ED8]'
                : 'fill-[#F8FAFC] dark:fill-[#1E293B]/70 stroke-[#E2E8F0] dark:stroke-[#334155]'
            }
            strokeWidth="1"
            initial={{opacity: 0, y: 8}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.4, delay: 0.24, ease: EASE}}
          />
          <rect
            x="158"
            y="63"
            width="44"
            height="5"
            rx="2.5"
            className={hovered ? 'fill-white' : 'fill-[#334155] dark:fill-[#CBD5E1]'}
          />
          <rect
            x="164"
            y="74"
            width="32"
            height="4"
            rx="2"
            className={
              hovered ? 'fill-[#BFDBFE]' : 'fill-[#94A3B8]/60 dark:fill-[#64748B]'
            }
          />

          {/* Staggered UI Component 3: Build Progress Bar */}
          <motion.g
            initial={{opacity: 0}}
            whileInView={{opacity: 1}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.4, delay: 0.35}}
          >
            <rect
              x="34"
              y="104"
              width="178"
              height="34"
              rx="6"
              className="fill-[#FAF9F6] dark:fill-[#0B1221] stroke-[#E5E3DB] dark:stroke-[#1E293B]"
              strokeWidth="1"
            />
            <rect
              x="44"
              y="114"
              width="60"
              height="4"
              rx="2"
              className="fill-[#475569]/70 dark:fill-[#94A3B8]/70"
            />
            <rect
              x="44"
              y="124"
              width="156"
              height="5"
              rx="2.5"
              className="fill-[#E2E8F0] dark:fill-[#1E293B]"
            />
            <motion.rect
              x="44"
              y="124"
              height="5"
              rx="2.5"
              className="fill-[#1D4ED8] dark:fill-[#3B82F6]"
              initial={{width: 24}}
              animate={{
                width: hovered ? 148 : reduced ? 104 : [78, 122, 78],
              }}
              transition={
                hovered || reduced
                  ? {duration: 0.45, ease: EASE}
                  : {duration: 4.5, repeat: Infinity, ease: 'easeInOut'}
              }
            />
          </motion.g>

          {/* Precision Cursor Interacting with UI Component */}
          <motion.g
            animate={
              reduced
                ? {x: 176, y: 74}
                : hovered
                  ? {x: 180, y: 72, scale: 0.94}
                  : {x: [120, 174, 152, 120], y: [86, 74, 118, 86], scale: 1}
            }
            transition={
              hovered || reduced
                ? {duration: 0.35, ease: EASE}
                : {duration: 7, repeat: Infinity, ease: 'easeInOut'}
            }
          >
            {hovered && !reduced && (
              <motion.circle
                cx="0"
                cy="0"
                r="10"
                fill="none"
                stroke="#60A5FA"
                strokeWidth="1.2"
                initial={{scale: 0.4, opacity: 0.9}}
                animate={{scale: 1.4, opacity: 0}}
                transition={{duration: 0.8, repeat: Infinity}}
              />
            )}
            <path
              d="M 0 0 L 0 13 L 3.4 9.8 L 6.2 14.2 L 8 13.1 L 5.2 8.8 L 9.8 8.8 Z"
              className="fill-[#0B1221] dark:fill-white stroke-white dark:stroke-[#0B1221]"
              strokeWidth="0.9"
            />
          </motion.g>
        </motion.g>

        {/* FLOATING MOBILE DEVICE OUTLINE (Opposite Spring Parallax Layer 2) */}
        <motion.g
          initial={{opacity: 0, x: 14}}
          whileInView={{opacity: 1, x: 0}}
          viewport={{once: true, amount: 0.25}}
          style={{x: mobileX, y: mobileY}}
          transition={SPRING_SOFT}
        >
          <motion.g
            animate={
              reduced
                ? {y: 0}
                : hovered
                  ? {y: -4}
                  : {y: [0, -4, 0]}
            }
            transition={
              hovered || reduced
                ? SPRING_SNAPPY
                : {duration: 4.8, repeat: Infinity, ease: 'easeInOut'}
            }
          >
          <rect
            x="260"
            y="36"
            width="74"
            height="116"
            rx="12"
            className="fill-white dark:fill-[#0F172A] stroke-[#0B1221]/25 dark:stroke-[#334155]"
            strokeWidth="1.4"
          />
          <rect
            x="287"
            y="43"
            width="20"
            height="3"
            rx="1.5"
            className="fill-[#CBD5E1] dark:fill-[#334155]"
          />
          <rect
            x="269"
            y="54"
            width="56"
            height="28"
            rx="5"
            className="fill-[#EFF6FF] dark:fill-[#172554]/70"
          />
          <rect
            x="275"
            y="62"
            width="32"
            height="4"
            rx="2"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA]"
          />
          <rect
            x="275"
            y="70"
            width="42"
            height="3.5"
            rx="1.75"
            className="fill-[#94A3B8]/60"
          />
          <rect
            x="269"
            y="89"
            width="25"
            height="24"
            rx="4"
            className="fill-[#F1F5F9] dark:fill-[#1E293B]"
          />
          <rect
            x="300"
            y="89"
            width="25"
            height="24"
            rx="4"
            className="fill-[#ECFDF5] dark:fill-[#134E4A]/50"
          />
          <rect
            x="269"
            y="120"
            width="56"
            height="18"
            rx="4"
            className={
              hovered
                ? 'fill-[#0F766E] dark:fill-[#2DD4BF]/30'
                : 'fill-[#F8FAFC] dark:fill-[#1E293B]/60'
            }
          />
          {/* Node dots on mobile edge */}
          <circle cx="260" cy="86" r="3" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
          <circle cx="260" cy="106" r="3" className="fill-[#0F766E] dark:fill-[#2DD4BF]" />
          </motion.g>
        </motion.g>
      </svg>
    </div>
  );
}

/* ============================================================================
   CARD 02: EDUCATION & YOUTH EMPOWERMENT
   Visual concept: Knowledge spreading through connection (Open digital book/
   learning screen, curved pathways, learner nodes, travelling particles)
============================================================================ */
const LEARNER_NODES = [
  {id: 'n1', cx: 64, cy: 46, path: 'M 180 88 Q 124 42, 64 46'},
  {id: 'n2', cx: 296, cy: 46, path: 'M 180 88 Q 236 42, 296 46'},
  {id: 'n3', cx: 52, cy: 126, path: 'M 180 88 Q 114 134, 52 126'},
  {id: 'n4', cx: 308, cy: 126, path: 'M 180 88 Q 246 134, 308 126'},
  {id: 'n5', cx: 180, cy: 152, path: 'M 180 112 L 180 152'},
];

function EducationVisual({hovered, springX, springY, reduced}: VisualProps) {
  const netX = useTransform(springX, [-1, 1], reduced ? [0, 0] : [-5, 5]);
  const netY = useTransform(springY, [-1, 1], reduced ? [0, 0] : [-4, 4]);

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-gradient-to-br from-[#FAF9F6] via-[#FFFFFF] to-[#F0FDFA] dark:from-[#08101F] dark:via-[#0B1528] dark:to-[#081D24]">
      <svg viewBox="0 0 360 176" className="h-full w-full" aria-hidden="true">
        {/* Soft Ambient Glow around central learning interface on hover */}
        <motion.circle
          cx="180"
          cy="88"
          r="52"
          className="fill-[#1D4ED8]/10 dark:fill-[#3B82F6]/20"
          animate={{
            scale: hovered && !reduced ? 1.24 : 0.92,
            opacity: hovered ? 0.95 : 0.35,
          }}
          transition={SPRING_SOFT}
          style={{transformOrigin: '180px 88px'}}
        />

        {/* Expanding Network Wrapper with Spring Parallax */}
        <motion.g
          animate={{scale: hovered && !reduced ? 1.05 : 1}}
          transition={SPRING_SOFT}
          style={{transformOrigin: '180px 88px', x: netX, y: netY}}
        >
          {/* Knowledge Pathways */}
          {LEARNER_NODES.map((node, i) => (
            <g key={node.id}>
              <motion.path
                d={node.path}
                fill="none"
                stroke="currentColor"
                className={
                  hovered
                    ? 'text-[#0F766E] dark:text-[#2DD4BF]'
                    : 'text-[#CBD5E1] dark:text-[#1E3A5F]'
                }
                strokeWidth={hovered ? 1.5 : 1.1}
                initial={{pathLength: 0, opacity: 0}}
                whileInView={{pathLength: 1, opacity: 1}}
                viewport={{once: true, amount: 0.25}}
                transition={{duration: 0.65, delay: 0.15 + i * 0.08, ease: EASE}}
              />

              {/* Travelling Knowledge Particle from Hub -> Learner */}
              {!reduced && (
                <motion.circle
                  r={hovered ? 3 : 2.3}
                  className={
                    i % 2 === 0
                      ? 'fill-[#1D4ED8] dark:fill-[#60A5FA]'
                      : 'fill-[#0F766E] dark:fill-[#2DD4BF]'
                  }
                  animate={{
                    cx: [180, (180 + node.cx) / 2, node.cx],
                    cy: [88, (88 + node.cy) / 2 - (i < 2 ? 12 : -8), node.cy],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: hovered ? 1.6 : 3.4,
                    repeat: Infinity,
                    delay: i * 0.55,
                    ease: 'easeInOut',
                  }}
                />
              )}

              {/* Learner Node */}
              <motion.g
                initial={{scale: 0, opacity: 0}}
                whileInView={{scale: 1, opacity: 1}}
                viewport={{once: true, amount: 0.25}}
                transition={{duration: 0.4, delay: 0.3 + i * 0.08, ease: EASE}}
                style={{transformOrigin: `${node.cx}px ${node.cy}px`}}
              >
                {/* Mastery Progress Ring */}
                <motion.circle
                  cx={node.cx}
                  cy={node.cy}
                  r="15"
                  fill="none"
                  className="stroke-[#1D4ED8]/30 dark:stroke-[#60A5FA]/35"
                  strokeWidth="1.2"
                  strokeDasharray="68"
                  animate={{
                    strokeDashoffset: hovered ? 10 : 38,
                  }}
                  transition={{duration: 0.55, delay: i * 0.05, ease: EASE}}
                />
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r="11"
                  className="fill-white dark:fill-[#0F172A] stroke-[#D6D3C9] dark:stroke-[#334155]"
                  strokeWidth="1.2"
                />
                {/* Minimal geometric learner symbol */}
                <circle
                  cx={node.cx}
                  cy={node.cy - 2.5}
                  r="2.6"
                  className="fill-[#0B1221] dark:fill-[#E2E8F0]"
                />
                <path
                  d={`M ${node.cx - 4.5} ${node.cy + 4.8} C ${node.cx - 3.5} ${node.cy + 1.5}, ${node.cx + 3.5} ${node.cy + 1.5}, ${node.cx + 4.5} ${node.cy + 4.8}`}
                  fill="none"
                  stroke="currentColor"
                  className="text-[#0B1221] dark:text-[#E2E8F0]"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </motion.g>
            </g>
          ))}

          {/* Central Digital Learning Screen & Opening Book */}
          <motion.g
            initial={{opacity: 0, scale: 0.9}}
            whileInView={{opacity: 1, scale: 1}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.5, ease: EASE}}
            style={{transformOrigin: '180px 88px'}}
          >
            <rect
              x="136"
              y="54"
              width="88"
              height="66"
              rx="10"
              className="fill-white dark:fill-[#0F172A] stroke-[#1D4ED8]/50 dark:stroke-[#60A5FA]/50"
              strokeWidth="1.4"
            />
            {/* Open Digital Book Pages */}
            <motion.path
              d="M 180 71 C 171 67, 158 67, 150 71 L 150 101 C 158 97, 171 97, 180 101 Z"
              className="fill-[#EFF6FF] dark:fill-[#172554] stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
              strokeWidth="1.15"
              animate={{
                scaleX: hovered && !reduced ? 1.05 : 1,
              }}
              style={{transformOrigin: '180px 86px'}}
              transition={{duration: 0.35, ease: EASE}}
            />
            <motion.path
              d="M 180 71 C 189 67, 202 67, 210 71 L 210 101 C 202 97, 189 97, 180 101 Z"
              className="fill-[#ECFDF5] dark:fill-[#134E4A]/70 stroke-[#0F766E] dark:stroke-[#2DD4BF]"
              strokeWidth="1.15"
              animate={{
                scaleX: hovered && !reduced ? 1.05 : 1,
              }}
              style={{transformOrigin: '180px 86px'}}
              transition={{duration: 0.35, ease: EASE}}
            />
            {/* Page text lines */}
            <line x1="156" y1="80" x2="173" y2="80" className="stroke-[#1D4ED8]/60 dark:stroke-[#93C5FD]" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="156" y1="87" x2="171" y2="87" className="stroke-[#1D4ED8]/40 dark:stroke-[#93C5FD]/60" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="187" y1="80" x2="204" y2="80" className="stroke-[#0F766E]/65 dark:stroke-[#5EEAD4]" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="187" y1="87" x2="201" y2="87" className="stroke-[#0F766E]/45 dark:stroke-[#5EEAD4]/60" strokeWidth="1.4" strokeLinecap="round" />
            {/* Screen Progress Track */}
            <rect x="150" y="109" width="60" height="3.5" rx="1.75" className="fill-[#E2E8F0] dark:fill-[#1E293B]" />
            <motion.rect
              x="150"
              y="109"
              height="3.5"
              rx="1.75"
              className="fill-[#0F766E] dark:fill-[#2DD4BF]"
              animate={{width: hovered ? 54 : 36}}
              transition={{duration: 0.45, ease: EASE}}
            />
          </motion.g>
        </motion.g>
      </svg>
    </div>
  );
}

/* ============================================================================
   CARD 03: ENTREPRENEURSHIP & BUSINESS DEVELOPMENT
   Visual concept: An idea becoming a structured venture (Idea spark ->
   strategy model nodes -> sequential roadmap milestones -> upward trajectory)
============================================================================ */
const MILESTONES = [
  {x: 146, y: 120, label: 'Validate'},
  {x: 222, y: 92, label: 'Model'},
  {x: 304, y: 50, label: 'Launch'},
];

function EntrepreneurshipVisual({
  hovered,
  springX,
  springY,
  reduced,
}: VisualProps) {
  const shiftX = useTransform(springX, [-1, 1], reduced ? [0, 0] : [-6, 6]);
  const shiftY = useTransform(springY, [-1, 1], reduced ? [0, 0] : [-4, 4]);

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-gradient-to-br from-[#FFFFFF] via-[#FAF9F6] to-[#EFF6FF] dark:from-[#08101F] dark:via-[#0B1528] dark:to-[#0F1B33]">
      <svg viewBox="0 0 360 176" className="h-full w-full" aria-hidden="true">
        {/* Horizontal Roadmap Guides */}
        <line x1="94" y1="142" x2="334" y2="142" className="stroke-[#E5E3DB] dark:stroke-[#1E293B]" strokeWidth="1" />
        <line x1="94" y1="98" x2="334" y2="98" className="stroke-[#E5E3DB]/70 dark:stroke-[#1E293B]/70" strokeWidth="0.9" strokeDasharray="3 4" />
        <line x1="94" y1="54" x2="334" y2="54" className="stroke-[#E5E3DB]/70 dark:stroke-[#1E293B]/70" strokeWidth="0.9" strokeDasharray="3 4" />

        {/* Origin Idea Node (Left) */}
        <motion.g
          initial={{opacity: 0, scale: 0.85}}
          whileInView={{opacity: 1, scale: 1}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, ease: EASE}}
          style={{transformOrigin: '54px 96px'}}
        >
          {/* Subtle Ambient Idea Glow */}
          <motion.circle
            cx="54"
            cy="96"
            r="26"
            className="fill-[#1D4ED8]/10 dark:fill-[#3B82F6]/20"
            animate={
              reduced
                ? {opacity: 0.45}
                : {
                    scale: hovered ? [1, 1.2, 1] : [0.95, 1.08, 0.95],
                    opacity: hovered ? [0.55, 0.9, 0.55] : [0.3, 0.55, 0.3],
                  }
            }
            transition={{duration: hovered ? 1.8 : 4, repeat: Infinity, ease: 'easeInOut'}}
            style={{transformOrigin: '54px 96px'}}
          />
          <circle
            cx="54"
            cy="96"
            r="18"
            className="fill-white dark:fill-[#0F172A] stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="1.4"
          />
          {/* Minimalist Idea Bulb Geometry */}
          <path
            d="M 54 86 C 49.5 86, 46.5 89.2, 46.5 93 C 46.5 95.8, 48.2 97.6, 49.8 99.2 L 49.8 102 L 58.2 102 L 58.2 99.2 C 59.8 97.6, 61.5 95.8, 61.5 93 C 61.5 89.2, 58.5 86, 54 86 Z"
            fill="none"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <line x1="51" y1="105" x2="57" y2="105" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.4" strokeLinecap="round" />
        </motion.g>

        {/* Connector from Idea to Business Diagram */}
        <motion.path
          d="M 72 96 C 98 96, 108 120, 146 120"
          fill="none"
          className="stroke-[#94A3B8] dark:stroke-[#334155]"
          strokeWidth="1.2"
          strokeDasharray="3 3"
          initial={{pathLength: 0}}
          whileInView={{pathLength: 1}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.55, delay: 0.15, ease: EASE}}
        />

        {/* Business Strategy Ecosystem Group */}
        <motion.g style={{x: shiftX, y: shiftY}}>
          {/* Abstract Product Planning Mini-Panel */}
          <rect
            x="112"
            y="24"
            width="106"
            height="34"
            rx="7"
            className="fill-white dark:fill-[#0F172A] stroke-[#E5E3DB] dark:stroke-[#1E293B]"
            strokeWidth="1.1"
          />
          <rect x="122" y="34" width="38" height="4" rx="2" className="fill-[#0B1221] dark:fill-[#E2E8F0]" />
          <rect x="122" y="43" width="66" height="3.5" rx="1.75" className="fill-[#94A3B8]/60" />
          <circle cx="204" cy="41" r="4" className="fill-[#0F766E]/25 dark:fill-[#2DD4BF]/30" />

          {/* Structural vertical links from roadmap to planning nodes */}
          <line x1="146" y1="58" x2="146" y2="120" className="stroke-[#CBD5E1] dark:stroke-[#1E293B]" strokeWidth="1" strokeDasharray="2 3" />
          <line x1="222" y1="92" x2="222" y2="142" className="stroke-[#CBD5E1] dark:stroke-[#1E293B]" strokeWidth="1" />
          <line x1="304" y1="50" x2="304" y2="142" className="stroke-[#CBD5E1] dark:stroke-[#1E293B]" strokeWidth="1" />

          {/* Abstract Growth / Venture Trajectory Curve (No fake numbers) */}
          <motion.path
            d="M 102 134 C 132 130, 140 120, 146 120 C 178 120, 194 98, 222 92 C 254 85, 276 62, 304 50"
            fill="none"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth={hovered ? 2.4 : 1.9}
            strokeLinecap="round"
            initial={{pathLength: 0}}
            whileInView={{pathLength: 1}}
            viewport={{once: true, amount: 0.25}}
            animate={
              hovered && !reduced
                ? {pathLength: [0.15, 1]}
                : {pathLength: 1}
            }
            transition={{duration: 0.75, ease: EASE}}
          />

          {/* Subtle gradient area under trajectory */}
          <path
            d="M 102 134 C 132 130, 140 120, 146 120 C 178 120, 194 98, 222 92 C 254 85, 276 62, 304 50 L 304 142 L 102 142 Z"
            className="fill-[#1D4ED8]/[0.06] dark:fill-[#3B82F6]/[0.12]"
          />

          {/* Sequential Roadmap Milestones */}
          {MILESTONES.map((m, idx) => (
            <motion.g
              key={m.label}
              initial={{opacity: 0, scale: 0.6}}
              whileInView={{opacity: 1, scale: 1}}
              viewport={{once: true, amount: 0.25}}
              animate={
                hovered && !reduced
                  ? {scale: [1, 1.18, 1.06]}
                  : {scale: 1}
              }
              transition={{
                duration: 0.35,
                delay: hovered ? idx * 0.14 : 0.25 + idx * 0.1,
                ease: EASE,
              }}
              style={{transformOrigin: `${m.x}px ${m.y}px`}}
            >
              <circle
                cx={m.x}
                cy={m.y}
                r={hovered ? 7 : 5.5}
                className={
                  hovered
                    ? 'fill-[#1D4ED8]/20 dark:fill-[#60A5FA]/25'
                    : 'fill-transparent'
                }
              />
              <circle
                cx={m.x}
                cy={m.y}
                r="4.2"
                className={
                  idx === 2
                    ? 'fill-[#0F766E] dark:fill-[#2DD4BF] stroke-white dark:stroke-[#0F172A]'
                    : 'fill-[#1D4ED8] dark:fill-[#60A5FA] stroke-white dark:stroke-[#0F172A]'
                }
                strokeWidth="1.5"
              />
              <text
                x={m.x}
                y={158}
                textAnchor="middle"
                className={`font-mono text-[9px] ${
                  hovered
                    ? 'fill-[#0B1221] dark:fill-[#F8FAFC]'
                    : 'fill-[#64748B] dark:fill-[#94A3B8]'
                }`}
              >
                {m.label}
              </text>
            </motion.g>
          ))}
        </motion.g>
      </svg>
    </div>
  );
}

/* ============================================================================
   CARD 04: RESEARCH & DATA ANALYSIS
   Visual concept: Raw information becoming insight (Organized abstract grid,
   scanning beam, illuminating pattern bars/points, analytical insight panel)
============================================================================ */
const DATA_BARS = [
  {x: 34, baseH: 26, hoverH: 38, highlight: false},
  {x: 56, baseH: 42, hoverH: 54, highlight: false},
  {x: 78, baseH: 34, hoverH: 66, highlight: true},
  {x: 100, baseH: 56, hoverH: 48, highlight: false},
  {x: 122, baseH: 48, hoverH: 78, highlight: true},
  {x: 144, baseH: 64, hoverH: 70, highlight: false},
  {x: 166, baseH: 52, hoverH: 88, highlight: true},
];

function ResearchDataVisual({hovered, springX, springY, reduced}: VisualProps) {
  const panelX = useTransform(springX, [-1, 1], reduced ? [0, 0] : [-4, 4]);
  const panelY = useTransform(springY, [-1, 1], reduced ? [0, 0] : [-4, 4]);

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-gradient-to-br from-[#FAF9F6] via-[#FFFFFF] to-[#F1F5F9] dark:from-[#08101F] dark:via-[#0B1528] dark:to-[#0C192E]">
      <svg viewBox="0 0 360 176" className="h-full w-full" aria-hidden="true">
        {/* Analytical Coordinate Grid */}
        {[36, 66, 96, 126, 152].map((y) => (
          <line
            key={y}
            x1="22"
            y1={y}
            x2="202"
            y2={y}
            className="stroke-[#E5E3DB] dark:stroke-[#1E293B]"
            strokeWidth="0.9"
          />
        ))}
        {[22, 67, 112, 157, 202].map((x) => (
          <line
            key={x}
            x1={x}
            y1="26"
            x2={x}
            y2="152"
            className="stroke-[#E5E3DB]/70 dark:stroke-[#1E293B]/70"
            strokeWidth="0.9"
          />
        ))}

        {/* Abstract Data Bars & Signal Points */}
        {DATA_BARS.map((bar, i) => {
          const targetH = hovered ? bar.hoverH : bar.baseH;
          const targetY = 152 - targetH;
          return (
            <g key={bar.x}>
              <motion.rect
                x={bar.x}
                width="13"
                rx="3"
                initial={{y: 152, height: 0}}
                whileInView={{y: targetY, height: targetH}}
                viewport={{once: true, amount: 0.25}}
                animate={{y: targetY, height: targetH}}
                transition={{...SPRING_SOFT, delay: i * 0.035}}
                className={
                  bar.highlight
                    ? hovered
                      ? 'fill-[#1D4ED8] dark:fill-[#3B82F6]'
                      : 'fill-[#1D4ED8]/75 dark:fill-[#3B82F6]/70'
                    : 'fill-[#CBD5E1] dark:fill-[#1E293B]'
                }
              />
              {/* Signal Node at top of bar */}
              <motion.circle
                cx={bar.x + 6.5}
                r={bar.highlight && hovered ? 3.5 : 2.3}
                initial={{cy: 152, opacity: 0}}
                whileInView={{cy: targetY - 6, opacity: 1}}
                viewport={{once: true, amount: 0.25}}
                animate={{cy: targetY - 6, opacity: 1}}
                transition={{duration: 0.45, delay: i * 0.04, ease: EASE}}
                className={
                  bar.highlight
                    ? 'fill-[#0F766E] dark:fill-[#2DD4BF]'
                    : 'fill-[#94A3B8] dark:fill-[#475569]'
                }
              />
            </g>
          );
        })}

        {/* Connecting Trend Pattern Line across Signal Points */}
        <motion.path
          d="M 40.5 120 L 62.5 104 L 84.5 80 L 106.5 98 L 128.5 68 L 150.5 76 L 172.5 58"
          fill="none"
          className="stroke-[#0F766E] dark:stroke-[#2DD4BF]"
          strokeWidth={hovered ? 1.8 : 1.1}
          initial={{pathLength: 0, opacity: 0}}
          whileInView={{pathLength: 1, opacity: 0.7}}
          viewport={{once: true, amount: 0.25}}
          animate={{opacity: hovered ? 1 : 0.45}}
          transition={{duration: 0.6, ease: EASE}}
        />

        {/* Ambient & Hover Scanning Line sweeping across dataset */}
        {!reduced && (
          <motion.g
            animate={{x: [0, 174, 0]}}
            transition={{
              duration: hovered ? 2.4 : 6.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <line
              x1="24"
              y1="24"
              x2="24"
              y2="152"
              className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
              strokeWidth={hovered ? 1.6 : 1}
              opacity={hovered ? 0.85 : 0.45}
            />
            <rect
              x="24"
              y="24"
              width="14"
              height="128"
              className="fill-[#1D4ED8]/10 dark:fill-[#60A5FA]/15"
            />
          </motion.g>
        )}

        {/* Analytical Insight Panel (Right) with Spring Parallax */}
        <motion.g
          initial={{opacity: 0, x: 10}}
          whileInView={{opacity: 1, x: 0}}
          viewport={{once: true, amount: 0.25}}
          style={{x: panelX, y: panelY}}
          animate={{
            opacity: hovered ? 1 : 0.88,
          }}
          transition={SPRING_SOFT}
        >
          <rect
            x="220"
            y="30"
            width="118"
            height="118"
            rx="10"
            className="fill-white dark:fill-[#0F172A] stroke-[#D6D3C9] dark:stroke-[#1E293B]"
            strokeWidth={hovered ? 1.4 : 1.1}
          />
          <text
            x="234"
            y="50"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-medium"
          >
            PATTERN SYNTHESIS
          </text>
          {/* Abstract Document / Evidence Bars */}
          <rect x="234" y="61" width="76" height="4.5" rx="2.25" className="fill-[#0B1221] dark:fill-[#E2E8F0]" />
          <rect x="234" y="72" width="90" height="3.5" rx="1.75" className="fill-[#94A3B8]/60" />
          <rect x="234" y="81" width="68" height="3.5" rx="1.75" className="fill-[#94A3B8]/45" />

          {/* Highlighted Insight Pill-Free Block */}
          <rect
            x="234"
            y="97"
            width="90"
            height="36"
            rx="6"
            className={
              hovered
                ? 'fill-[#EFF6FF] dark:fill-[#172554]/80 stroke-[#93C5FD]/60 dark:stroke-[#3B82F6]/60'
                : 'fill-[#F8FAFC] dark:fill-[#0B1221] stroke-[#E5E3DB] dark:stroke-[#1E293B]'
            }
            strokeWidth="1"
          />
          <circle cx="246" cy="115" r="4" className="fill-[#0F766E] dark:fill-[#2DD4BF]" />
          <rect x="256" y="109" width="54" height="4" rx="2" className="fill-[#0B1221] dark:fill-[#E2E8F0]" />
          <rect x="256" y="118" width="42" height="3.5" rx="1.75" className="fill-[#64748B]/70" />
        </motion.g>
      </svg>
    </div>
  );
}

/* ============================================================================
   CARD 05: CREATIVE TECHNOLOGY & STORYTELLING
   Visual concept: A story becoming a cinematic experience (Modern studio
   camera frame, 3 animated storyboard panels, editing timeline & playhead)
============================================================================ */
function CreativeStorytellingVisual({
  hovered,
  springX,
  springY,
  reduced,
}: VisualProps) {
  const frameX = useTransform(springX, [-1, 1], reduced ? [0, 0] : [-7, 7]);
  const frameY = useTransform(springY, [-1, 1], reduced ? [0, 0] : [-5, 5]);

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-[#1E293B] bg-gradient-to-br from-[#070D1A] via-[#0B1528] to-[#0E1D38]">
      <svg viewBox="0 0 360 176" className="h-full w-full" aria-hidden="true">
        {/* Cinematic Ambient Backlight */}
        <motion.ellipse
          cx="180"
          cy="70"
          rx="125"
          ry="46"
          className="fill-[#2563EB]/15"
          animate={{opacity: hovered ? 0.95 : 0.45}}
          transition={{duration: 0.45}}
        />

        {/* Camera Viewfinder Frame Brackets (Spring Cursor Parallax) */}
        <motion.g
          animate={{
            scale: hovered && !reduced ? 0.96 : 1,
          }}
          transition={SPRING_SNAPPY}
          style={{transformOrigin: '180px 72px', x: frameX, y: frameY}}
        >
          {/* Corner Brackets */}
          <path d="M 22 34 L 22 18 L 38 18" fill="none" stroke="#60A5FA" strokeWidth="1.5" />
          <path d="M 338 34 L 338 18 L 322 18" fill="none" stroke="#60A5FA" strokeWidth="1.5" />
          <path d="M 22 106 L 22 122 L 38 122" fill="none" stroke="#60A5FA" strokeWidth="1.5" />
          <path d="M 338 106 L 338 122 L 322 122" fill="none" stroke="#60A5FA" strokeWidth="1.5" />

          {/* Viewfinder Center Reticle */}
          <line x1="174" y1="70" x2="186" y2="70" stroke="#93C5FD" strokeWidth="0.9" opacity="0.55" />
          <line x1="180" y1="64" x2="180" y2="76" stroke="#93C5FD" strokeWidth="0.9" opacity="0.55" />
        </motion.g>

        {/* 3 Storyboard Panels with Staggered Reveal & Hover Cinematic Shift */}
        {/* Panel 1: Wide Scene */}
        <motion.g
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          animate={{
            x: hovered && !reduced ? -4 : 0,
            y: hovered && !reduced ? -2 : 0,
          }}
          transition={{duration: 0.4, delay: 0.08, ease: EASE}}
        >
          <rect
            x="38"
            y="32"
            width="84"
            height="72"
            rx="6"
            className="fill-[#0F1B33] stroke-[#334155]"
            strokeWidth="1.1"
          />
          {/* Minimalist Horizon / Architectural Composition */}
          <path
            d="M 46 82 L 66 60 L 84 74 L 98 62 L 114 82 Z"
            className="fill-[#1E3A8A]/70"
          />
          <circle cx="104" cy="48" r="5" className="fill-[#60A5FA]/70" />
          <text x="46" y="96" className="fill-[#94A3B8] font-mono text-[7.5px]">
            01 · ESTABLISH
          </text>
        </motion.g>

        {/* Panel 2: Hero Keyframe (Center Spotlight) */}
        <motion.g
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          animate={{
            y: hovered && !reduced ? -5 : 0,
            scale: hovered && !reduced ? 1.04 : 1,
          }}
          transition={{duration: 0.4, delay: 0.16, ease: EASE}}
          style={{transformOrigin: '180px 68px'}}
        >
          <rect
            x="136"
            y="28"
            width="88"
            height="80"
            rx="7"
            className={
              hovered
                ? 'fill-[#132344] stroke-[#60A5FA]'
                : 'fill-[#111D35] stroke-[#3B82F6]/60'
            }
            strokeWidth="1.3"
          />
          {/* Cinematic Silhouette & Key Light Beam */}
          <path
            d="M 150 92 L 194 36 L 216 36 L 184 92 Z"
            className="fill-[#3B82F6]/20"
          />
          {/* Play Triangle Indicator */}
          <motion.circle
            cx="180"
            cy="62"
            r="12"
            className={hovered ? 'fill-[#2563EB]' : 'fill-[#1E293B]/90'}
            stroke="#93C5FD"
            strokeWidth="1"
          />
          <path d="M 177 57 L 186 62 L 177 67 Z" className="fill-white" />
          <text x="146" y="98" className="fill-[#BFDBFE] font-mono text-[7.5px]">
            02 · KEY FRAME
          </text>
        </motion.g>

        {/* Panel 3: Closing Beat */}
        <motion.g
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          animate={{
            x: hovered && !reduced ? 4 : 0,
            y: hovered && !reduced ? -2 : 0,
          }}
          transition={{duration: 0.4, delay: 0.24, ease: EASE}}
        >
          <rect
            x="238"
            y="32"
            width="84"
            height="72"
            rx="6"
            className="fill-[#0F1B33] stroke-[#334155]"
            strokeWidth="1.1"
          />
          {/* Abstract Scene Transition Diagonal */}
          <rect x="248" y="46" width="64" height="32" rx="3" className="fill-[#091224]" />
          <motion.rect
            x="248"
            y="46"
            height="32"
            rx="3"
            className="fill-[#2DD4BF]/25"
            animate={{width: hovered ? 64 : 28}}
            transition={{duration: 0.55, ease: EASE}}
          />
          <text x="246" y="96" className="fill-[#94A3B8] font-mono text-[7.5px]">
            03 · RESOLVE
          </text>
        </motion.g>

        {/* Studio Editing Timeline Bar (Bottom) */}
        <g>
          <rect x="28" y="136" width="304" height="24" rx="5" className="fill-[#070D1A] stroke-[#1E293B]" strokeWidth="1" />
          {/* Track Clips */}
          <rect x="36" y="142" width="76" height="5" rx="2" className="fill-[#3B82F6]/65" />
          <rect x="118" y="142" width="112" height="5" rx="2" className="fill-[#60A5FA]/85" />
          <rect x="236" y="142" width="88" height="5" rx="2" className="fill-[#2DD4BF]/65" />
          {/* Audio/Score Track */}
          <rect x="36" y="151" width="142" height="3.5" rx="1.5" className="fill-[#334155]" />
          <rect x="186" y="151" width="138" height="3.5" rx="1.5" className="fill-[#1E3A5F]" />

          {/* Moving Playhead */}
          <motion.g
            animate={
              reduced
                ? {x: 120}
                : hovered
                  ? {x: [40, 312]}
                  : {x: [56, 224, 56]}
            }
            transition={
              reduced
                ? {duration: 0}
                : hovered
                  ? {duration: 2.2, repeat: Infinity, ease: 'linear'}
                  : {duration: 7.5, repeat: Infinity, ease: 'easeInOut'}
            }
          >
            <line x1="0" y1="133" x2="0" y2="162" stroke="#F8FAFC" strokeWidth="1.4" />
            <polygon points="-4,132 4,132 0,137" className="fill-[#60A5FA]" />
          </motion.g>
        </g>
      </svg>
    </div>
  );
}

/* ============================================================================
   CARD 06: PHILOSOPHY — EMOTIONAL ANCHOR
   Visual concept: An idea becoming meaningful impact (Abstract glowing seed
   point -> radiating fine pathways -> calm responsive constellation behind quote)
============================================================================ */
const PHILOSOPHY_NODES = [
  {id: 'p1', cx: 292, cy: 48, r: 3.8},
  {id: 'p2', cx: 236, cy: 26, r: 2.6},
  {id: 'p3', cx: 348, cy: 76, r: 2.8},
  {id: 'p4', cx: 256, cy: 108, r: 2.6},
  {id: 'p5', cx: 326, cy: 146, r: 3},
  {id: 'p6', cx: 184, cy: 56, r: 2.2},
  {id: 'p7', cx: 356, cy: 24, r: 2.2},
  {id: 'p8', cx: 214, cy: 162, r: 2.2},
];

const PHILOSOPHY_EDGES = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [1, 5],
  [1, 6],
  [2, 6],
  [2, 4],
  [3, 4],
  [3, 7],
  [4, 7],
];

function PhilosophyConstellation({
  hovered,
  springX,
  springY,
  reduced,
}: VisualProps) {
  const shiftX = useTransform(springX, [-1, 1], reduced ? [0, 0] : [-12, 12]);
  const shiftY = useTransform(springY, [-1, 1], reduced ? [0, 0] : [-9, 9]);

  return (
    <svg
      viewBox="0 0 380 260"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    >
      <defs>
        <radialGradient id="philSeedGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#2563EB" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#0B1221" stopOpacity="0" />
        </radialGradient>
      </defs>

      <motion.g style={{x: shiftX, y: shiftY}}>
        {/* Ambient Seed Halo */}
        <motion.circle
          cx="292"
          cy="48"
          r="95"
          fill="url(#philSeedGlow)"
          animate={
            reduced
              ? {opacity: 0.55}
              : {
                  scale: hovered ? [1, 1.15, 1] : [0.94, 1.06, 0.94],
                  opacity: hovered ? [0.75, 1, 0.75] : [0.45, 0.7, 0.45],
                }
          }
          transition={{duration: hovered ? 2.8 : 5.5, repeat: Infinity, ease: 'easeInOut'}}
          style={{transformOrigin: '292px 48px'}}
        />

        {/* Fine Connecting Idea Pathways */}
        {PHILOSOPHY_EDGES.map(([a, b], idx) => {
          const from = PHILOSOPHY_NODES[a];
          const to = PHILOSOPHY_NODES[b];
          return (
            <motion.line
              key={`${a}-${b}`}
              x1={from.cx}
              y1={from.cy}
              x2={to.cx}
              y2={to.cy}
              stroke="#60A5FA"
              strokeWidth={hovered ? 0.95 : 0.65}
              initial={{pathLength: 0, opacity: 0}}
              whileInView={{pathLength: 1, opacity: hovered ? 0.55 : 0.28}}
              viewport={{once: true, amount: 0.25}}
              animate={{opacity: hovered ? 0.52 : 0.25}}
              transition={{duration: 0.8, delay: idx * 0.04, ease: EASE}}
            />
          );
        })}

        {/* Constellation Nodes */}
        {PHILOSOPHY_NODES.map((node, idx) => (
          <motion.circle
            key={node.id}
            cx={node.cx}
            cy={node.cy}
            r={idx === 0 && hovered ? node.r + 1.4 : node.r}
            fill={idx === 0 ? '#93C5FD' : '#60A5FA'}
            initial={{scale: 0, opacity: 0}}
            whileInView={{scale: 1, opacity: idx === 0 ? 1 : 0.65}}
            viewport={{once: true, amount: 0.25}}
            animate={
              reduced
                ? {opacity: idx === 0 ? 0.95 : 0.55}
                : {
                    opacity:
                      idx === 0
                        ? [0.75, 1, 0.75]
                        : hovered
                          ? [0.55, 0.95, 0.55]
                          : [0.3, 0.6, 0.3],
                  }
            }
            transition={{
              duration: 3.6 + (idx % 3),
              repeat: Infinity,
              delay: idx * 0.25,
              ease: 'easeInOut',
            }}
            style={{transformOrigin: `${node.cx}px ${node.cy}px`}}
          />
        ))}
      </motion.g>
    </svg>
  );
}

/* ============================================================================
   INTERACTIVE EXPERTISE CARD WRAPPER
   Preserves exact existing typography, spacing, borders, and CTA while
   integrating each card's distinct animated visual & cursor-parallax state.
============================================================================ */
interface ExpertiseCardProps {
  pillar: PillarItem;
  onNavigate: () => void;
}

export function ExpertiseCard({pillar, onNavigate}: ExpertiseCardProps) {
  const reduced = Boolean(useReducedMotion());
  const [hovered, setHovered] = useState(false);
  const {
    springX,
    springY,
    rotateX,
    rotateY,
    glareBackground,
    handleMouseMove,
    resetTilt,
  } = useTiltSpring(reduced, false);

  const handleMouseLeave = () => {
    setHovered(false);
    resetTilt();
  };

  const renderVisual = () => {
    const props: VisualProps = {hovered, springX, springY, reduced};
    switch (pillar.id) {
      case 'pillar-tech':
        return <TechInnovationVisual {...props} />;
      case 'pillar-edu':
        return <EducationVisual {...props} />;
      case 'pillar-biz':
        return <EntrepreneurshipVisual {...props} />;
      case 'pillar-research':
        return <ResearchDataVisual {...props} />;
      case 'pillar-creative':
        return <CreativeStorytellingVisual {...props} />;
      default:
        return <TechInnovationVisual {...props} />;
    }
  };

  return (
    <div className="[perspective:1000px] h-full">
      <motion.article
        initial={{opacity: 0, y: 18}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.2}}
        whileHover={reduced ? undefined : {y: -5}}
        transition={SPRING_SOFT}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={() => setHovered((prev) => !prev)}
        className="group relative flex h-full flex-col justify-between rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#0D1526] p-6 transition-colors duration-200 hover:border-[#93C5FD] dark:hover:border-[#3B82F6]/65 hover:shadow-lg hover:shadow-[#0B1221]/[0.06] dark:hover:shadow-black/30 will-change-transform"
      >
        {/* Subtle Pointer-Tracked Specular Sheen */}
        {!reduced && (
          <motion.div
            aria-hidden="true"
            style={{background: glareBackground}}
            animate={{opacity: hovered ? 1 : 0}}
            transition={{duration: 0.25}}
            className="pointer-events-none absolute inset-0 rounded-xl"
          />
        )}

        <div className="relative z-10" style={{transform: 'translateZ(14px)'}}>
          <div className="mb-5">{renderVisual()}</div>

          <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-[#94A3B8]">
            {pillar.number}.
          </span>
          <h3 className="mt-2.5 font-display text-xl font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
            {pillar.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            {pillar.description}
          </p>
        </div>

        <div
          className="relative z-10 mt-6 pt-4 border-t border-[#E5E3DB] dark:border-[#1E293B]"
          style={{transform: 'translateZ(10px)'}}
        >
          <button
            type="button"
            onClick={onNavigate}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B1221] dark:text-[#E2E8F0] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors"
          >
            <span>
              {pillar.targetRoute === '/projects'
                ? `View ${pillar.filterLink.toLowerCase()} work`
                : 'View research capabilities'}
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </motion.article>
    </div>
  );
}

/* ============================================================================
   INTERACTIVE PHILOSOPHY ANCHOR CARD (CARD 06)
============================================================================ */
interface PhilosophyCardProps {
  philosophy: string;
  onReadStory: () => void;
}

export function PhilosophyCard({
  philosophy,
  onReadStory,
}: PhilosophyCardProps) {
  const reduced = Boolean(useReducedMotion());
  const [hovered, setHovered] = useState(false);
  const {
    springX,
    springY,
    rotateX,
    rotateY,
    glareBackground,
    handleMouseMove,
    resetTilt,
  } = useTiltSpring(reduced, true);

  const handleMouseLeave = () => {
    setHovered(false);
    resetTilt();
  };

  return (
    <div className="[perspective:1000px] h-full">
      <motion.article
        initial={{opacity: 0, y: 18}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.2}}
        whileHover={reduced ? undefined : {y: -5}}
        transition={SPRING_SOFT}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={() => setHovered((prev) => !prev)}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl bg-[#0B1221] dark:bg-[#111D35] border border-[#1E293B] hover:border-[#3B82F6]/65 p-6 text-white transition-colors duration-200 hover:shadow-xl hover:shadow-[#0B1221]/30 will-change-transform"
      >
        {/* Subtle Abstract Idea-to-Impact Network behind Quotation */}
        <PhilosophyConstellation
          hovered={hovered}
          springX={springX}
          springY={springY}
          reduced={reduced}
        />

        {/* Soft Legibility Vignette ensuring Quote stays crisp at all times */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0B1221]/92 via-[#0B1221]/65 to-transparent"
        />

        {/* Pointer-Tracked Ambient Cobalt Sheen */}
        {!reduced && (
          <motion.div
            aria-hidden="true"
            style={{background: glareBackground}}
            animate={{opacity: hovered ? 1 : 0}}
            transition={{duration: 0.25}}
            className="pointer-events-none absolute inset-0 rounded-xl"
          />
        )}

        <div
          className="relative z-10 flex flex-1 flex-col justify-center py-4"
          style={{transform: 'translateZ(16px)'}}
        >
          <span className="font-mono text-xs text-[#93C5FD]">Philosophy</span>
          <blockquote className="mt-4 font-display text-xl font-medium leading-snug text-white sm:text-[1.35rem]">
            &ldquo;{philosophy}&rdquo;
          </blockquote>
        </div>

        <div
          className="relative z-10 mt-6 pt-4 border-t border-white/15"
          style={{transform: 'translateZ(10px)'}}
        >
          <button
            type="button"
            onClick={onReadStory}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#93C5FD] group-hover:text-white transition-colors"
          >
            <span>Read my full story</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </motion.article>
    </div>
  );
}
