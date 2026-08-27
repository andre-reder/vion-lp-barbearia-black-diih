import { motion } from 'framer-motion'
import { Clock, Headphones, Sparkle, ShieldCheck, MapPin, Coffee } from 'lucide-react'

const ITEMS = [
  {
    icon: Sparkle,
    title: 'Corte pensado, não repetido',
    desc: 'Nada de molde. O corte nasce de uma conversa sobre o seu rosto, seu cabelo e o que você quer comunicar. A repetição é o inimigo.',
  },
  {
    icon: Clock,
    title: 'Horário marcado, sem fila',
    desc: 'Você escolhe a hora e a cadeira é sua. Respeito ao seu tempo significa não deixar você esperando na porta por um lugar.',
  },
  {
    icon: Headphones,
    title: 'Escuta antes da máquina',
    desc: 'Antes de qualquer navalha, a gente entende o que você quer. Referência, estilo, o que funcionou e o que não funcionou antes.',
  },
  {
    icon: ShieldCheck,
    title: 'Higiene de padrão alto',
    desc: 'Materiais higienizados entre cada cliente, toalhas limpas e ambiente cuidado. O conforto começa onde ninguém vê.',
  },
  {
    icon: MapPin,
    title: 'Bem localizado em São José',
    desc: 'Na Av. Antônio Joaquim Alvarenga Filho, fácil de chegar e de continuar o seu dia depois do corte.',
  },
  {
    icon: Coffee,
    title: 'Ambiente que respira',
    desc: 'Uma cadeira onde dá para desligar um pouco. Som ambiente, café e uma conversa que flui — ou silêncio, se for o que você prefere.',
  },
]

const v = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
}

export default function Differentials() {
  return (
    <section
      id="diferenciais"
      className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-canvas)] py-24 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-[40vh] w-[40vh] rounded-full bg-[var(--color-accent)]/6 blur-[120px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-16 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6 }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-[var(--color-accent)]" />
            <span className="eyebrow">Por que a black diih</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[var(--color-text)] sm:text-5xl lg:text-6xl"
          >
            O que nos torna <em className="font-medium not-italic text-[var(--color-accent)]">diferente</em>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 max-w-xl font-body text-base leading-relaxed text-[var(--color-text-muted)]"
          >
            Barbearia boa não é só navalha afiada. É o conjunto: escuta, ambiente,
            tempo e cuidado. Aqui estão as coisas que fazem a black diih ser a black diih.
          </motion.p>
        </div>

        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-10% 0px' }}
          className="grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ITEMS.map((it, i) => {
            const Icon = it.icon
            return (
              <motion.div key={it.title} variants={v} className="flex flex-col">
                <div className="mb-5 flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-accent)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-detail text-xs tracking-[0.2em] text-[var(--color-text-faint)]">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mb-3 font-display text-xl font-medium text-[var(--color-text)]">
                  {it.title}
                </h3>
                <p className="font-body text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {it.desc}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
