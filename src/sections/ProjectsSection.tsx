import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';
import { content } from '../data/content';

type Project = (typeof content.projects.items)[number];

const CARD_RADIUS = 'rounded-2xl';
const SHOT_RADIUS = 'rounded-xl';

/** A screenshot, or a styled placeholder until you add one. */
function Shot({ src, alt, hue }: { src?: string; alt: string; hue: number }) {
  if (src) {
    return (
      <div className={`h-full w-full overflow-hidden border border-[#D7E2EA]/10 bg-[#101113] ${SHOT_RADIUS}`}>
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-contain" />
      </div>
    );
  }
  return (
    <div
      className={`relative h-full w-full overflow-hidden border border-[#D7E2EA]/10 ${SHOT_RADIUS}`}
      style={{
        backgroundColor: '#101113',
        backgroundImage: `radial-gradient(120% 90% at 15% 0%, hsl(${hue} 55% 26% / .55), transparent 70%), linear-gradient(rgba(215,226,234,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(215,226,234,.045) 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 32px 32px, 32px 32px',
      }}
      role="img"
      aria-label={`${alt} (placeholder)`}
    >
      <span className="absolute bottom-4 left-5 whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.25em] text-[#646973] sm:bottom-5 sm:left-6 sm:text-xs sm:tracking-[0.3em]">
        add screenshot
      </span>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const hue = (index * 70 + 210) % 360;
  const img = project.images[0];

  return (
    <FadeIn
      className={`flex flex-col gap-4 border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:gap-6 sm:p-6 md:flex-row md:gap-8 md:p-8 ${CARD_RADIUS}`}
    >
      <div className="h-[260px] sm:h-[340px] md:h-[420px] md:w-1/2">
        <Shot src={img} alt={`${project.name} screenshot`} hue={hue} />
      </div>

      <div className="flex flex-1 flex-col gap-5 sm:gap-6">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(2.5rem, 8vw, 110px)' }}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#646973] sm:text-xs">{project.category}</span>
              <h3 className="font-medium uppercase text-[#D7E2EA]" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                {project.name}
              </h3>
            </div>
          </div>
          <LiveProjectButton
            href={project.href || undefined}
            label={project.href?.includes('github.com') ? 'View Code' : 'Live Project'}
          />
        </div>

        <p
          className="max-w-xl font-light leading-relaxed text-[#D7E2EA]/70"
          style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.15rem)' }}
        >
          {project.description}
        </p>
      </div>
    </FadeIn>
  );
}

export function ProjectsSection() {
  const { heading, items } = content.projects;

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-6 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <FadeIn>
        <h2
          className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          {heading}
        </h2>
      </FadeIn>
      <div className="mx-auto flex max-w-[1500px] flex-col gap-10 sm:gap-14 md:gap-16">
        {items.map((p, i) => (
          <ProjectCard key={p.name} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
