import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'

const REVIEWS = [
  {
    name: 'Rafael M.',
    role: 'Cliente desde o começo',
    stars: 5,
    text: 'Já fiz corte em vários lugar, mas aqui é o único onde a gente senta, conversa e o corte sai do jeito que eu tinha na cabeça. Acabamento impecável.',
  },
  {
    name: 'Lucas P.',
    role: 'Combo corte + barba',
    stars: 5,
    text: 'O ambiente é diferente de barbearia comum. Dá pra relaxar, tomar um café e sair renovado. A barba ficou desenhada do jeito que eu gosto.',
  },
  {
    name: 'Diego A.',
    role: 'Corte autoral',
    stars: 5,
    text: 'Pedi algo que valorizasse meu rosto e o profissional entendeu na hora. Saí com um corte que combinou comigo e que durou bem mais que o normal.',
  },
  {
    name: 'Thiago R.',
    role: 'Degradê navalhado',
    stars: 4,
    text: 'Transição limpa, sem degraus. Só marquei 4 porque o horário que eu queria tava cheio, mas o resultado compensou a espera pelo próximo slot.',
  },
  {
    name: 'Bruno C.',
    role: 'Cliente novo',
    stars: 5,
    text: 'Cheguei sem referência e saí com o melhor corte do ano. A escuta antes da máquina faz toda a diferença. Virei cliente.',
  },
]

export default function Testimonials() {
  const [i, setI] = useState(0)
  const n = REVIEWS.length
  const go = (d: number) => setI((p) => (p + d + n) % n)
  const r = REVIEWS[i]

  return (
    <section
      id="avaliacoes"
      className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] py-24 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[50vh] w-[50vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-accent)]/5 blur-[140px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6 }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-[var(--color-accent)]" />
            <span className="eyebrow">Avaliações · Prova social</span>
            <span className="h-px w-10 bg-[var(--color-accent)]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[var(--color-text)] sm:text-5xl lg:text-6xl"
          >
            Quem sentou na cadeira voltou.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 max-w-xl font-body text-sm leading-relaxed text-[var(--color-text-muted)]"
          >
            Avaliações abaixo são exemplos representativos do que clientes do segmento
            costumam dizer — não depoimentos reais.
          </motion.p>
        </div>

        <div className="relative mx-auto max-w-3xl">
          <Quote
            aria-hidden="true"
            className="absolute -top-6 left-1/2 h-12 w-12 -translate-x-1/2 text-[var(--color-accent)]/30"
          />
          <div className="relative min-h-[280px] overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-canvas)] p-8 sm:p-12">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-6 flex gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className={
                        s < r.stars
                          ? 'h-4 w-4 fill-[var(--color-accent)] text-[var(--color-accent)]'
                          : 'h-4 w-4 text-[var(--color-text-faint)]'
                      }
                    />
                  ))}
                </div>
                <p className="font-display text-xl font-light leading-relaxed text-[var(--color-text)] sm:text-2xl">
                  “{r.text}”
                </p>
                <footer className="mt-8">
                  <p className="font-display text-base font-medium text-[var(--color-text)]">{r.name}</p>
                  <p className="mt-1 font-detail text-[0.6rem] uppercase tracking-[0.25em] text-[var(--color-text-faint)]">
                    {r.role}
                  </p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Controles */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              aria-label="Avaliação anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)]/60 hover:text-[var(--color-accent)]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              {REVIEWS.map((_, d) => (
                <button
                  key={d}
                  onClick={() => setI(d)}
                  aria-label={`Ir para avaliação ${d + 1}`}
                  className={
                    d === i
                      ? 'h-2 w-6 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-contrast)] transition-all'
                      : 'h-2 w-2 rounded-full bg-[var(--color-text-muted)] text-[var(--color-canvas)] transition-all hover:bg-[var(--color-text)]'
                  }
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              aria-label="Próxima avaliação"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)]/60 hover:text-[var(--color-accent)]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
