import { useId } from "react";
import { cn } from "@/lib/utils";

/** CodePulse mark: a dark tile with a gradient hairline and a single pulse stroke. */
export function LogoMark({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={cn("size-6", className)}>
      <defs>
        <linearGradient id={`cp-s-${id}`} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7cf2c3" />
          <stop offset="1" stopColor="#58a6ff" />
        </linearGradient>
        <linearGradient id={`cp-b-${id}`} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" stopOpacity=".28" />
          <stop offset="1" stopColor="#ffffff" stopOpacity=".06" />
        </linearGradient>
      </defs>
      <rect x=".5" y=".5" width="31" height="31" rx="8" fill="#111215" stroke={`url(#cp-b-${id})`} />
      <path
        d="M6 16.5h4.5l2.5-6.5 4.5 13 2.5-6.5H26"
        stroke={`url(#cp-s-${id})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-[15px] font-semibold tracking-[-0.02em] text-zinc-100">CodePulse</span>
    </span>
  );
}
