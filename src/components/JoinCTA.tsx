import {
  forwardRef,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  AlertCircle,
  ArrowRight,
  ArrowUpDown,
  CheckCircle2,
  Send,
  Sparkles,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuth } from '../context/useAuth'
import { SKILLS } from '../data/skills'
import {
  EXCHANGE_STORAGE_KEY,
  type ExchangeFieldTarget,
  type ExchangeFormErrors,
  type ExchangeFormValues,
  type SkillExchange,
} from '../types/exchange'
import { useLocalStorage } from '../hooks/useLocalStorage'
import {
  createExchangeId,
  isCatalogComplementaryMatch,
  isSkillExchangeList,
  validateExchangeForm,
} from '../utils/exchangeValidation'
import { ExchangePreviewCard } from './ExchangePreviewCard'
import { SubmittedExchanges } from './SubmittedExchanges'

export interface JoinCTAHandle {
  prefillSkill: (skillName: string, target: ExchangeFieldTarget) => void
}

interface JoinCTAProps {
  onOpenExchanges: () => void
}

const EMPTY_VALUES: ExchangeFormValues = {
  fullName: '',
  teachSkill: '',
  learnSkill: '',
}

export const JoinCTA = forwardRef<JoinCTAHandle, JoinCTAProps>(function JoinCTA(
  { onOpenExchanges },
  ref,
) {
  const { isConfigured } = useAuth()
  const nameInputRef = useRef<HTMLInputElement>(null)
  const teachInputRef = useRef<HTMLInputElement>(null)
  const learnInputRef = useRef<HTMLInputElement>(null)

  const datalistId = useId()
  const nameErrorId = useId()
  const teachErrorId = useId()
  const learnErrorId = useId()

  const [values, setValues] = useState<ExchangeFormValues>(EMPTY_VALUES)
  const [errors, setErrors] = useState<ExchangeFormErrors>({})
  const [lastSubmitted, setLastSubmitted] = useState<SkillExchange | null>(null)
  const [wasPersisted, setWasPersisted] = useState(true)

  const {
    value: exchanges,
    setValue: setExchanges,
    storageError,
  } = useLocalStorage<SkillExchange[]>(EXCHANGE_STORAGE_KEY, [], {
    validate: isSkillExchangeList,
  })

  const isComplementaryMatch = useMemo(
    () => isCatalogComplementaryMatch(values.teachSkill, values.learnSkill, SKILLS),
    [values.teachSkill, values.learnSkill],
  )

  useImperativeHandle(
    ref,
    () => ({
      prefillSkill(skillName: string, target: ExchangeFieldTarget) {
        const nextValues: ExchangeFormValues = {
          ...values,
          teachSkill: target === 'teach' ? skillName : values.teachSkill,
          learnSkill: target === 'learn' ? skillName : values.learnSkill,
        }

        setValues(nextValues)
        setLastSubmitted(null)
        setErrors((prev) => {
          const updated = { ...prev }
          delete updated[target === 'teach' ? 'teachSkill' : 'learnSkill']
          if (
            nextValues.teachSkill.trim().toLowerCase() !==
            nextValues.learnSkill.trim().toLowerCase()
          ) {
            delete updated.learnSkill
          }
          return updated
        })

        // Focus the next logical empty input after scrolling settles
        window.setTimeout(() => {
          if (!nextValues.fullName.trim()) {
            nameInputRef.current?.focus({ preventScroll: true })
          } else if (target === 'learn' && !nextValues.teachSkill.trim()) {
            teachInputRef.current?.focus({ preventScroll: true })
          } else if (target === 'teach' && !nextValues.learnSkill.trim()) {
            learnInputRef.current?.focus({ preventScroll: true })
          } else if (target === 'teach') {
            teachInputRef.current?.focus({ preventScroll: true })
          } else {
            learnInputRef.current?.focus({ preventScroll: true })
          }
        }, 280)
      },
    }),
    [values],
  )

  const handleFieldChange = (field: keyof ExchangeFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }))
    setLastSubmitted(null)

    setErrors((prev) => {
      if (!prev[field] && !(field === 'teachSkill' && prev.learnSkill)) return prev
      const next = { ...prev }
      delete next[field]
      if (field === 'teachSkill' && prev.learnSkill === 'Pick two different skills to make an exchange!') {
        delete next.learnSkill
      }
      return next
    })
  }

  const handleSwap = () => {
    const swapped: ExchangeFormValues = {
      ...values,
      teachSkill: values.learnSkill,
      learnSkill: values.teachSkill,
    }
    setValues(swapped)
    setLastSubmitted(null)

    if (errors.teachSkill || errors.learnSkill) {
      setErrors(validateExchangeForm(swapped))
    }
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validateExchangeForm(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setLastSubmitted(null)

      if (validationErrors.fullName) {
        nameInputRef.current?.focus()
      } else if (validationErrors.teachSkill) {
        teachInputRef.current?.focus()
      } else if (validationErrors.learnSkill) {
        learnInputRef.current?.focus()
      }
      return
    }

    const newExchange: SkillExchange = {
      id: createExchangeId(),
      fullName: values.fullName.trim(),
      teachSkill: values.teachSkill.trim(),
      learnSkill: values.learnSkill.trim(),
      createdAt: new Date().toISOString(),
    }

    const saved = setExchanges((prev) => [newExchange, ...prev])
    setWasPersisted(saved)
    setLastSubmitted(newExchange)
    setErrors({})
    setValues(EMPTY_VALUES)
  }

  const handleRemoveExchange = (id: string) => {
    setExchanges((prev) => prev.filter((item) => item.id !== id))
  }

  const handleClearAll = () => {
    setExchanges([])
    setLastSubmitted(null)
  }

  const inputBaseClass =
    'w-full rounded-2xl border bg-[#07090f]/85 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2'

  const getInputClasses = (hasError: boolean) =>
    `${inputBaseClass} ${
      hasError
        ? 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-500/30'
        : 'border-white/[0.1] focus:border-violet-400/70 focus:ring-violet-500/30'
    }`

  return (
    <section
      id="join-skillswap"
      tabIndex={-1}
      aria-labelledby="join-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-violet-200">
            <Sparkles className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
            Join SkillSwap
          </span>

          <h2
            id="join-heading"
            className="font-display mt-5 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Share what you know.{' '}
            <span className="text-gradient">Start an exchange.</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Add your name, a skill you can teach, and a skill you want to learn. Pick from the
            catalog suggestions or type any custom skill.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {!isConfigured ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-200">
                Local draft mode · Saved only in this browser
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-200">
                Quick draft saved locally · Publish publicly in Exchanges
              </span>
            )}
            <button
              type="button"
              onClick={onOpenExchanges}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 transition-colors hover:text-white"
            >
              <span>Open Explore Exchanges Hub</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Storage warning if localStorage is unavailable */}
        {storageError ? (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            <span>{storageError}</span>
          </div>
        ) : null}

        {/* Form + Live Preview split */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="glass-panel-strong relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:col-span-7">
            <div
              className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/55 to-transparent"
              aria-hidden="true"
            />

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Shared datalist suggestions for both skill fields */}
              <datalist id={datalistId}>
                {SKILLS.map((skill) => (
                  <option key={skill.id} value={skill.name} />
                ))}
              </datalist>

              {/* Full Name */}
              <div>
                <label
                  htmlFor="exchange-full-name"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Full name <span className="text-violet-300" aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="exchange-full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={values.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  placeholder="e.g., Aarav Sharma"
                  aria-required="true"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? nameErrorId : undefined}
                  className={getInputClasses(Boolean(errors.fullName))}
                />
                {errors.fullName ? (
                  <p
                    id={nameErrorId}
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.fullName}</span>
                  </p>
                ) : null}
              </div>

              {/* Skill I can teach */}
              <div>
                <label
                  htmlFor="exchange-teach-skill"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Skill I can teach <span className="text-violet-300" aria-hidden="true">*</span>
                </label>
                <input
                  ref={teachInputRef}
                  id="exchange-teach-skill"
                  name="teachSkill"
                  type="text"
                  list={datalistId}
                  autoComplete="off"
                  value={values.teachSkill}
                  onChange={(e) => handleFieldChange('teachSkill', e.target.value)}
                  placeholder="Choose a suggestion or type any skill..."
                  aria-required="true"
                  aria-invalid={Boolean(errors.teachSkill)}
                  aria-describedby={errors.teachSkill ? teachErrorId : undefined}
                  className={getInputClasses(Boolean(errors.teachSkill))}
                />
                {errors.teachSkill ? (
                  <p
                    id={teachErrorId}
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.teachSkill}</span>
                  </p>
                ) : null}
              </div>

              {/* Swap control between Teach and Learn fields */}
              <div className="flex items-center justify-center">
                <button
                  type="button"
                  onClick={handleSwap}
                  aria-label="Swap teaching and learning skills"
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-violet-400/45 hover:bg-violet-500/15 hover:text-white"
                >
                  <ArrowUpDown className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                  <span>Swap</span>
                </button>
              </div>

              {/* Skill I want to learn */}
              <div>
                <label
                  htmlFor="exchange-learn-skill"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Skill I want to learn <span className="text-violet-300" aria-hidden="true">*</span>
                </label>
                <input
                  ref={learnInputRef}
                  id="exchange-learn-skill"
                  name="learnSkill"
                  type="text"
                  list={datalistId}
                  autoComplete="off"
                  value={values.learnSkill}
                  onChange={(e) => handleFieldChange('learnSkill', e.target.value)}
                  placeholder="Choose a suggestion or type any skill..."
                  aria-required="true"
                  aria-invalid={Boolean(errors.learnSkill)}
                  aria-describedby={errors.learnSkill ? learnErrorId : undefined}
                  className={getInputClasses(Boolean(errors.learnSkill))}
                />
                {errors.learnSkill ? (
                  <p
                    id={learnErrorId}
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.learnSkill}</span>
                  </p>
                ) : null}
              </div>

              {/* Subtle complementary pairing hint inside form */}
              {isComplementaryMatch ? (
                <div className="flex items-center gap-2 rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.08] px-3.5 py-2.5 text-xs font-medium text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  <span>Strong complementary match from the SkillSwap catalog.</span>
                </div>
              ) : null}

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn-primary w-full px-7 py-3.5 text-sm sm:w-auto sm:text-base"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Submit Exchange
                </button>
              </div>
            </form>

            {/* Success Confirmation Banner */}
            <AnimatePresence>
              {lastSubmitted ? (
                <motion.div
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.09] p-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-white">
                        Exchange added for {lastSubmitted.fullName}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-emerald-100/90">
                        Offering <span className="font-semibold text-white">{lastSubmitted.teachSkill}</span>{' '}
                        to learn <span className="font-semibold text-white">{lastSubmitted.learnSkill}</span>.{' '}
                        {wasPersisted
                          ? 'Saved locally in your browser under Your Submitted Exchanges below.'
                          : 'Added for this session only because browser storage is unavailable.'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5">
            <ExchangePreviewCard
              values={values}
              isComplementaryMatch={isComplementaryMatch}
            />
          </div>
        </div>

        {/* LocalStorage submission history */}
        <SubmittedExchanges
          exchanges={exchanges}
          onRemove={handleRemoveExchange}
          onClearAll={handleClearAll}
        />
      </div>
    </section>
  )
})
