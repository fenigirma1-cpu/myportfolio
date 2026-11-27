export function ProfileImage({ className = '' }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl border border-white/10 ${className}`}>
      <img
        src="/images/feni.jpg"
        alt="Feni Girma, Frontend and Mobile Developer"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/55 via-transparent to-brand-primary/10" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border border-white/20" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full border border-white/20" />
    </div>
  );
}
