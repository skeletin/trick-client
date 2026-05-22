import { useState } from 'react'
import { useTrickList } from './hooks/useTrickList'
import {
  UserPlusIcon,
  CheckCircleIcon,
  AlertIcon,
} from './components/Icons'
import { MoneyRain } from './components/MoneyRain'
import './App.css'

const SPOIL_LEVELS = [
  { value: '1', label: '1 — Surprise Uber to brunch' },
  { value: '2', label: '2 — Dinner is on me, bestie' },
  { value: '3', label: '3 — Nails + lashes emergency fund' },
  { value: '4', label: '4 — Full Sephora run, no budget' },
  { value: '5', label: '5 — You said "it\'s giving" and I opened Zelle' },
  { value: '6', label: '6 — Custom order — you pick, I pay (eventually)' },
]

function formatHandle(handle) {
  const trimmed = handle.trim()
  return trimmed.startsWith('@') ? trimmed : `@${trimmed}`
}

function TrickForm({ onSubmit, isSubmitting, submitError }) {
  const [name, setName] = useState('')
  const [handle, setHandle] = useState('')
  const [level, setLevel] = useState('3')
  const [customWant, setCustomWant] = useState('')
  const [errors, setErrors] = useState({})

  function validate() {
    const next = {}
    if (!name.trim()) next.name = 'I need your name for the list.'
    if (!handle.trim()) next.handle = 'Drop your IG so I can find you.'
    if (level === '6' && !customWant.trim()) {
      next.customWant = 'Tell me what you want — be specific, be bold.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function getLevelLabel() {
    if (level === '6') {
      return `6 — Custom: ${customWant.trim()}`
    }
    return SPOIL_LEVELS.find((l) => l.value === level)?.label ?? level
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    onSubmit({
      name: name.trim(),
      handle: formatHandle(handle),
      level: getLevelLabel(),
    })

    setName('')
    setHandle('')
    setLevel('3')
    setCustomWant('')
    setErrors({})
  }

  return (
    <form className="clay-card form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-header">
        <UserPlusIcon className="icon-md" />
        <div>
          <h2>Get on the list</h2>
          <p>Ladies only. First come, first tricked — once I have a paycheck.</p>
        </div>
      </div>

      <div className="field">
        <label htmlFor="name">Your name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Jessica from the group chat"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <span id="name-error" className="field-error" role="alert">
            {errors.name}
          </span>
        )}
      </div>

      <div className="field">
        <label htmlFor="handle">Instagram handle</label>
        <input
          id="handle"
          type="text"
          value={handle}
          onChange={(e) => setHandle(e.target.value)}
          placeholder="@yourhandle"
          autoComplete="username"
          aria-invalid={Boolean(errors.handle)}
          aria-describedby={errors.handle ? 'handle-error' : undefined}
        />
        {errors.handle && (
          <span id="handle-error" className="field-error" role="alert">
            {errors.handle}
          </span>
        )}
      </div>

      <div className="field">
        <label htmlFor="level">How do you want to be tricked on?</label>
        <select
          id="level"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          {SPOIL_LEVELS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {level === '6' && (
        <div className="field">
          <label htmlFor="customWant">What do you want?</label>
          <input
            id="customWant"
            type="text"
            value={customWant}
            onChange={(e) => setCustomWant(e.target.value)}
            placeholder="e.g. Flight to Miami, rent, Cartier, don't ask questions..."
            aria-invalid={Boolean(errors.customWant)}
            aria-describedby={errors.customWant ? 'customWant-error' : undefined}
          />
          {errors.customWant && (
            <span id="customWant-error" className="field-error" role="alert">
              {errors.customWant}
            </span>
          )}
        </div>
      )}

      <button type="submit" className="btn-primary" disabled={isSubmitting}>
        {isSubmitting ? 'Adding you to the list…' : 'Trick me (put me on the list)'}
      </button>

      {submitError && (
        <p className="form-error" role="alert">
          {submitError}
        </p>
      )}
    </form>
  )
}

function SuccessBanner({ name, onDismiss }) {
  return (
    <div className="success-banner" role="status">
      <CheckCircleIcon className="icon-md" />
      <div>
        <strong>{name}, you&apos;re on the list.</strong>
        <p>
          When that direct deposit hits, I&apos;m coming for your Cash App. Stay
          ready.
        </p>
      </div>
      <button
        type="button"
        className="dismiss-btn"
        onClick={onDismiss}
        aria-label="Dismiss message"
      >
        ×
      </button>
    </div>
  )
}

function App() {
  const { entries, loading, error, addEntry, reload } = useTrickList()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(null)
  const [submitError, setSubmitError] = useState(null)

  async function handleSubmit(data) {
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      await addEntry(data)
      setSuccess(data.name)
    } catch (err) {
      setSubmitError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <MoneyRain />
      <div className="app">
      <header className="site-header">
        <div className="hero-content">
          <div className="badge">Employment: Pending</div>
          <div className="hero-titles">
            <p className="hero-kicker flicker">The Trick List</p>
            <h1 className="hero-title flicker">
              TIME TO
              <span className="hero-accent">SPOIL</span>
            </h1>
          </div>
          <div className="hero-photo flicker">
            <img src="/profile.png" alt="Me holding the bag — employment pending" />
          </div>
          <p className="hero-subtitle">
            Ladies only — put your name down. First paycheck hits and I&apos;m
            spending it on one of y&apos;all. Could be you.
          </p>
        </div>
      </header>

      <main className="main-content">
        <section className="definition-section">
          <div className="stat-pill clay-pill">
            <span className="stat-number">{loading ? '…' : entries.length}</span>
            <span className="stat-label">
              {entries.length === 1
                ? 'girl in line to get spoiled'
                : 'girls in line to get spoiled'}
            </span>
          </div>
        </section>

        {error && (
          <div className="error-banner clay-card" role="alert">
            <AlertIcon className="icon-md" />
            <p>{error}</p>
            <button type="button" className="retry-btn" onClick={reload}>
              Try again
            </button>
          </div>
        )}

        {success && (
          <SuccessBanner name={success} onDismiss={() => setSuccess(null)} />
        )}

        <div className="form-section">
          <TrickForm
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            submitError={submitError}
          />
        </div>

        <section className="disclaimer clay-card">
          <AlertIcon className="icon-md" />
          <p>
            By signing up, you consent to potentially being tricked on (spoiled)
            once I land a job. Your info is saved to the official list.
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <p>Built for the gram. Deployed from the couch.</p>
      </footer>
    </div>
    </>
  )
}

export default App
