import { cn } from "@/lib/utils";

interface RollTextProps {
  children: string;
  className?: string;
}

export function RollText({ children, className }: RollTextProps) {
  return (
    <span className={cn("rl-roll", className)}>
      <span className="rl-roll-inner">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  );
}
