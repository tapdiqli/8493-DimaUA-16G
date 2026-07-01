import { cn } from "@/lib/utils";

export function ScoreRing({
  score,
  size = 48,
  className,
}: {
  score: number;
  size?: number;
  className?: string;
}) {
  const pct = (score / 5) * 100;
  const stroke = 3;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
      aria-label={`Score ${score.toFixed(1)} out of 5`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="text-primary transition-all"
        />
      </svg>
      <span className="absolute font-display text-xs font-bold text-primary">
        {score.toFixed(1)}
      </span>
    </div>
  );
}
