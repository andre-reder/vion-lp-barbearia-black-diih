import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'

const FAQS = [
  {
    q: 'Como faço para agendar um horário?',
    a: 'O jeito mais direto é pelo WhatsApp. Você manda uma mensagem com o serviço que quer e o melhor dia/horário, e a gente confirma a reserva. Também atendemos pelo telefone se preferir falar.',
  },
  {
    q: 'Atende com hora marcada ou por ordem de chegada?',
    a: 'Trabalhamos com hora marcada para respeitar o seu tempo e o de cada cliente. Assim você não fica esperando na porta. Eventualmente há vagas para ordem de chegada, mas o recomendado é agendar.',
  },
  {
    q: 'Quais formas de pagamento são aceitas?',
    a: 'Aceitamos as principais formas de pagamento do segmento: dinheiro, cartão de débito e crédito, e geralmente Pix. Confirme no momento do agendamento qual a melhor opção para você.',
  },
  {
    q: 'Faz atendimento a domicílio?',
    a: 'O atendimento é realizado na barbearia, na Av. Antônio Joaquim Alvarenga Filho. Assim garantimos o ambiente, os materiais e a higiene que o corte merece. Casos especiais podem ser conversados.',
  },
  {
    q: 'Tem estacionamento no local?',
    a: 'A região da avenida costuma ter vagas na rua e opções de estacionamento próximo. Vale chegar uns minutos antes para se acomodar com calma antes do horário marcado.',
  },
  {
    q: 'Posso levar referência de corte?',
    a: 'Pode e deve. Fotos ajudam muito a alinhar a expectativa. Na conversa antes do corte a gente ajusta a referência ao seu formato facial e ao seu tipo de cabelo — o que fica bem na foto nem sempre fica bem em todo rosto.',
  },
  {
    q: 'Quanto tempo dura um atendimento?',
    a: 'Depende do serviço: um corte costuma levar entre 40 minutos e uma hora, e o combo completo (corte + barba + detalhes) pode chegar a uma hora e meia. A gente avisa no agendamento.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section
      id="duvidas"
      className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-canvas)] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 grid grid-cols-1 gap-8 md:grid-cols-[1fr_1.4fr] md:gap-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.6 }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[var(--color-accent)]" />
              <span className="eyebrow">Dúvidas frequentes</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.7 }}
              className="font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[var(--color-text)] sm:text-5xl"
            >
              Antes de vir, perguntas que todo mundo faz.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="self-end font-body text-base leading-relaxed text-[var(--color-text-muted)]"
          >
            Reunimos as perguntas mais comuns para você chegar já sabendo o que esperar.
            Ficou alguma fora da lista? Chama a gente no WhatsApp.
          </motion.p>
        </div>

        <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-detail text-xs text-[var(--color-text-faint)]">
                      0{i + 1}
                    </span>
                    <span className="font-display text-lg font-medium text-[var(--color-text)] sm:text-xl">
                      {f.q}
                    </span>
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-accent)]"
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pl-10 font-body text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
