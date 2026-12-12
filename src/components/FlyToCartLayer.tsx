import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export interface FlyingItem {
  id: number;
  image: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

interface FlyToCartLayerProps {
  items: FlyingItem[];
  onDone: (id: number) => void;
}

export const FlyToCartLayer: React.FC<FlyToCartLayerProps> = ({ items, onDone }) => {
  return (
    <div className="pointer-events-none fixed inset-0 z-[95] overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {items.map((item) => {
          const midX = (item.startX + item.endX) / 2;
          const midY = Math.min(item.startY, item.endY) - 120;
          return (
            <motion.div
              key={item.id}
              initial={{
                x: item.startX - 28,
                y: item.startY - 28,
                scale: 1,
                opacity: 1,
              }}
              animate={{
                x: [item.startX - 28, midX - 22, item.endX - 14],
                y: [item.startY - 28, midY - 22, item.endY - 14],
                scale: [1, 0.85, 0.28],
                opacity: [1, 1, 0.2],
              }}
              transition={{
                duration: 0.78,
                ease: [0.22, 1, 0.36, 1],
                times: [0, 0.45, 1],
              }}
              onAnimationComplete={() => onDone(item.id)}
              className="absolute top-0 left-0 h-14 w-14 overflow-hidden rounded-full border-2 border-[#F6DFC1] shadow-[0_0_28px_rgba(229,184,135,0.85)] bg-[#140F11]"
            >
              <img
                src={item.image}
                alt=""
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
