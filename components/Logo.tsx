import { cn } from "@/lib/ui";

export function Logo({
  className,
  markClassName,
  textClassName,
  showText = true,
}: {
  className?: string;
  markClassName?: string;
  textClassName?: string;
  showText?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 44 44"
        aria-hidden="true"
        className={cn("h-9 w-9 shrink-0", markClassName ?? "h-9 w-9")}
        fill="none"
      >
        <rect
          x="10"
          y="4"
          width="31"
          height="31"
          rx="9.5"
          fill="var(--accent)"
          transform="rotate(-9 22 22)"
        />
        <rect
          x="4.75"
          y="8.75"
          width="31"
          height="31"
          rx="9.5"
          fill="var(--primary)"
          stroke="var(--ink)"
          strokeWidth="1.6"
        />
        <path
          d="M17.4 19.3v9.9a1 1 0 0 0 1.53.85l8.3-4.95a1 1 0 0 0 0-1.7l-8.3-4.95a1 1 0 0 0-1.53.85Z"
          fill="var(--primary-ink)"
          stroke="var(--primary-ink)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      {showText ? (
        <span
          className={cn(
            "font-serif leading-none tracking-tight text-ink",
            textClassName ?? "text-[23px]",
          )}
        >
          Mi<span className="italic">Playlist</span>
        </span>
      ) : null}
    </span>
  );
}
