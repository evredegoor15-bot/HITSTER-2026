import { motion } from 'motion/react';

interface BackgroundEffectsProps {
  theme: 'k3' | 'algemeen';
}

export default function BackgroundEffects({ theme }: BackgroundEffectsProps) {
  const isK3 = theme === 'k3';
  
  // Custom theme colors
  const gradient1 = isK3 
    ? 'bg-[radial-gradient(circle,rgba(236,72,153,0.15)_0%,transparent_50%)]' 
    : 'bg-[radial-gradient(circle,rgba(99,102,241,0.15)_0%,transparent_50%)]';
    
  const gradient2 = isK3 
    ? 'bg-[radial-gradient(circle,rgba(124,58,237,0.1)_0%,transparent_60%)]' 
    : 'bg-[radial-gradient(circle,rgba(168,85,247,0.1)_0%,transparent_60%)]';

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020617]">
      {/* Glow 1 */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 180, 270, 360],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className={`absolute -top-1/4 -left-1/4 w-[150%] h-[150%] ${gradient1}`}
      />
      
      {/* Glow 2 */}
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2],
          rotate: [360, 270, 180, 90, 0],
          opacity: [0.1, 0.15, 0.1]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className={`absolute -bottom-1/4 -right-1/4 w-[150%] h-[150%] ${gradient2}`}
      />

      {/* Floating particles/stars */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%",
            opacity: Math.random() * 0.5,
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{ 
            y: ["-10%", "110%"],
            opacity: [0, 0.5, 0]
          }}
          transition={{ 
            duration: Math.random() * 10 + 10, 
            repeat: Infinity, 
            delay: Math.random() * 10,
            ease: "linear"
          }}
          className={`absolute w-1 h-1 rounded-full ${isK3 ? 'bg-pink-300' : 'bg-indigo-300'}`}
        />
      ))}
    </div>
  );
}
