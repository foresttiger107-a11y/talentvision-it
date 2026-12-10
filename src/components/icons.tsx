import { Cloud, Compass, Cpu, ShieldCheck, Sparkles, Users } from "lucide-react";
import { site, type Service } from "@/lib/content";

const map = {
  users: Users,
  cpu: Cpu,
  compass: Compass,
  cloud: Cloud,
  sparkles: Sparkles,
  shield: ShieldCheck,
} as const;

export function ServiceIcon({ name, className }: { name: Service["icon"]; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} aria-hidden strokeWidth={1.6} />;
}

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <defs>
        <linearGradient id="tvx-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="0.5" stopColor="#6c4dff" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#tvx-g)" />
      {/* "T" crossbar + stem flowing into a "V" — talent meets vision */}
      <path d="M7 8.5h18v3H7z" fill="#fff" />
      <path d="M10 13.5h3.3l2.7 7.2 2.7-7.2H22l-4.4 10.5h-3.2z" fill="#fff" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`flex flex-col leading-none ${className ?? ""}`}>
      <span className="font-display text-xl font-semibold tracking-tight">
        Talent<span className="text-gradient">Vision</span>
      </span>
      <span className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.32em] text-white/55">
        {site.descriptor}
      </span>
    </span>
  );
}
