import React from 'react';
import { motion } from 'framer-motion';

interface PushUpLogoProps {
  className?: string;
}

/**
 * Biểu tượng người đang hít đất (chỉ có hình tượng thuần túy, không nền)
 */
export const PushUpLogo: React.FC<PushUpLogoProps> = ({
  className = 'w-11 h-8',
}) => (
  <svg
    viewBox="0 0 52 32"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* Đầu */}
    <circle cx="40.5" cy="9.5" r="3.4" fill="#FFFFFF" />
    {/* Thân người & chân đang giữ thẳng plank hít đất */}
    <path
      d="M8 24.5 L35.5 12.5 L37.2 15.8 L11.5 26.5 Z"
      fill="#FFFFFF"
    />
    {/* Cánh tay chống đẩy vuông góc */}
    <path
      d="M34.5 14.5 L34.5 25.5"
      stroke="#FFFFFF"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M34.5 25.5 L38.5 25.5"
      stroke="#FFFFFF"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    {/* Mũi chân chạm sàn */}
    <path
      d="M8 24.5 L5.5 26.5"
      stroke="#FFFFFF"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    {/* Vạch sàn nhấn màu #A2A363 */}
    <path
      d="M3 28.5 L47 28.5"
      stroke="#A2A363"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

interface DisciplineConstellationProps {
  percent: number;
  accent?: 'violet' | 'olive' | 'moss' | 'purple' | 'mahogany';
  size?: number;
  textColor?: string;
}

export const DisciplineConstellation: React.FC<DisciplineConstellationProps> = ({
  percent,
  accent = 'violet',
  size = 84,
  textColor = '#3D322F',
}) => {
  const clamped = Math.max(0, Math.min(100, percent));
  const strokeColor =
    accent === 'olive'
      ? '#727638'
      : accent === 'moss'
      ? '#A2A363'
      : accent === 'purple'
      ? '#653C8C'
      : accent === 'mahogany'
      ? '#4E2A1C'
      : '#7F50DE';

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 88 88" className="w-full h-full -rotate-90">
        <circle
          cx="44"
          cy="44"
          r={radius}
          fill="none"
          stroke="rgba(61, 50, 47, 0.16)"
          strokeWidth="8"
        />
        <motion.circle
          cx="44"
          cy="44"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </svg>
      <span
        className="absolute font-display font-black text-xl"
        style={{ color: textColor }}
      >
        {Math.round(clamped)}%
      </span>
    </div>
  );
};
