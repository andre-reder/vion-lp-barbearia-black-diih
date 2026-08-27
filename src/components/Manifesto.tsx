import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'framer-motion'

const TEXT =
  'Um corte não é pressa. É escuta, é navalha, é a forma do seu rosto virando geometria. Aqui a cadeira é um acordo entre o que você quer dizer e o que a gente sabe fazer.'

function Word({
  word,
  index,
  total,
  progress,
}: {
  word: string
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const start = index / total
  const end = start + 1 / total
  const opacity = useTransform(progress, [start, end], [0.18, 1])
  return (
    <span className="relative">
      {' '}
      <motion.span style={{ opacity }} className="inline-block">
        {word}
      </motion.span>
    </span>
  )
}

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.4'],
  })

  const words = TEXT.split(' ')

  return (
    <section
      id="manifesto"
      ref={ref}
      className="relative overflow-hidden bg-[var(--color-canvas)] py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-[var(--color-accent)]" />
          <span className="eyebrow">Manifesto · Nº 00</span>
        </motion.div>

        <p className="font-display text-2xl font-light leading-[1.35] tracking-[-0.01em] text-[var(--color-text)] sm:text-4xl lg:text-[2.9rem] lg:leading-[1.3]">
          {reduced
            ? words.map((w, i) => (
                <span key={i} className="text-[var(--color-text)]">
                  {w}{' '}
                </span>
              ))
            : words.map((word, i) => (
                <Word
                  key={i}
                  word={word}
                  index={i}
                  total={words.length}
                  progress={scrollYProgress}
                />
              ))}
        </p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-14 flex items-center gap-4"
        >
          <span className="font-detail text-xs uppercase tracking-[0.25em] text-[var(--color-text-faint)]">
            — black diih
          </span>
          <span className="h-px flex-1 bg-[var(--color-border)]" />
        </motion.div>
      </div>
    </section>
  )
}
