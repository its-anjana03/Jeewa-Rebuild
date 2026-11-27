import { cn } from "@/lib/utils";

/** Pure-CSS marquee (after Magic UI). Pauses on hover and stops for reduced motion. */
export function Marquee({
  children,
  className,
  duration = 40,
  reverse = false,
  repeat = 2,
}: {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  reverse?: boolean;
  repeat?: number;
}) {
  return (
    <div
      className={cn("group flex overflow-hidden [--gap:1rem] [gap:var(--gap)]", className)}
      style={{ ["--duration" as string]: `${duration}s` }}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <div
          key={i}
          aria-hidden={i > 0}
          className={cn(
            "flex shrink-0 animate-marquee justify-around [gap:var(--gap)] group-hover:[animation-play-state:paused] motion-reduce:animate-none",
            reverse && "[animation-direction:reverse]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
