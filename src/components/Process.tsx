import { motion } from 'framer-motion'
import { CalendarClock, MessageSquare, Scissors, Sparkles, Smile } from 'lucide-react'

const STEPS = [
  {
    icon: CalendarClock,
    title: 'Agende sua hora',
    desc: 'Mande uma mensagem no WhatsApp escolhendo o melhor horário. A gente confirma na hora e você já fica com a cadeira reservada — sem fila, sem espera.',
  },
  {
    icon: MessageSquare,
    title: 'Conversa na cadeira',
    desc: 'Antes da máquina, a gente entende o que você quer. Referências, estilo, o que funcionou antes. O corte começa com escuta, não com navalha.',
  },
  {
    icon: Scissors,
    title: 'O corte acontece',
    desc: 'Com o plano definido, o trabalho de navalha e máquina segue com precisão. Cada transição e cada linha têm motivo. Você acompanha pelo espelho.',
  },
  {
    icon: Sparkles,
    title: 'Acabamento & detalhes',
    desc: 'Barba, sobrancelha e os pequenos detalhes que diferenciam um corte pronto de um corte terminado. A navalha finaliza o contorno.',
  },
  {
    icon: Smile,
    title: 'Você sai renovado',
    desc: 'Uma checada no espelho, dica de como manter em casa e pronto. Você sai com o corte que combina com você — e sabe quando voltar.',
  },
]

export default function Process() {
  return (
    <section
      id="processo"
      className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-16 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6 }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-[var(--color-accent)]" />
            <span className="eyebrow">O Processo · Como funciona</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[var(--color-text)] sm:text-5xl lg:text-6xl"
          >
            Da mensagem ao espelho, em cinco passos.
          </motion.h2>
        </div>

        <div className="relative">
          {/* linha vertical no mobile / horizontal no desktop */}
          <div className="pointer-events-none absolute left-[1.65rem] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--color-accent)]/40 via-[var(--color-border-strong)] to-transparent lg:left-0 lg:right-0 lg:top-[2.65rem] lg:bottom-auto lg:h-px lg:w-full lg:bg-gradient-to-r" />

          <motion.ol
            variants={{ show: { transition: { staggerChildren: 0.1 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-10% 0px' }}
            className="grid grid-cols-1 gap-y-12 lg:grid-cols-5 lg:gap-x-6"
          >
            {STEPS.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.li
                  key={s.title}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
                  }}
                  className="relative flex gap-5 lg:block lg:pt-16"
                >
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[var(--color-accent)]/40 bg-[var(--color-surface)] text-[var(--color-accent)] lg:absolute lg:top-0 lg:left-1/2 lg:-translate-x-1/2">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="lg:text-center">
                    <span className="font-detail text-xs tracking-[0.2em] text-[var(--color-text-faint)]">
                      Passo 0{i + 1}
                    </span>
                    <h3 className="mb-2 mt-1 font-display text-xl font-medium text-[var(--color-text)]">
                      {s.title}
                    </h3>
                    <p className="font-body text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {s.desc}
                    </p>
                  </div>
                </motion.li>
              )
            })}
          </motion.ol>
        </div>
      </div>
    </section>
  )
}
