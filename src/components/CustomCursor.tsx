import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const rawMouseX = useMotionValue(-100);
  const rawMouseY = useMotionValue(-100);

  // Smooth luxury spring trailing
  const cursorX = useSpring(rawMouseX, { damping: 26, stiffness: 380, mass: 0.3 });
  const cursorY = useSpring(rawMouseY, { damping: 26, stiffness: 380, mass: 0.3 });

  // Subtle rotation derived from velocity/movement
  const rotateVal = useTransform(cursorX, (val) => (val % 360) * 0.4);

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      rawMouseX.set(e.clientX);
      rawMouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        const text = cursorTarget.getAttribute('data-cursor') || '';
        setCursorText(text);
        setIsHovered(true);
        return;
      }

      const interactive = target.closest('button, a, input, textarea, select, [role="button"]');
      if (interactive) {
        setIsHovered(true);
        setCursorText('');
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible, rawMouseX, rawMouseY]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-50 hidden md:flex items-center justify-center select-none"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      {/* Star Shaped Follower Cursor */}
      <motion.svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="#C75D38"
        xmlns="http://www.w3.org/2000/svg"
        style={{ rotate: rotateVal }}
        animate={{
          scale: isHovered ? 1.45 : 1,
        }}
        transition={{
          scale: { type: 'spring', damping: 22, stiffness: 320 }
        }}
        className="drop-shadow-[0_0_12px_rgba(199,93,56,0.85)]"
      >
        {/* 5-Point Star Icon */}
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
      </motion.svg>

      {/* Tiny clean monospaced label when hovering labeled items */}
      {cursorText && (
        <motion.span
          initial={{ opacity: 0, x: -3 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute left-5 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded bg-[#16181F] border border-[#2D303A] text-[#F4F0E8] font-mono text-[9px] uppercase font-bold tracking-widest whitespace-nowrap shadow-xl"
        >
          {cursorText}
        </motion.span>
      )}
    </motion.div>
  );
};
