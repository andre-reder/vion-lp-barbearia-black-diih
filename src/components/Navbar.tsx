import { motion, useScroll, useTransform } from 'framer-motion'
import { MessageCircle, Scissors } from "lucide-react"

const LINKS = [
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Cortes', href: '#cortes' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Processo', href: '#processo' },
  { label: 'Ambiente', href: '#ambiente' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
]

const WHATSAPP = 'https://wa.me/5512991457773'

export default function Navbar() {
  const { scrollY } = useScroll()
  const bg = useTransform(scrollY, [0, 120], ['rgba(11,11,13,0.55)', 'rgba(11,11,13,0.92)'])
  const borderOpacity = useTransform(scrollY, [0, 120], [0, 1])
  const logoY = useTransform(scrollY, [0, 120], [0, -1])

  return (
    <motion.header
      style={{ backgroundColor: bg }}
      className="sticky top-0 z-50 w-full backdrop-blur-md"
    >
      <motion.div
        style={{ opacity: borderOpacity }}
        className="absolute inset-x-0 bottom-0 h-px bg-[var(--color-border-strong)]"
      />
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-y-3 px-5 py-4 sm:px-8 lg:flex-nowrap lg:px-12">
        <motion.a
          href="#topo"
          style={{ y: logoY }}
          className="group flex items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10">
            <Scissors className="h-4 w-4 text-[var(--color-accent)]" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-semibold tracking-tight text-[var(--color-text)]">
              black diih
            </span>
            <span className="font-detail text-[0.55rem] uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
              Barbearia
            </span>
          </span>
        </motion.a>

        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="order-2 flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-4 py-2 font-body text-xs font-medium text-[var(--color-accent-contrast)] transition-all duration-300 hover:bg-[var(--color-accent-soft)] hover:shadow-[0_0_24px_-4px_rgba(200,150,74,0.6)] lg:order-3 lg:px-5 lg:py-2.5 lg:text-sm"
        >
          <MessageCircle className="h-4 w-4" />
          Agendar
        </a>

        <ul className="order-3 flex w-full flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:gap-x-5 sm:text-sm lg:order-2 lg:w-auto lg:flex-nowrap lg:gap-7">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative font-body text-[var(--color-text)]/85 transition-colors hover:text-[var(--color-text)]"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[var(--color-accent)] transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  )
}
