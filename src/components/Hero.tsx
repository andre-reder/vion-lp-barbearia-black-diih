import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight, MessageCircle, Star } from 'lucide-react'

const WHATSAPP = 'https://wa.me/5512991457773'
const IMG = 'https://images.pexels.com/photos/27165065/pexels-photo-27165065.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
  }

  return (
    <section
      ref={ref}
      className="relative grain min-h-[calc(100svh-5.25rem)] overflow-hidden bg-[var(--color-canvas)]"
    >
      {/* Glow ambiente */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-[60vh] w-[60vh] rounded-full bg-[var(--color-accent)]/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[40vh] w-[40vh] rounded-full bg-[var(--color-deep)]/40 blur-[100px]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-10 pt-6 sm:px-8 sm:pt-10 md:grid-cols-12 md:gap-8 lg:px-12 lg:pt-16">
        {/* Texto */}
        <motion.div
          style={{ y: reduced ? 0 : textY }}
          variants={container}
          initial="hidden"
          animate="show"
          className="md:col-span-7"
        >
          <motion.div variants={item} className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--color-accent)]" />
            <span className="eyebrow">Barbearia · São José dos Campos</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-[2.5rem] font-light leading-[0.98] tracking-[-0.02em] text-[var(--color-text)] sm:text-6xl lg:text-6xl"
          >
            O corte é a
            <br />
            sua <em className="font-medium not-italic text-[var(--color-accent)]">assinatura</em>.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl font-body text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg"
          >
            Na black diih, cada corte é tratado como uma peça única — pensado para o seu formato,
            o seu estilo e o seu ritmo. Precisão de navalha, atenção de barbearia antiga,
            linguagem de agora.
          </motion.p>

          <motion.div variants={item} className="mt-7 flex flex-row flex-wrap items-center gap-3">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3.5 font-body text-sm font-medium text-[var(--color-accent-contrast)] transition-all duration-300 hover:bg-[var(--color-accent-soft)] hover:shadow-[0_0_30px_-6px_rgba(200,150,74,0.7)]"
            >
              <MessageCircle className="h-4 w-4" />
              Agendar pelo WhatsApp
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#cortes"
              className="flex items-center gap-2 rounded-full border-2 border-[var(--color-border-strong)] bg-white/5 px-6 py-3.5 font-body text-sm font-medium text-[var(--color-text)] backdrop-blur-sm transition-all duration-300 hover:border-[var(--color-accent)]/60 hover:bg-white/10"
            >
              Ver os cortes
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-7 hidden items-center gap-3 sm:flex"
          >
            <div className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-[var(--color-accent)] text-[var(--color-accent)]" />
              ))}
            </div>
            <span className="font-detail text-xs text-[var(--color-text-muted)]">
              Avaliações de clientes · exemplos representativos
            </span>
          </motion.div>
        </motion.div>

        {/* Imagem */}
        <motion.div
          style={{ y: reduced ? 0 : imgY }}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative md:col-span-5"
        >
          <div className="relative max-h-[42vh] overflow-hidden rounded-sm md:max-h-[70vh]">
            <img
              src={IMG}
              alt="Interior sofisticado com móveis modernos e plantas verdes"
              loading="eager"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-canvas)] via-[var(--color-canvas)]/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-canvas)]/40 to-transparent" />
            {/* moldura interna */}
            <div className="absolute inset-3 border border-[var(--color-accent)]/30" />
          </div>
          {/* selo flutuante */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="absolute -bottom-4 -left-3 rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface)]/90 px-4 py-3 backdrop-blur-md sm:-left-6"
          >
            <p className="font-detail text-[0.6rem] uppercase tracking-[0.25em] text-[var(--color-text-faint)]">
              Av. Antônio J. A. Filho
            </p>
            <p className="font-display text-sm text-[var(--color-text)]">São José dos Campos</p>
          </motion.div>
        </motion.div>
      </div>

    </section>
  )
}
