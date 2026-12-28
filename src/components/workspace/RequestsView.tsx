import { useState } from 'react'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Circle,
  Plus,
  Target,
  Trash2,
  X,
} from 'lucide-react'
import type {
  ExchangeRequest,
  GoalMilestone,
  LearningGoal,
  RequestStatus,
} from '../../types/platform'

interface RequestsViewProps {
  currentUid: string
  sentRequests: readonly ExchangeRequest[]
  receivedRequests: readonly ExchangeRequest[]
  goals: readonly LearningGoal[]
  onUpdateStatus: (
    request: ExchangeRequest,
    nextStatus: Exclude<RequestStatus, 'pending'>,
  ) => Promise<void>
  onCreateGoal: (
    request: ExchangeRequest,
    title: string,
    description: string,
    milestoneTitles: string[],
  ) => Promise<void>
  onUpdateGoal: (
    goalId: string,
    title: string,
    description: string,
    milestones: GoalMilestone[],
  ) => Promise<void>
  onDeleteGoal: (goalId: string) => Promise<void>
}

const STATUS_STYLE: Record<RequestStatus, string> = {
  pending: 'border-amber-400/30 bg-amber-500/12 text-amber-200',
  accepted: 'border-emerald-400/30 bg-emerald-500/12 text-emerald-200',
  rejected: 'border-rose-400/30 bg-rose-500/12 text-rose-200',
  cancelled: 'border-slate-400/30 bg-slate-500/12 text-slate-300',
}

export function RequestsView({
  currentUid,
  sentRequests,
  receivedRequests,
  goals,
  onUpdateStatus,
  onCreateGoal,
  onUpdateGoal,
  onDeleteGoal,
}: RequestsViewProps) {
  const [subTab, setSubTab] = useState<'my-exchanges' | 'received' | 'sent'>('my-exchanges')
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)

  const [goalFormRequestId, setGoalFormRequestId] = useState<string | null>(null)
  const [goalTitle, setGoalTitle] = useState('')
  const [goalDescription, setGoalDescription] = useState('')
  const [goalMilestonesInput, setGoalMilestonesInput] = useState('')

  const [newMilestoneInputs, setNewMilestoneInputs] = useState<Record<string, string>>({})

  const acceptedExchanges = [
    ...sentRequests.filter((r) => r.status === 'accepted'),
    ...receivedRequests.filter((r) => r.status === 'accepted'),
  ]

  const handleStatusChange = async (
    request: ExchangeRequest,
    nextStatus: Exclude<RequestStatus, 'pending'>,
  ) => {
    setError(null)
    setNotice(null)
    setBusyId(request.id)
    try {
      await onUpdateStatus(request, nextStatus)
      setNotice(`Request marked as ${nextStatus}.`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update request.')
    } finally {
      setBusyId(null)
    }
  }

  const handleGoalSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
    request: ExchangeRequest,
  ) => {
    event.preventDefault()
    setError(null)
    setNotice(null)

    if (goalTitle.trim().length < 2) {
      setError('Goal title must be at least 2 characters.')
      return
    }

    const milestoneTitles = goalMilestonesInput
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)

    setBusyId(request.id)
    try {
      await onCreateGoal(request, goalTitle, goalDescription, milestoneTitles)
      setGoalFormRequestId(null)
      setGoalTitle('')
      setGoalDescription('')
      setGoalMilestonesInput('')
      setNotice('Learning goal added to this exchange.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create goal.')
    } finally {
      setBusyId(null)
    }
  }

  const handleToggleMilestone = async (goal: LearningGoal, milestoneId: string) => {
    setError(null)
    const updatedMilestones = goal.milestones.map((m) =>
      m.id === milestoneId ? { ...m, completed: !m.completed } : m,
    )
    try {
      await onUpdateGoal(goal.id, goal.title, goal.description, updatedMilestones)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update milestone.')
    }
  }

  const handleAddMilestone = async (goal: LearningGoal) => {
    const raw = (newMilestoneInputs[goal.id] ?? '').trim()
    if (!raw) return
    setError(null)
    const updatedMilestones: GoalMilestone[] = [
      ...goal.milestones,
      { id: `m-${Date.now()}`, title: raw, completed: false },
    ]
    try {
      await onUpdateGoal(goal.id, goal.title, goal.description, updatedMilestones)
      setNewMilestoneInputs((prev) => ({ ...prev, [goal.id]: '' }))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not add milestone.')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Requests &amp; My Exchanges
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Track sent/received exchange requests and manage shared learning goals after acceptance.
        </p>
      </div>

      {/* Sub-tabs */}
      <div className="glass-pill inline-flex flex-wrap gap-1 rounded-full p-1">
        <button
          type="button"
          onClick={() => setSubTab('my-exchanges')}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            subTab === 'my-exchanges' ? 'bg-violet-600/90 text-white' : 'text-slate-300 hover:text-white'
          }`}
        >
          My Exchanges ({acceptedExchanges.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('received')}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            subTab === 'received' ? 'bg-violet-600/90 text-white' : 'text-slate-300 hover:text-white'
          }`}
        >
          Received Requests ({receivedRequests.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('sent')}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            subTab === 'sent' ? 'bg-violet-600/90 text-white' : 'text-slate-300 hover:text-white'
          }`}
        >
          Sent Requests ({sentRequests.length})
        </button>
      </div>

      {error ? (
        <p className="flex items-start gap-2 rounded-2xl border border-rose-400/25 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}

      {notice ? (
        <p className="flex items-center gap-2 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{notice}</span>
        </p>
      ) : null}

      {/* Accepted Exchanges & Learning Goals */}
      {subTab === 'my-exchanges' ? (
        acceptedExchanges.length === 0 ? (
          <div className="glass-panel rounded-3xl p-10 text-center text-sm text-slate-400">
            No accepted exchanges yet. Once a request is accepted, you can create shared learning goals and track milestones here.
          </div>
        ) : (
          <div className="space-y-6">
            {acceptedExchanges.map((req) => {
              const partnerName = req.senderId === currentUid ? req.recipientName : req.senderName
              const exchangeGoals = goals.filter((g) => g.exchangeRequestId === req.id)
              const completedMilestones = exchangeGoals.reduce(
                (sum, g) => sum + g.milestones.filter((m) => m.completed).length,
                0,
              )
              const totalMilestones = exchangeGoals.reduce(
                (sum, g) => sum + g.milestones.length,
                0,
              )
              const progressPct =
                totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0

              return (
                <article key={req.id} className="glass-panel rounded-3xl p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${STATUS_STYLE.accepted}`}>
                        Accepted
                      </span>
                      <h3 className="font-display mt-2 text-xl font-bold text-white">
                        Exchange with {partnerName}
                      </h3>
                      <p className="mt-1 text-xs text-slate-300">
                        {req.teachSkill} ↔ {req.learnSkill}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setGoalFormRequestId((prev) => (prev === req.id ? null : req.id))
                      }
                      className="btn-primary self-start px-4 py-2 text-xs"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Add Learning Goal
                    </button>
                  </div>

                  {/* Overall exchange progress bar */}
                  {totalMilestones > 0 ? (
                    <div className="mt-5">
                      <div className="flex items-center justify-between text-xs text-slate-300">
                        <span>Milestone progress</span>
                        <span className="font-semibold text-white">
                          {completedMilestones}/{totalMilestones} ({progressPct}%)
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/[0.08]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-sky-400 transition-[width] duration-300"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>
                  ) : null}

                  {/* Add goal form */}
                  {goalFormRequestId === req.id ? (
                    <form
                      onSubmit={(e) => void handleGoalSubmit(e, req)}
                      className="mt-5 space-y-3 rounded-2xl border border-white/[0.08] bg-[#07090f]/75 p-4"
                    >
                      <input
                        type="text"
                        maxLength={120}
                        value={goalTitle}
                        onChange={(e) => setGoalTitle(e.target.value)}
                        placeholder="Learning goal title (e.g., Build responsive portfolio grid)"
                        className="w-full rounded-xl border border-white/[0.1] bg-[#0b0e18] px-3 py-2 text-sm text-white placeholder:text-slate-500"
                      />
                      <textarea
                        rows={2}
                        maxLength={400}
                        value={goalDescription}
                        onChange={(e) => setGoalDescription(e.target.value)}
                        placeholder="Optional description"
                        className="w-full resize-none rounded-xl border border-white/[0.1] bg-[#0b0e18] px-3 py-2 text-xs text-white placeholder:text-slate-500"
                      />
                      <textarea
                        rows={3}
                        value={goalMilestonesInput}
                        onChange={(e) => setGoalMilestonesInput(e.target.value)}
                        placeholder={'Milestones (one per line):\nDraft wireframes\nBuild desktop layout\nReview accessibility'}
                        className="w-full resize-none rounded-xl border border-white/[0.1] bg-[#0b0e18] px-3 py-2 text-xs text-white placeholder:text-slate-500"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setGoalFormRequestId(null)}
                          className="btn-secondary px-3.5 py-1.5 text-xs"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={busyId === req.id}
                          className="btn-primary px-4 py-1.5 text-xs disabled:opacity-50"
                        >
                          Save Goal
                        </button>
                      </div>
                    </form>
                  ) : null}

                  {/* Existing Goals */}
                  {exchangeGoals.length > 0 ? (
                    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {exchangeGoals.map((goal) => {
                        const doneCount = goal.milestones.filter((m) => m.completed).length
                        return (
                          <div
                            key={goal.id}
                            className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <Target className="h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                                <h4 className="font-display text-sm font-bold text-white">
                                  {goal.title}
                                </h4>
                              </div>
                              {goal.ownerId === currentUid ? (
                                <button
                                  type="button"
                                  onClick={() => void onDeleteGoal(goal.id)}
                                  aria-label={`Delete goal ${goal.title}`}
                                  className="text-slate-400 transition-colors hover:text-rose-300"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              ) : null}
                            </div>

                            {goal.description ? (
                              <p className="mt-1.5 text-xs text-slate-400">{goal.description}</p>
                            ) : null}

                            <ul className="mt-3 space-y-2">
                              {goal.milestones.map((m) => (
                                <li key={m.id}>
                                  <button
                                    type="button"
                                    onClick={() => void handleToggleMilestone(goal, m.id)}
                                    className="flex w-full items-center gap-2 text-left text-xs text-slate-200 transition-colors hover:text-white"
                                  >
                                    {m.completed ? (
                                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                                    ) : (
                                      <Circle className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                                    )}
                                    <span className={m.completed ? 'text-slate-400 line-through' : ''}>
                                      {m.title}
                                    </span>
                                  </button>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-3 flex items-center gap-2">
                              <input
                                type="text"
                                value={newMilestoneInputs[goal.id] ?? ''}
                                onChange={(e) =>
                                  setNewMilestoneInputs((prev) => ({
                                    ...prev,
                                    [goal.id]: e.target.value,
                                  }))
                                }
                                placeholder="Add milestone..."
                                className="flex-1 rounded-xl border border-white/[0.08] bg-[#07090f]/75 px-3 py-1.5 text-xs text-white placeholder:text-slate-500"
                              />
                              <button
                                type="button"
                                onClick={() => void handleAddMilestone(goal)}
                                className="rounded-xl border border-white/[0.12] bg-white/[0.06] px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/12"
                              >
                                Add
                              </button>
                            </div>

                            <p className="mt-2.5 text-[11px] text-slate-400">
                              {doneCount} of {goal.milestones.length} milestones completed
                            </p>
                          </div>
                        )
                      })}
                    </div>
                  ) : null}
                </article>
              )
            })}
          </div>
        )
      ) : null}

      {/* Received Requests */}
      {subTab === 'received' ? (
        receivedRequests.length === 0 ? (
          <div className="glass-panel rounded-3xl p-10 text-center text-sm text-slate-400">
            No incoming exchange requests yet.
          </div>
        ) : (
          <div className="space-y-4">
            {receivedRequests.map((req) => (
              <article key={req.id} className="glass-panel flex flex-col gap-4 rounded-3xl p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-display text-base font-bold text-white">{req.senderName}</p>
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${STATUS_STYLE[req.status]}`}>
                      {req.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    Offers <span className="font-semibold text-white">{req.teachSkill}</span> for{' '}
                    <span className="font-semibold text-white">{req.learnSkill}</span>
                  </p>
                  {req.note ? <p className="mt-1.5 text-xs text-slate-400">&ldquo;{req.note}&rdquo;</p> : null}
                </div>

                {req.status === 'pending' ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={busyId === req.id}
                      onClick={() => void handleStatusChange(req, 'accepted')}
                      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600/90 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 disabled:opacity-50"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Accept
                    </button>
                    <button
                      type="button"
                      disabled={busyId === req.id}
                      onClick={() => void handleStatusChange(req, 'rejected')}
                      className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/35 bg-rose-500/12 px-4 py-2 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/20 disabled:opacity-50"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      Reject
                    </button>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        )
      ) : null}

      {/* Sent Requests */}
      {subTab === 'sent' ? (
        sentRequests.length === 0 ? (
          <div className="glass-panel rounded-3xl p-10 text-center text-sm text-slate-400">
            You haven&apos;t sent any exchange requests yet.
          </div>
        ) : (
          <div className="space-y-4">
            {sentRequests.map((req) => (
              <article key={req.id} className="glass-panel flex flex-col gap-4 rounded-3xl p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-display text-base font-bold text-white">
                      To {req.recipientName}
                    </p>
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${STATUS_STYLE[req.status]}`}>
                      {req.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    You teach <span className="font-semibold text-white">{req.teachSkill}</span> · You learn{' '}
                    <span className="font-semibold text-white">{req.learnSkill}</span>
                  </p>
                  {req.note ? <p className="mt-1.5 text-xs text-slate-400">&ldquo;{req.note}&rdquo;</p> : null}
                </div>

                {req.status === 'pending' ? (
                  <button
                    type="button"
                    disabled={busyId === req.id}
                    onClick={() => void handleStatusChange(req, 'cancelled')}
                    className="btn-secondary self-start px-4 py-2 text-xs sm:self-auto disabled:opacity-50"
                  >
                    Cancel Request
                  </button>
                ) : null}
              </article>
            ))}
          </div>
        )
      ) : null}
    </div>
  )
}
