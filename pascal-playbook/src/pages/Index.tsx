import { useState, useEffect } from "react";
import { TriangleGrid } from "@/components/TriangleGrid";
import { CodePanel } from "@/components/CodePanel";
import { Controls } from "@/components/Controls";
import {
  generateDPSteps,
  generateRecursiveSteps,
  dpCode,
  recursiveCode,
  AnimationStep,
} from "@/utils/algorithms";
import { motion } from "framer-motion";

const Index = () => {
  const [mode, setMode] = useState<"recursive" | "dp">("dp");
  const [rows, setRows] = useState(7);
  const [triangle, setTriangle] = useState<number[][]>([]);
  const [activeCell, setActiveCell] = useState<{ row: number; col: number }>();
  const [highlightedLine, setHighlightedLine] = useState<number>();
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(500);
  const [stepIndex, setStepIndex] = useState(0);
  const [steps, setSteps] = useState<AnimationStep[]>([]);

  const code = mode === "dp" ? dpCode : recursiveCode;

  useEffect(() => {
    if (!isRunning || isPaused || stepIndex >= steps.length) return;

    const timer = setTimeout(() => {
      const step = steps[stepIndex];

      if (step.type === "line") {
        setHighlightedLine(step.lineNumber);
      } else if (step.type === "cell" && step.row !== undefined && step.col !== undefined) {
        setActiveCell({ row: step.row, col: step.col });

        setTriangle((prev) => {
          const newTriangle = [...prev];
          while (newTriangle.length <= step.row!) {
            newTriangle.push([]);
          }
          while (newTriangle[step.row!].length <= step.col!) {
            newTriangle[step.row!].push(null as any);
          }

          
          if (step.col === 0 || step.col === step.row) {
            newTriangle[step.row!][step.col!] = 1;
          } else {
            const leftParent = newTriangle[step.row! - 1]?.[step.col! - 1] || 0;
            const rightParent = newTriangle[step.row! - 1]?.[step.col!] || 0;
            newTriangle[step.row!][step.col!] = leftParent + rightParent;
          }

          return newTriangle;
        });
      }

      setStepIndex((prev) => prev + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [isRunning, isPaused, stepIndex, steps, speed]);

  useEffect(() => {
    if (stepIndex >= steps.length && steps.length > 0) {
      setIsRunning(false);
      setActiveCell(undefined);
      setHighlightedLine(undefined);
    }
  }, [stepIndex, steps.length]);

  const handleRun = () => {
    if (!isRunning) {
      const newSteps = mode === "dp" ? generateDPSteps(rows) : generateRecursiveSteps(rows);
      setSteps(newSteps);
      setTriangle([]);
      setStepIndex(0);
      setIsRunning(true);
      setIsPaused(false);
    }
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  const handleClear = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTriangle([]);
    setActiveCell(undefined);
    setHighlightedLine(undefined);
    setSteps([]);
    setStepIndex(0);
  };

  const handleModeChange = (newMode: "recursive" | "dp") => {
    handleClear();
    setMode(newMode);
  };

  const handleRowsChange = (newRows: number) => {
    handleClear();
    setRows(newRows);
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
      >
        {}
        <div className="text-center mb-8">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Pascal's Triangle Visualizer
          </motion.h1>
          <motion.p
            className="text-muted-foreground text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Watch the magic of dynamic programming and recursion unfold
          </motion.p>
        </div>

        {}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <Controls
              isRunning={isRunning}
              isPaused={isPaused}
              speed={speed}
              mode={mode}
              rows={rows}
              onRun={handleRun}
              onPause={handlePause}
              onClear={handleClear}
              onSpeedChange={setSpeed}
              onModeChange={handleModeChange}
              onRowsChange={handleRowsChange}
            />
          </motion.div>

          {}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-2 space-y-6"
          >
            {}
            <div className="glass-panel overflow-auto">
              <TriangleGrid triangle={triangle} activeCell={activeCell} />
            </div>

            {}
            <div className="h-96">
              <CodePanel code={code} highlightedLine={highlightedLine} mode={mode} />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Index;
