import {
  Activity,
  Atom,
  Brain,
  Cloud,
  Code2,
  Globe,
  LayoutDashboard,
  Shield,
  Terminal,
  TerminalSquare,
  Trophy,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { content } from '../data/content';

const STACK_ICONS: Record<string, LucideIcon> = {
  JavaScript: Code2,
  React: Atom,
  Cybersecurity: Shield,
  'AI / ML': Brain,
  'SSH Honeypot': Terminal,
  Azure: Cloud,
  Linux: TerminalSquare,
  Dashboards: LayoutDashboard,
  Hackathons: Trophy,
  'Threat Data': Activity,
  'Web Apps': Globe,
};

export function SkillsSection() {
  const { heading, items, stack } = content.skills;
  return (
    <section
      id="skills"
      className="rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn>
        <h2
          className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          {heading}
        </h2>
      </FadeIn>
      <div className="mx-auto max-w-5xl">
        {items.map((item, i) => (
          <FadeIn
            key={item.name}
            delay={i * 0.1}
            className="flex items-start gap-5 py-8 sm:gap-8 sm:py-10 md:gap-12 md:py-12"
            style={{ borderTop: '1px solid rgba(12, 12, 12, 0.15)', ...(i === items.length - 1 ? { borderBottom: '1px solid rgba(12, 12, 12, 0.15)' } : {}) }}
          >
            <span className="flex-none font-black leading-none text-[#0C0C0C]" style={{ fontSize: 'clamp(3rem, 10vw, 140px)', width: '1.35em' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-3 pt-1 md:pt-3">
              <h3 className="font-medium uppercase text-[#0C0C0C]" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                {item.name}
              </h3>
              <p
                className="max-w-2xl font-light leading-relaxed text-[#0C0C0C]"
                style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)', opacity: 0.6 }}
              >
                {item.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
      <FadeIn delay={items.length * 0.1} className="mx-auto mt-16 flex max-w-5xl flex-wrap justify-center gap-3 sm:mt-20">
        {stack.map((label) => {
          const Icon = STACK_ICONS[label];
          return (
            <span
              key={label}
              className="flex items-center gap-2 rounded-full border border-[#0C0C0C]/15 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-[#0C0C0C]/70 sm:text-sm"
            >
              {Icon && <Icon className="h-4 w-4" strokeWidth={1.5} />}
              {label}
            </span>
          );
        })}
      </FadeIn>
    </section>
  );
}
