import { profile } from '../data/content'
import { Reveal } from '../hooks/useReveal'

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(145deg, #07111f 0%, #123044 48%, #0a524e 100%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 20%, #12b5a2 0%, transparent 42%), radial-gradient(circle at 90% 80%, #c2410c 0%, transparent 38%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 py-20 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:px-8 md:py-32 md:pb-32">
        <Reveal>
          <p className="mb-3 font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#12b5a2]">
            Contact
          </p>
          <h2 className="max-w-2xl font-display text-[clamp(1.85rem,6.5vw,3.25rem)] font-bold tracking-tight leading-[1.1] text-[#f3f6fa]">
            Building something that needs a calm engineer in Istanbul?
          </h2>
          <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-[#b7c9dc] md:text-base">
            Open to freelance, product partnerships, and automation audits.
            Tell me what you’re shipping — I’ll tell you how I’d approach it.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[3px] bg-[#f3f6fa] px-5 py-3.5 text-sm font-medium text-[#07111f] transition hover:-translate-y-0.5"
            >
              {profile.email}
              <span aria-hidden="true">→</span>
            </a>
            {profile.socials
              .filter((s) => s.label !== 'Email')
              .map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="inline-flex min-h-12 items-center justify-center rounded-[3px] border border-[#b7c9dc]/35 px-5 py-3.5 text-sm font-medium text-[#f3f6fa] transition hover:-translate-y-0.5 hover:border-[#f3f6fa]"
                >
                  {s.label}
                </a>
              ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
