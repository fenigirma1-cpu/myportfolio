import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, useReveal } from '@/hooks/useReveal';
import { projects } from '@/data/portfolio';

function ProjectImage({ project }: { project: Project }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-secondary">
      <img
        src={project.image}
        alt={`${project.name} project preview`}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
  );
}

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  const liveUrl = project.liveUrl;
  const githubUrl = project.githubUrl ?? 'https://github.com/fenigirma1-cpu';

  return (
    <Reveal as="article" delay={delay}>
      <div className="card-surface card-hover group flex h-full flex-col overflow-hidden">
        <div className="relative overflow-hidden border-b border-white/5">
          <ProjectImage project={project} />
          <div className="absolute inset-0 bg-bg/0 transition-colors duration-300 group-hover:bg-bg/20" />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-bold text-white">{project.name}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
            {project.description}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-ink-muted"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center gap-3">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-brand-accent/60 hover:bg-white/10"
            >
              <Github size={16} />
              GitHub
            </a>
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-brand-accent"
              >
                Live Demo
                <ArrowUpRight size={16} />
              </a>
            ) : (
              <span
                className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-ink-muted/60"
                title="Live demo link will be added soon"
                aria-disabled="true"
              >
                Live Demo
                <ArrowUpRight size={16} />
              </span>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Projects() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="projects" ref={ref} className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title={
              <>
                Selected <span className="gradient-text">work</span>
              </>
            }
            description="A mix of web and mobile projects — concepts and working apps I've designed and built."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} delay={i * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}
