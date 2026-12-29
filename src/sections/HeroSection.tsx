import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';
import { ParticlePortrait } from '../components/ParticlePortrait';
import { content } from '../data/content';

export function HeroSection() {
  return (
    <section className="relative flex h-screen flex-col" style={{ overflowX: 'clip' }}>
      <FadeIn delay={0} y={-20} className="relative z-20">
        <nav className="flex justify-between px-6 pt-6 md:px-10 md:pt-8">
          {content.nav.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </FadeIn>

      <FadeIn delay={0.15} y={40} className="overflow-hidden">
        <h1
          className="hero-heading mt-6 w-full whitespace-nowrap text-center text-[15vw] font-black uppercase leading-none tracking-tight sm:mt-4 md:-mt-5"
          style={{ filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.85)) drop-shadow(0 14px 34px rgba(0,0,0,0.55))' }}
        >
          Hi, i’m {content.name}
        </h1>
      </FadeIn>

      <div className="relative z-20 mt-auto flex items-end justify-between px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            {content.heroTagline}
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton href={`mailto:${content.email}`} compact />
        </FadeIn>
      </div>

      <div className="hero-portrait-wrap">
        <FadeIn delay={0.6} y={30}>
          <ParticlePortrait />
        </FadeIn>

        {/* tiny readout beside the portrait, large screens only */}
        <FadeIn delay={1.3} y={0} className="pointer-events-none absolute right-full top-[44%] hidden pr-6 lg:block xl:pr-10">
          <div className="whitespace-nowrap font-mono text-[11px] leading-6 tracking-wider text-[#646973] xl:text-xs">
            <div className="mb-1 text-[#8dffbd]/70">// ahana.sys</div>
            {content.hud.map(([k, v]) => (
              <div key={k}>
                <span className="inline-block w-[5.5em]">{k}</span>
                <span className="text-[#BBCCD7]/80">: {v}</span>
              </div>
            ))}
            <div className="mt-4 text-[#646973]/80">move your cursor · click to burst</div>
          </div>
        </FadeIn>
        <FadeIn delay={1.3} y={0} className="pointer-events-none absolute left-full top-[30%] hidden pl-6 lg:block xl:pl-10">
          <div
            className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#646973]"
            style={{ writingMode: 'vertical-rl' }}
          >
            reconstructed from point cloud
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
