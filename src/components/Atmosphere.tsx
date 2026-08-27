import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

const IMG = 'https://images.pexels.com/photos/27165065/pexels-photo-27165065.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'

export default function Atmosphere() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  const overlayY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section
      id="ambiente"
      ref={ref}
      className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-canvas)] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Texto */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.6 }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[var(--color-accent)]" />
              <span className="eyebrow">O Ambiente · A experiência</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.7 }}
              className="font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[var(--color-text)] sm:text-5xl lg:text-6xl"
            >
              Um lugar para desligar e sair outro.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 max-w-xl font-body text-base leading-relaxed text-[var(--color-text-muted)]"
            >
              A black diih foi pensada para ser uma pausa no meio do dia. Luz quente,
              som ambiente, materiais cuidadosos e uma cadeira que convida a ficar
              mais um minuto depois do corte. Não é só o visual que muda — é o jeito
              que você sai daqui.
            </motion.p>

            <motion.ul
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-10% 0px' }}
              variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
              className="mt-10 grid grid-cols-1 gap-2 overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-2"
            >
              {[
                ['Som ambiente', 'Playlist que acompanha o corte'],
                ['Café & água', 'Para a espera ser parte do descanso'],
                ['Luz quente', 'Iluminação que valoriza o resultado'],
                ['Materiais limpos', 'Higienizados entre cada cliente'],
              ].map(([t, d]) => (
                <motion.li
                  key={t}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                  }}
                  className="bg-[var(--color-surface)] p-5"
                >
                  <p className="font-display text-base font-medium text-[var(--color-text)]">{t}</p>
                  <p className="mt-1 font-body text-sm text-[var(--color-text-muted)]">{d}</p>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Imagem com parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[60vh] overflow-hidden rounded-sm lg:h-[80vh]"
          >
            <motion.img
              src={IMG}
              alt="Interior sofisticado com móveis modernos e plantas verdes"
              loading="lazy"
              style={{ y: reduced ? 0 : imgY, scale: reduced ? 1 : 1.18 }}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <motion.div
              style={{ y: reduced ? 0 : overlayY }}
              className="absolute inset-0 bg-gradient-to-t from-[var(--color-canvas)] via-transparent to-[var(--color-canvas)]/30"
            />
            <div className="absolute inset-4 border border-[var(--color-accent)]/25" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
              <p className="font-display text-lg font-light leading-snug text-[var(--color-text)] sm:max-w-[60%]">
                O espaço é parte do corte.
              </p>
              <span className="shrink-0 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-canvas)]/60 px-3 py-1 font-detail text-[0.55rem] uppercase tracking-[0.2em] text-[var(--color-text-muted)] backdrop-blur-sm">
                Ambiente black diih
              </span>
            </div>
          </motion.div>
        </div>

        <p className="relative z-10 mx-auto mt-16 max-w-2xl w-full px-4 text-center font-body text-xs text-[var(--color-text-faint)]">
          Fotografia de Wilcle Nunes · Pexels — imagem ilustrativa do ambiente.
        </p>
      </div>
    </section>
  )
}
