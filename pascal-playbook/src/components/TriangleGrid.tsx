import { motion } from "framer-motion";

interface TriangleGridProps {
  triangle: number[][];
  activeCell?: { row: number; col: number };
}

export const TriangleGrid = ({ triangle, activeCell }: TriangleGridProps) => {
  return (
    <div className="flex flex-col items-center justify-center gap-2 p-8 min-h-[500px]">
      {triangle.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-2 md:gap-3">
          {row.map((value, colIndex) => {
            const isActive =
              activeCell?.row === rowIndex && activeCell?.col === colIndex;
            const isVisible = value !== null;

            return (
              <motion.div
                key={`${rowIndex}-${colIndex}`}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{
                  opacity: isVisible ? 1 : 0,
                  scale: isVisible ? 1 : 0.5,
                }}
                transition={{
                  duration: 0.4,
                  ease: "easeOut",
                }}
                className={`
                  relative w-12 h-12 md:w-16 md:h-16 
                  flex items-center justify-center
                  rounded-lg font-bold text-sm md:text-lg
                  transition-all duration-300
                  ${
                    isActive
                      ? "bg-accent text-accent-foreground scale-110 cell-glow z-10"
                      : "bg-primary/20 text-primary border border-primary/30"
                  }
                  ${isVisible ? "hover:scale-105 cursor-pointer" : ""}
                `}
              >
                {isVisible && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {value}
                  </motion.span>
                )}
                
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-lg bg-accent/20"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      ))}
      
      {triangle.length === 0 && (
        <div className="text-muted-foreground text-center py-20">
          <p className="text-xl mb-2">Ready to visualize Pascal's Triangle</p>
          <p className="text-sm">Click Run to start the animation</p>
        </div>
      )}
    </div>
  );
};
