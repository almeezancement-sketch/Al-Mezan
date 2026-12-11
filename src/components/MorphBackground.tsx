import React from 'react';
import { motion } from 'motion/react';
import { MorphPattern, SlideTheme } from '../data/presentationData';

interface MorphBackgroundProps {
  morph: MorphPattern;
  theme: SlideTheme;
}

const MORPH_TRANSITION = {
  duration: 0.9,
  ease: [0.22, 1, 0.36, 1] as const,
};

export const MorphBackground: React.FC<MorphBackgroundProps> = ({
  morph,
  theme,
}) => {
  const isLight = theme === 'light' || theme === 'photo-light';

  // Coordinates & scales for the primary concentric architectural rings
  const ringTransform = (() => {
    switch (morph) {
      case 'intro-cover':
        return { x: 0, y: -32, scale: 1.04, opacity: 0.85 };
      case 'cover-rings':
        return { x: 320, y: 0, scale: 0.92, opacity: 0.9 };
      case 'horizon-arch':
        return { x: -260, y: 120, scale: 1.45, opacity: 0.35 };
      case 'split-arc':
        return { x: 320, y: 0, scale: 1.35, opacity: 0.55 };
      case 'constellation':
      case 'channels':
        return { x: 0, y: 18, scale: 1.05, opacity: 0.5 };
      case 'left-index':
      case 'feature-twin':
        return { x: 390, y: 10, scale: 1.5, opacity: 0.45 };
      case 'closing':
        return { x: 0, y: -55, scale: 1.15, opacity: 0.75 };
      default:
        return { x: -340, y: 140, scale: 1.25, opacity: 0.28 };
    }
  })();

  // Coordinates for the large curved architectural foundation arc
  const arcPosition = (() => {
    switch (morph) {
      case 'split-arc':
      case 'left-index':
      case 'feature-twin':
        return { x: '62%', y: '0%', rotate: 180, opacity: 1 };
      case 'intro-cover':
      case 'cover-rings':
      case 'closing':
        return { x: '0%', y: '72%', rotate: 90, opacity: 0.5 };
      default:
        return { x: '84%', y: '18%', rotate: 168, opacity: 0.25 };
    }
  })();

  const ringStroke = isLight
    ? 'rgba(11, 34, 65, 0.14)'
    : 'rgba(197, 155, 95, 0.22)';
  const ringStrokeInner = isLight
    ? 'rgba(197, 155, 95, 0.35)'
    : 'rgba(221, 187, 130, 0.32)';

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none transition-colors duration-700 ${
        isLight
          ? 'bg-[#F4F1EA] concrete-grain'
          : 'bg-[#07162B] concrete-grain-dark'
      }`}
    >
      {/* Subtle radial atmospheric gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background: isLight
            ? 'radial-gradient(circle at 75% 25%, rgba(197, 155, 95, 0.12), transparent 55%)'
            : 'radial-gradient(circle at 50% 42%, rgba(22, 62, 114, 0.45), rgba(6, 17, 34, 0.92) 72%)',
        }}
      />

      {/* Architectural Technical Blueprint Grid Lines */}
      <motion.div
        animate={{
          opacity:
            morph === 'blueprint' ||
            morph === 'pillars-grid' ||
            morph === 'balance-beam'
              ? 0.24
              : 0.08,
        }}
        transition={MORPH_TRANSITION}
        className="absolute inset-0"
        style={{
          backgroundImage: isLight
            ? 'linear-gradient(to right, rgba(11,34,65,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,34,65,0.12) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(197,155,95,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(197,155,95,0.16) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Sweeping Navy/Gold Architectural Arc Panel (Inspired by Reference Video Morph) */}
      <motion.div
        initial={false}
        animate={{
          x: arcPosition.x,
          y: arcPosition.y,
          rotate: arcPosition.rotate,
          opacity: arcPosition.opacity,
        }}
        transition={MORPH_TRANSITION}
        className="absolute inset-y-[-25%] left-0 w-[85%] rounded-full border border-[#C59B5F]/25"
        style={{
          background: isLight
            ? 'linear-gradient(135deg, #0B2241 0%, #07162B 100%)'
            : 'linear-gradient(135deg, rgba(19, 48, 88, 0.85) 0%, rgba(11, 34, 65, 0.95) 100%)',
          boxShadow: '0 0 80px rgba(7, 22, 43, 0.45)',
        }}
      />

      {/* Concentric Balance Rings (Morphing Centerpiece) */}
      <motion.svg
        initial={false}
        animate={{
          x: ringTransform.x,
          y: ringTransform.y,
          scale: ringTransform.scale,
          opacity: ringTransform.opacity,
        }}
        transition={MORPH_TRANSITION}
        viewBox="0 0 800 800"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px]"
      >
        <motion.circle
          cx="400"
          cy="400"
          r="340"
          fill="none"
          stroke={ringStroke}
          strokeWidth="1"
          strokeDasharray="6 8"
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '400px', originY: '400px' }}
        />
        <motion.circle
          cx="400"
          cy="400"
          r="265"
          fill="none"
          stroke={ringStrokeInner}
          strokeWidth="1.25"
        />
        <motion.circle
          cx="400"
          cy="400"
          r="195"
          fill="none"
          stroke={ringStroke}
          strokeWidth="1"
        />
        {/* Precision Balance Crosshair & Fulcrum Dots */}
        <line
          x1="40"
          y1="400"
          x2="760"
          y2="400"
          stroke={ringStroke}
          strokeWidth="0.75"
        />
        <circle cx="135" cy="400" r="3" fill="#C59B5F" opacity="0.65" />
        <circle cx="665" cy="400" r="3" fill="#C59B5F" opacity="0.65" />
      </motion.svg>

      {/* Gold Balance Horizon Hairline */}
      <motion.div
        animate={{
          scaleX: morph === 'balance-beam' || morph === 'cover-rings' ? 1 : 0.72,
          opacity: isLight ? 0.45 : 0.35,
        }}
        transition={MORPH_TRANSITION}
        className="absolute bottom-11 left-12 right-12 h-px bg-gradient-to-r from-transparent via-[#C59B5F]/55 to-transparent"
      />
    </div>
  );
};
