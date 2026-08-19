import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';

interface Card3DProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string; // hex or rgb color for cursor spotlight
  onClick?: () => void;
  dataCursor?: string;
}

export const Card3D: React.FC<Card3DProps> = ({
  children,
  className = '',
  glowColor = '#C75D38',
  onClick,
  dataCursor,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Mouse offset relative to card center (-0.5 to +0.5)
    const xPct = (e.clientX - rect.left) / width - 0.5;
    const yPct = (e.clientY - rect.top) / height - 0.5;

    // 3D perspective tilt angles (max 10deg)
    setRotateX(-yPct * 12);
    setRotateY(xPct * 12);

    // Cursor spotlight coordinates in percentage
    const spotX = ((e.clientX - rect.left) / width) * 100;
    const spotY = ((e.clientY - rect.top) / height) * 100;
    setSpotlightPos({ x: spotX, y: spotY, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setSpotlightPos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      data-cursor={dataCursor}
      style={{
        perspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      animate={{
        rotateX: rotateX,
        rotateY: rotateY,
      }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 25,
      }}
      className={`relative group rounded-2xl overflow-hidden transition-shadow duration-500 ${className}`}
    >
      {/* Dynamic Cursor Spotlight Border Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(400px circle at ${spotlightPos.x}% ${spotlightPos.y}%, ${glowColor}33, transparent 70%)`,
        }}
      />

      {/* Cybernetic Corner Accent Crosshairs */}
      <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#C75D38]/50 opacity-0 group-hover:opacity-100 transition-opacity z-20" />
      <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#C75D38]/50 opacity-0 group-hover:opacity-100 transition-opacity z-20" />
      <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#C75D38]/50 opacity-0 group-hover:opacity-100 transition-opacity z-20" />
      <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#C75D38]/50 opacity-0 group-hover:opacity-100 transition-opacity z-20" />

      {/* 3D Depth Card Inner Layer */}
      <div
        style={{ transform: 'translateZ(15px)' }}
        className="relative z-10 w-full h-full"
      >
        {children}
      </div>
    </motion.div>
  );
};
