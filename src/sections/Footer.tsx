import { Linkedin, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';
import { content } from '../data/content';

const SOCIAL_ICONS: Record<string, LucideIcon> = { linkedin: Linkedin, x: X };

export function Footer() {
  return (
    <footer id="contact" className="bg-[#0C0C0C] px-5 pb-10 pt-4 sm:px-8 md:px-10">
      <FadeIn className="flex flex-col items-center gap-10 text-center">
        <h2 className="hero-heading font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(2.5rem, 9vw, 120px)' }}>
          {content.footer.heading}
        </h2>
        <ContactButton href={`mailto:${content.email}`} />
        <a href={`mailto:${content.email}`} className="font-light tracking-wide text-[#D7E2EA]/70 transition-opacity hover:opacity-70">
          {content.email}
        </a>
        <div className="flex items-center gap-5">
          {content.socials.map((s) => {
            const Icon = SOCIAL_ICONS[s.icon];
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D7E2EA]/20 text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
              >
                <Icon className="h-4 w-4" strokeWidth={1.75} />
              </a>
            );
          })}
        </div>
      </FadeIn>
      <p className="mt-20 text-center text-sm font-light uppercase tracking-widest text-[#646973]">{content.footer.note}</p>
    </footer>
  );
}
