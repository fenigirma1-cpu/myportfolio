import { ArrowRight, Github, Linkedin, Sparkles } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { ProfileImage } from '@/components/ProfileImage';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      {/* Background glows + grid */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-faint bg-[size:64px_64px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="absolute left-1/2 top-0 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-brand-primary/20 blur-[120px] animate-pulse-glow" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-brand-accent/10 blur-[90px]" />
      </div>

      <div className="container-x grid items-center gap-12 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-28">
        {/* Text column */}
        <div className="animate-fade-up text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-ink-muted">
            <Sparkles size={14} className="text-brand-accent" />
            Available for freelance & full-time opportunities
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-display text-xl font-semibold text-brand-accent sm:text-2xl">
            {profile.title}
          </p>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-muted lg:mx-0 lg:text-lg">
            {profile.intro}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-7 py-3.5 text-base font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-accent hover:shadow-[0_14px_40px_-12px_rgba(37,99,235,0.8)] sm:w-auto"
            >
              View My Projects
              <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-base font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-accent/60 hover:bg-white/10 sm:w-auto"
            >
              Contact Me
            </a>
          </div>

          {/* Social links */}
          <div className="mt-8 flex items-center justify-center gap-4 lg:justify-start">
            <span className="text-sm text-ink-muted">Find me on</span>
            <div className="flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-ink-muted transition-all hover:-translate-y-0.5 hover:border-brand-accent/50 hover:text-white"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-ink-muted transition-all hover:-translate-y-0.5 hover:border-brand-accent/50 hover:text-white"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Image column */}
        <div className="relative mx-auto w-full max-w-sm animate-fade-in lg:max-w-md">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-brand-primary/30 to-brand-accent/10 blur-2xl" />
          <ProfileImage className="relative aspect-[4/5] animate-float" />
        </div>
      </div>
    </section>
  );
}
