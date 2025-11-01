import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { motion } from "framer-motion";

interface CodePanelProps {
  code: string;
  highlightedLine?: number;
  mode: "recursive" | "dp";
}

export const CodePanel = ({ code, highlightedLine, mode }: CodePanelProps) => {
  const lines = code.split("\n");

  return (
    <div className="glass-panel p-6 h-full flex flex-col">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-primary mb-1">
          {mode === "recursive" ? "Recursive Approach" : "Dynamic Programming"}
        </h3>
        <p className="text-sm text-muted-foreground">
          {mode === "recursive"
            ? "Building triangle through recursive calls"
            : "Bottom-up tabulation approach"}
        </p>
      </div>

      <div className="flex-1 overflow-auto rounded-lg border border-border/50 bg-background/50">
        <div className="relative">
          {lines.map((line, index) => {
            const lineNumber = index + 1;
            const isHighlighted = highlightedLine === lineNumber;

            return (
              <div
                key={index}
                className={`
                  relative flex items-start px-4 py-1 transition-all duration-300
                  ${isHighlighted ? "bg-accent/20" : ""}
                `}
              >
                <span
                  className={`
                    w-8 flex-shrink-0 text-right mr-4 text-xs
                    ${
                      isHighlighted
                        ? "text-accent font-bold"
                        : "text-muted-foreground"
                    }
                  `}
                >
                  {lineNumber}
                </span>
                
                <code
                  className={`
                    flex-1 text-sm font-mono
                    ${isHighlighted ? "text-accent font-semibold" : "text-foreground"}
                  `}
                >
                  {line || " "}
                </code>

                {isHighlighted && (
                  <motion.div
                    className="absolute left-0 top-0 bottom-0 w-1 bg-accent code-highlight"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
        <div className="w-3 h-3 rounded-full bg-accent animate-pulse-glow" />
        <span>
          {highlightedLine
            ? `Executing line ${highlightedLine}`
            : "Ready to execute"}
        </span>
      </div>
    </div>
  );
};
