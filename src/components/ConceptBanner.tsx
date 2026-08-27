import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Info } from "lucide-react"

export default function ConceptBanner() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      if (!sessionStorage.getItem('diih-concept-dismissed')) setOpen(true)
    } catch {
      setOpen(true)
    }
  }, [])

  const close = () => {
    setOpen(false)
    try { sessionStorage.setItem('diih-concept-dismissed', '1') } catch {}
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto my-6 max-w-[320px] rounded-lg border border-[var(--color-border-strong)] bg-[#0B0B0D]/95 p-4 shadow-2xl backdrop-blur-sm sm:my-8"
        >
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
            <p className="text-[0.72rem] leading-relaxed text-[var(--color-text)]/85">
              Proposta conceitual não oficial. Conteúdo e dados podem ser fictícios e devem ser confirmados antes da publicação.
            </p>
            <button
              onClick={close}
              aria-label="Fechar aviso"
              className="-mr-1 -mt-1 shrink-0 rounded p-0.5 text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
