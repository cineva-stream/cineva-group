import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bug,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Download,
  FlaskConical,
  GitBranch,
  Globe,
  Heart,
  Languages,
  Layers,
  Lock,
  Menu,
  PencilLine,
  Plus,
  Rocket,
  ShieldCheck,
  Terminal,
  Unlock,
  Users,
  X,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

function GithubMark({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const map: Record<string, ComponentType<LucideProps>> = {
  external: ArrowUpRight,
  right: ArrowRight,
  left: ChevronLeft,
  "chevron-right": ChevronRight,
  "chevron-down": ChevronDown,
  plus: Plus,
  download: Download,
  check: Check,
  code: Code2,
  unlock: Unlock,
  book: BookOpen,
  users: Users,
  layers: Layers,
  rocket: Rocket,
  globe: Globe,
  heart: Heart,
  flask: FlaskConical,
  pen: PencilLine,
  bug: Bug,
  language: Languages,
  shield: ShieldCheck,
  lock: Lock,
  copy: Copy,
  branch: GitBranch,
  terminal: Terminal,
  menu: Menu,
  close: X,
};

export function Icon({
  name,
  size = 16,
  className,
}: {
  name: string;
  size?: 16 | 18;
  className?: string;
}) {
  if (name === "github") {
    return <GithubMark size={size} className={className} />;
  }
  const Comp = map[name];
  if (!Comp) return null;
  return (
    <Comp
      size={size}
      strokeWidth={1.5}
      aria-hidden="true"
      focusable="false"
      className={className}
    />
  );
}
