import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, useReveal } from '@/hooks/useReveal';
import { services } from '@/data/portfolio';

export function Services() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="services" ref={ref} className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="What I can help you with"
            description="From a single landing page to a full mobile app — here's how I can contribute to your project."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal as="article" key={s.title} delay={i * 80}>
              <div className="card-surface card-hover group h-full p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/15 text-brand-accent transition-transform duration-300 group-hover:scale-110">
                  <s.icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-base font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {s.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
