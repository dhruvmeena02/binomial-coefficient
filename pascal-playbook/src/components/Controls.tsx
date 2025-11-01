import { Button } from "./ui/button";
import { Play, Pause, RotateCcw } from "lucide-react";
import { Slider } from "./ui/slider";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface ControlsProps {
  isRunning: boolean;
  isPaused: boolean;
  speed: number;
  mode: "recursive" | "dp";
  rows: number;
  onRun: () => void;
  onPause: () => void;
  onClear: () => void;
  onSpeedChange: (speed: number) => void;
  onModeChange: (mode: "recursive" | "dp") => void;
  onRowsChange: (rows: number) => void;
}

export const Controls = ({
  isRunning,
  isPaused,
  speed,
  mode,
  rows,
  onRun,
  onPause,
  onClear,
  onSpeedChange,
  onModeChange,
  onRowsChange,
}: ControlsProps) => {
  return (
    <div className="glass-panel p-6">
      <h2 className="text-2xl font-bold mb-6 text-primary">Controls</h2>

      <div className="space-y-6">
        {}
        <div className="space-y-2">
          <Label htmlFor="mode-select" className="text-sm font-semibold">
            Algorithm Mode
          </Label>
          <Select value={mode} onValueChange={onModeChange} disabled={isRunning}>
            <SelectTrigger id="mode-select" className="bg-secondary/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dp">Dynamic Programming</SelectItem>
              <SelectItem value="recursive">Recursive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {}
        <div className="space-y-2">
          <Label htmlFor="rows-select" className="text-sm font-semibold">
            Number of Rows
          </Label>
          <Select
            value={rows.toString()}
            onValueChange={(val) => onRowsChange(parseInt(val))}
            disabled={isRunning}
          >
            <SelectTrigger id="rows-select" className="bg-secondary/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[5, 6, 7, 8, 9, 10].map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num} rows
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {}
        <div className="flex gap-3">
          {!isRunning ? (
            <Button
              onClick={onRun}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              size="lg"
            >
              <Play className="mr-2 h-5 w-5" />
              Run
            </Button>
          ) : (
            <Button
              onClick={onPause}
              className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              size="lg"
            >
              <Pause className="mr-2 h-5 w-5" />
              {isPaused ? "Resume" : "Pause"}
            </Button>
          )}

          <Button
            onClick={onClear}
            variant="outline"
            className="flex-1 border-primary/50 hover:bg-primary/10"
            size="lg"
          >
            <RotateCcw className="mr-2 h-5 w-5" />
            Clear
          </Button>
        </div>

        {}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <Label htmlFor="speed-slider" className="text-sm font-semibold">
              Animation Speed
            </Label>
            <span className="text-sm text-muted-foreground">{speed}ms</span>
          </div>
          <Slider
            id="speed-slider"
            min={100}
            max={2000}
            step={100}
            value={[speed]}
            onValueChange={(vals) => onSpeedChange(vals[0])}
            className="cursor-pointer"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Fast</span>
            <span>Slow</span>
          </div>
        </div>

        {}
        <div className="pt-4 border-t border-border/50">
          <p className="text-xs text-muted-foreground leading-relaxed">
            {mode === "dp"
              ? "DP builds the triangle row by row using previous values."
              : "Recursive approach uses binomial coefficient C(n,k) formula."}
          </p>
        </div>
      </div>
    </div>
  );
};
