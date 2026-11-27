import { Rocket, Lightbulb, GraduationCap, Heart } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, useReveal } from '@/hooks/useReveal';

const highlights = [
  {
    icon: Rocket,
    title: 'Build useful products',
    text: 'I focus on shipping software that solves real problems and delivers a smooth, reliable experience.',
  },
  {
    icon: Lightbulb,
    title: 'Solve real problems',
    text: 'I care about the "why" behind every feature and design solutions that fit the people who use them.',
  },
  {
    icon: GraduationCap,
    title: 'Keep learning',
    text: 'Modern tools move fast, and I stay curious — exploring new frameworks, patterns, and best practices.',
  },
  {
    icon: Heart,
    title: 'Care about the craft',
    text: 'Clean code, thoughtful design, and accessibility are part of every project I take on.',
  },
];

export function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title={
              <>
                A developer who turns ideas into <span className="gradient-text">practical digital products</span>
              </>
            }
          />
        </Reveal>

        <div className="mx-auto mt-12 max-w-3xl">
          <Reveal delay={80}>
            <p className="text-center text-lg leading-relaxed text-ink-muted">
              I'm a frontend and mobile developer passionate about building useful digital
              products and solving real-world problems. I enjoy turning ideas into clean,
              responsive, and user-friendly applications — and I'm always learning modern
              technologies to keep improving the way I build. Whether it's a web app or a
              mobile experience, I care about the details that make software feel effortless
              to use.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <Reveal as="article" key={h.title} delay={i * 90}>
              <div className="card-surface card-hover h-full p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/15 text-brand-accent">
                  <h.icon size={20} />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-white">
                  {h.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
