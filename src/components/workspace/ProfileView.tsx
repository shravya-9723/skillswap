import { useState } from 'react'
import { AlertCircle, CheckCircle2, LogOut, Save, User } from 'lucide-react'
import { useAuth } from '../../context/useAuth'
import { isValidOptionalPhotoUrl } from '../../services/profileService'
import {
  EXPERIENCE_LEVELS,
  LEARNING_FORMATS,
  type ExperienceLevel,
  type LearningFormat,
} from '../../types/platform'
import { parseCommaSeparatedSkills } from '../../utils/matching'

export function ProfileView() {
  const { user, profile, saveProfile, signOut } = useAuth()

  const [displayName, setDisplayName] = useState(
    profile?.displayName ?? user?.displayName ?? '',
  )
  const [bio, setBio] = useState(profile?.bio ?? '')
  const [teachInput, setTeachInput] = useState(profile?.teachSkills.join(', ') ?? '')
  const [learnInput, setLearnInput] = useState(profile?.learnSkills.join(', ') ?? '')
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(
    profile?.experienceLevel ?? 'Beginner',
  )
  const [learningFormat, setLearningFormat] = useState<LearningFormat>(
    profile?.learningFormat ?? 'Online',
  )
  const [availability, setAvailability] = useState(profile?.availability ?? '')
  const [photoUrl, setPhotoUrl] = useState(profile?.photoUrl ?? '')

  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [savedMessage, setSavedMessage] = useState<string | null>(null)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setSavedMessage(null)

    if (displayName.trim().length < 2) {
      setError('Display name must be at least 2 characters.')
      return
    }
    if (!isValidOptionalPhotoUrl(photoUrl)) {
      setError('Profile image URL must start with https:// or be left blank.')
      return
    }

    const teachSkills = parseCommaSeparatedSkills(teachInput)
    const learnSkills = parseCommaSeparatedSkills(learnInput)

    setSaving(true)
    try {
      await saveProfile({
        displayName,
        bio,
        teachSkills,
        learnSkills,
        experienceLevel,
        learningFormat,
        availability,
        photoUrl,
      })
      setSavedMessage('Profile saved to your account.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save profile.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Student Profile
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Your email stays private. Only the profile fields below are visible to signed-in students.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void signOut()}
          className="btn-secondary self-start px-4 py-2 text-xs sm:self-auto"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          Sign Out
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="glass-panel-strong space-y-5 rounded-[2rem] p-6 sm:p-8"
      >
        <div className="flex items-center gap-4 border-b border-white/[0.08] pb-5">
          {photoUrl && isValidOptionalPhotoUrl(photoUrl) ? (
            <img
              src={photoUrl}
              alt="Profile preview"
              className="h-14 w-14 rounded-2xl border border-white/15 object-cover"
            />
          ) : (
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-gradient-to-br from-violet-500/25 to-sky-500/20 text-violet-200">
              <User className="h-6 w-6" aria-hidden="true" />
            </span>
          )}
          <div>
            <p className="font-display text-lg font-bold text-white">
              {displayName.trim() || 'Student'}
            </p>
            <p className="text-xs text-slate-400">
              Signed in as {user?.email ?? 'Authenticated student'} (private)
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="profile-display-name" className="mb-1.5 block text-xs font-medium text-slate-200">
              Display name *
            </label>
            <input
              id="profile-display-name"
              type="text"
              maxLength={80}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f]/85 px-4 py-2.5 text-sm text-white"
            />
          </div>

          <div>
            <label htmlFor="profile-availability" className="mb-1.5 block text-xs font-medium text-slate-200">
              Availability
            </label>
            <input
              id="profile-availability"
              type="text"
              maxLength={120}
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              placeholder="e.g., Weekends, Tue/Thu evenings"
              className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f]/85 px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
            />
          </div>
        </div>

        <div>
          <label htmlFor="profile-bio" className="mb-1.5 block text-xs font-medium text-slate-200">
            Short introduction
          </label>
          <textarea
            id="profile-bio"
            rows={3}
            maxLength={400}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Share what you study, build, or enjoy learning with peers."
            className="w-full resize-none rounded-2xl border border-white/[0.1] bg-[#07090f]/85 px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="profile-teach" className="mb-1.5 block text-xs font-medium text-slate-200">
              Skills I can teach (comma-separated)
            </label>
            <input
              id="profile-teach"
              type="text"
              value={teachInput}
              onChange={(e) => setTeachInput(e.target.value)}
              placeholder="e.g., Python Programming, Web Development"
              className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f]/85 px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
            />
          </div>

          <div>
            <label htmlFor="profile-learn" className="mb-1.5 block text-xs font-medium text-slate-200">
              Skills I want to learn (comma-separated)
            </label>
            <input
              id="profile-learn"
              type="text"
              value={learnInput}
              onChange={(e) => setLearnInput(e.target.value)}
              placeholder="e.g., UI/UX Design, Public Speaking"
              className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f]/85 px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="profile-level" className="mb-1.5 block text-xs font-medium text-slate-200">
              Experience level
            </label>
            <select
              id="profile-level"
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
              className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f] px-4 py-2.5 text-sm text-white"
            >
              {EXPERIENCE_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="profile-format" className="mb-1.5 block text-xs font-medium text-slate-200">
              Preferred format
            </label>
            <select
              id="profile-format"
              value={learningFormat}
              onChange={(e) => setLearningFormat(e.target.value as LearningFormat)}
              className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f] px-4 py-2.5 text-sm text-white"
            >
              {LEARNING_FORMATS.map((fmt) => (
                <option key={fmt} value={fmt}>
                  {fmt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="profile-photo" className="mb-1.5 block text-xs font-medium text-slate-200">
              Optional image URL (https://)
            </label>
            <input
              id="profile-photo"
              type="url"
              maxLength={500}
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f]/85 px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
            />
          </div>
        </div>

        {error ? (
          <p className="flex items-start gap-2 rounded-xl border border-rose-400/25 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </p>
        ) : null}

        {savedMessage ? (
          <p className="flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{savedMessage}</span>
          </p>
        ) : null}

        <button
          type="submit"
          disabled={saving}
          className="btn-primary px-6 py-3 text-sm disabled:opacity-50"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          {saving ? 'Saving profile...' : 'Save Profile'}
        </button>
      </form>
    </div>
  )
}
