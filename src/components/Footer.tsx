import { Scissors, MessageCircle, Phone, Camera, MapPin } from 'lucide-react'

const WHATSAPP = 'https://wa.me/5512991457773'
const FACEBOOK = 'https://www.facebook.com/112536690455149'

const NAV = [
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Cortes', href: '#cortes' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Processo', href: '#processo' },
  { label: 'Ambiente', href: '#ambiente' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-border)] bg-[var(--color-canvas)] py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10">
                <Scissors className="h-4 w-4 text-[var(--color-accent)]" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold text-[var(--color-text)]">
                  black diih
                </span>
                <span className="font-detail text-[0.55rem] uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                  Barbearia
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-xs font-body text-sm leading-relaxed text-[var(--color-text-muted)]">
              Cortes autorais, barba desenhada e atendimento de precisão em São José
              dos Campos. O corte é a sua assinatura.
            </p>
          </div>

          {/* Navegação */}
          <div>
            <p className="font-detail text-[0.6rem] uppercase tracking-[0.25em] text-[var(--color-text-faint)]">
              Navegação
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-body text-sm text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <p className="font-detail text-[0.6rem] uppercase tracking-[0.25em] text-[var(--color-text-faint)]">
              Contato
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 font-body text-sm text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
                >
                  <MessageCircle className="h-4 w-4 text-[var(--color-accent)]" />
                  WhatsApp · (12) 99145-7773
                </a>
              </li>
              <li>
                <a
                  href="tel:+5512991457773"
                  className="flex items-center gap-2.5 font-body text-sm text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
                >
                  <Phone className="h-4 w-4 text-[var(--color-accent)]" />
                  Telefone · (12) 99145-7773
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 font-body text-sm text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
                >
                  <Camera className="h-4 w-4 text-[var(--color-accent)]" />
                  Facebook
                </a>
              </li>
              <li className="flex items-start gap-2.5 font-body text-sm text-[var(--color-text-muted)]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                Av. Antônio Joaquim Alvarenga Filho,
                <br />
                São José dos Campos — SP
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--color-border)] pt-8 sm:flex-row">
          <p className="font-detail text-[0.6rem] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
            © {new Date().getFullYear()} Barbearia black diih · São José dos Campos
          </p>
          <p className="font-detail text-[0.6rem] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
            Proposta conceitual · conteúdo ilustrativo
          </p>
        </div>
      </div>
    </footer>
  )
}
