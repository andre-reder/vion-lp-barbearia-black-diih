import { motion } from 'framer-motion'
import { MessageCircle, Phone, MapPin, ArrowRight, Clock, Camera } from 'lucide-react'

const WHATSAPP = 'https://wa.me/5512991457773'
const FACEBOOK = 'https://www.facebook.com/112536690455149'

export default function Contact() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] py-24 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[40vh] w-[60vh] -translate-x-1/2 rounded-full bg-[var(--color-accent)]/8 blur-[130px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* CTA principal */}
        <div className="mx-auto mb-20 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex items-center justify-center gap-3"
          >
            <span className="h-px w-10 bg-[var(--color-accent)]" />
            <span className="eyebrow">Sua vez · Agende</span>
            <span className="h-px w-10 bg-[var(--color-accent)]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-light leading-[1.02] tracking-[-0.02em] text-[var(--color-text)] sm:text-6xl lg:text-6xl"
          >
            Que tal a sua história
            <br />
            ser a <em className="font-medium not-italic text-[var(--color-accent)]">próxima</em>?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mx-auto mt-6 max-w-xl font-body text-base leading-relaxed text-[var(--color-text-muted)]"
          >
            Mande uma mensagem agora e reserve sua cadeira. A gente confirma o horário,
            sugere o serviço certo e te espera na black diih.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-7 py-4 font-body text-base font-medium text-[var(--color-accent-contrast)] transition-all duration-300 hover:bg-[var(--color-accent-soft)] hover:shadow-[0_0_36px_-6px_rgba(200,150,74,0.7)]"
            >
              <MessageCircle className="h-5 w-5" />
              Agendar pelo WhatsApp
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="tel:+5512991457773"
              className="flex items-center gap-2 rounded-full border-2 border-[var(--color-border-strong)] bg-white/5 px-7 py-4 font-body text-base font-medium text-[var(--color-text)] backdrop-blur-sm transition-all duration-300 hover:border-[var(--color-accent)]/60 hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              (12) 99145-7773
            </a>
          </motion.div>
        </div>

        {/* Cards de contato */}
        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-10% 0px' }}
          className="grid grid-cols-1 gap-2 overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-border)] md:grid-cols-3"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
            className="bg-[var(--color-canvas)] p-7 sm:p-9"
          >
            <MapPin className="mb-5 h-5 w-5 text-[var(--color-accent)]" />
            <p className="font-detail text-[0.6rem] uppercase tracking-[0.25em] text-[var(--color-text-faint)]">
              Endereço
            </p>
            <p className="mt-2 font-display text-lg text-[var(--color-text)]">
              Av. Antônio Joaquim
              <br />
              Alvarenga Filho
            </p>
            <p className="mt-2 font-body text-sm text-[var(--color-text-muted)]">
              São José dos Campos — São Paulo
            </p>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
            className="bg-[var(--color-canvas)] p-7 sm:p-9"
          >
            <Phone className="mb-5 h-5 w-5 text-[var(--color-accent)]" />
            <p className="font-detail text-[0.6rem] uppercase tracking-[0.25em] text-[var(--color-text-faint)]">
              Telefone & WhatsApp
            </p>
            <a
              href="tel:+5512991457773"
              className="mt-2 block font-display text-lg text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
            >
              (12) 99145-7773
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center gap-1.5 font-body text-sm text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Chamar no WhatsApp
            </a>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
            className="bg-[var(--color-canvas)] p-7 sm:p-9"
          >
            <Clock className="mb-5 h-5 w-5 text-[var(--color-accent)]" />
            <p className="font-detail text-[0.6rem] uppercase tracking-[0.25em] text-[var(--color-text-faint)]">
              Horário
            </p>
            <p className="mt-2 font-display text-lg text-[var(--color-text)]">
              Atendimento com
              <br />
              hora marcada
            </p>
            <p className="mt-2 font-body text-sm text-[var(--color-text-muted)]">
              Confirme o melhor horário ao agendar.
            </p>
          </motion.div>
        </motion.div>

        {/* Redes */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <span className="font-detail text-xs uppercase tracking-[0.25em] text-[var(--color-text-faint)]">
            Siga a black diih
          </span>
          <a
            href={FACEBOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-[var(--color-border-strong)] px-5 py-2.5 font-body text-sm text-[var(--color-text)] transition-all duration-300 hover:border-[var(--color-accent)]/60 hover:bg-white/5"
          >
            <Camera className="h-4 w-4 text-[var(--color-accent)]" />
            Facebook
          </a>
        </motion.div>
      </div>
    </section>
  )
}
