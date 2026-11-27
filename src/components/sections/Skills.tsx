import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, useReveal } from '@/hooks/useReveal';
import { skillCategories } from '@/data/portfolio';

export function Skills() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="skills" ref={ref} className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="Technologies I work with"
            description="A focused toolkit covering the full path from interface to backend."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <Reveal as="article" key={cat.title} delay={i * 80}>
              <div className="card-surface card-hover h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/15 text-brand-accent">
                    <cat.icon size={20} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">{cat.title}</h3>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium text-ink-muted transition-colors hover:border-brand-accent/50 hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
