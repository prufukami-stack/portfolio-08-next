"use client";

import { FadeIn } from "./FadeIn";

interface SectionHeaderProps {
  label: string;
  title: string;
  light?: boolean;
}

export function SectionHeader({ label, title, light }: SectionHeaderProps) {
  return (
    <FadeIn>
      <span
        className={`block text-[0.7rem] tracking-[0.2em] uppercase font-semibold mb-2 ${
          light ? "text-[var(--color-accent-light)]" : "text-[var(--color-accent)]"
        }`}
      >
        {label}
      </span>
      <h2
        className={`font-serif text-2xl md:text-3xl font-semibold leading-snug mb-10 ${
          light ? "text-white" : "text-[var(--color-primary)]"
        }`}
      >
        {title}
        <span className={`block w-10 h-0.5 mt-4 ${light ? "bg-[var(--color-accent-light)]" : "bg-[var(--color-accent)]"}`} />
      </h2>
    </FadeIn>
  );
}
