import { motion } from 'framer-motion'
import { Scissors, Wind, Sparkles, Droplet, Brush, Crown, ArrowUpRight } from 'lucide-react'

const SERVICES = [
  {
    n: '01',
    icon: Scissors,
    title: 'Corte autoral',
    tag: 'Assinatura',
    desc: 'Corte desenhado a partir do seu formato facial, tipo de cabelo e estilo de vida. Não saímos com a máquina antes de entender o que você quer dizer com o visual. Cada linha tem motivo.',
  },
  {
    n: '02',
    icon: Wind,
    title: 'Degradê & navalhado',
    tag: 'Técnica',
    desc: 'Transições limpas, sem degraus, do comprimento à pele. Navalha e máquina afinadas para um acabamento que mantém a geometria por mais tempo — do topo à nuca.',
  },
  {
    n: '03',
    icon: Brush,
    title: 'Barba desenhada',
    tag: 'Rosto',
    desc: 'Toalha quente, óleo e navalha para desenhar a barba no contorno do seu rosto. Definição que valoriza o maxilar e respeita a densidade natural da sua barba.',
  },
  {
    n: '04',
    icon: Droplet,
    title: 'Hidratação & tratamento',
    tag: 'Cuidado',
    desc: 'Tratamentos para couro cabeludo e fios ressecados. Hidratação, óleo reparador e massagem que devolvem brilho e maciez — o cabelo também descansa.',
  },
  {
    n: '05',
    icon: Sparkles,
    title: 'Sobrancelha & detalhes',
    tag: 'Acabamento',
    desc: 'Aparar, desenhar e limpar a linha das sobrancelhas com navalha. O detalhe que separa um corte pronto de um corte terminado — sem parecer feito.',
  },
  {
    n: '06',
    icon: Crown,
    title: 'Combo completo',
    tag: 'Experiência',
    desc: 'Corte + barba + sobrancelha + hidratação numa sessão só. A experiência inteira da black diih, do começo ao espelho. Para o dia em que você quer sair renovado.',
  },
]

const card = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
}

export default function Services() {
  return (
    <section
      id="cortes"
      className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.6 }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[var(--color-accent)]" />
              <span className="eyebrow">A Coleção · Serviços</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.7 }}
              className="max-w-2xl font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[var(--color-text)] sm:text-5xl lg:text-6xl"
            >
              Cada serviço, uma peça da coleção.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-sm font-body text-sm leading-relaxed text-[var(--color-text-muted)]"
          >
            Do corte autoral ao combo completo — escolha pela necessidade ou combine
            vários na mesma sessão. Tudo começa com uma conversa na cadeira.
          </motion.p>
        </div>

        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-10% 0px' }}
          className="grid grid-cols-1 gap-2 overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((s) => {
            const Icon = s.icon
            return (
              <motion.article
                key={s.n}
                variants={card}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group relative flex h-full flex-col bg-[var(--color-surface)] p-7 transition-colors duration-300 hover:bg-[var(--color-surface-elevated)] sm:p-9"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-detail text-xs tracking-[0.2em] text-[var(--color-text-faint)]">
                    Corte Nº {s.n}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-accent)] transition-colors duration-300 group-hover:border-[var(--color-accent)]/50 group-hover:bg-[var(--color-accent)]/10">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="mb-3 font-display text-2xl font-medium text-[var(--color-text)]">
                  {s.title}
                </h3>

                <p className="flex-1 font-body text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {s.desc}
                </p>

                <div className="mt-7 flex items-center justify-between">
                  <span className="rounded-full border border-[var(--color-border-strong)] px-3 py-1 font-detail text-[0.6rem] uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                    {s.tag}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--color-text-faint)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-accent)]" />
                </div>
              </motion.article>
            )
          })}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative z-10 mx-auto mt-16 max-w-2xl w-full px-4 text-center font-body text-sm text-[var(--color-text-muted)]"
        >
          Não sabe qual escolher? Conte o que você quer no WhatsApp e a gente sugere o
          serviço certo para o seu momento.
        </motion.p>
      </div>
    </section>
  )
}
