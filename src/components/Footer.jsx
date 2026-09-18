import { profile } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-paper)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-[var(--color-ink-soft)] md:flex-row md:items-center md:justify-between md:px-8">
        <p>
          © {year} {profile.name} · {profile.location}
        </p>
        <p className="font-mono text-xs tracking-wide">
          MERN · React Native · n8n
        </p>
      </div>
    </footer>
  )
}
