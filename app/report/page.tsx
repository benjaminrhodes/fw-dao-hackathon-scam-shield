'use client'

import { useState } from 'react'
import {
  Phone,
  Mail,
  MessageSquare,
  Users,
  Share2,
  MoreHorizontal,
  CheckCircle,
} from 'lucide-react'
import type { ScamCategory } from '@/lib/types'
import { getCategoryMeta, ALL_CATEGORIES } from '@/lib/categoryUtils'

export default function ReportPage() {
  const [step, setStep] = useState(1)
  const [scamType, setScamType] = useState<ScamCategory | ''>('')
  const [contactMethod, setContactMethod] = useState('')
  const [description, setDescription] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [emailAddress, setEmailAddress] = useState('')
  const [websiteUrl, setWebsiteUrl] = useState('')
  const [dateOccurred, setDateOccurred] = useState('')
  const [zipCode, setZipCode] = useState('')
  const [moneyLost, setMoneyLost] = useState<boolean | null>(null)
  const [amountLost, setAmountLost] = useState('')
  const [reportedToPolice, setReportedToPolice] = useState<boolean | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const today = new Date().toISOString().split('T')[0]

  function resetAll() {
    setStep(1)
    setScamType('')
    setContactMethod('')
    setDescription('')
    setPhoneNumber('')
    setEmailAddress('')
    setWebsiteUrl('')
    setDateOccurred('')
    setZipCode('')
    setMoneyLost(null)
    setAmountLost('')
    setReportedToPolice(null)
    setSubmitting(false)
    setSubmitted(false)
    setError('')
  }

  async function handleSubmit() {
    setSubmitting(true)
    setError('')
    try {
      const body: Record<string, unknown> = {
        scamType,
        contactMethod,
        description,
        moneyLost: moneyLost === true,
        reportedToPolice: reportedToPolice === true,
      }
      if (phoneNumber.trim()) body.phoneNumber = phoneNumber.trim()
      if (emailAddress.trim()) body.emailAddress = emailAddress.trim()
      if (websiteUrl.trim()) body.websiteUrl = websiteUrl.trim()
      if (dateOccurred.trim()) body.dateOccurred = dateOccurred.trim()
      if (zipCode.trim()) body.zipCode = zipCode.trim()
      if (moneyLost && amountLost) body.amountLost = parseFloat(amountLost)

      const res = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        const data = await res.json()
        const msg =
          data.errors?.join(' ') || data.error || 'Something went wrong.'
        setError(msg)
        setSubmitting(false)
        return
      }

      setSubmitted(true)
    } catch {
      setError('Network error. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  // ── After-submission screen ──────────────────────────────────────────────
  if (submitted) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="max-w-xl w-full bg-white rounded-2xl shadow-lg p-8 text-center">
          <CheckCircle className="mx-auto text-green-500 mb-4" size={72} strokeWidth={1.5} />
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Thank You for Reporting!
          </h1>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Your report helps protect other Fort Worth residents from falling
            victim to this scam.
          </p>

          <div className="space-y-4 mb-8 text-left">
            <p className="text-lg font-semibold text-gray-800 text-center mb-2">
              Additional Resources
            </p>
            <a
              href="https://reportfraud.ftc.gov"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold transition-colors"
            >
              Report to the FTC
            </a>
            <a
              href="https://police.fortworthtexas.gov/onlineservices/Identity-Theft-Fraud-Report"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold transition-colors"
            >
              Fort Worth Police Report
            </a>
            <a
              href="https://ic3.gov"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold transition-colors"
            >
              FBI Internet Crime Complaint
            </a>
          </div>

          <button
            onClick={resetAll}
            className="w-full py-4 px-6 rounded-xl border-2 border-gray-300 text-gray-700 text-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Submit Another Report
          </button>
        </div>
      </main>
    )
  }

  // ── Progress bar ─────────────────────────────────────────────────────────
  const TOTAL_STEPS = 6
  const STEP_LABELS = [
    'Scam Type',
    'Contact',
    'Details',
    'Optional',
    'Financial',
    'Review',
  ]

  const ProgressBar = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        {Array.from({ length: TOTAL_STEPS }, (_, i) => {
          const num = i + 1
          const isActive = num === step
          const isDone = num < step
          return (
            <div key={num} className="flex flex-col items-center flex-1">
              <div
                className={[
                  'w-10 h-10 rounded-full flex items-center justify-center font-bold text-base border-2 transition-colors',
                  isActive
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : isDone
                    ? 'bg-blue-100 border-blue-400 text-blue-700'
                    : 'bg-white border-gray-300 text-gray-400',
                ].join(' ')}
              >
                {isDone ? '✓' : num}
              </div>
              <span
                className={[
                  'text-xs mt-1 hidden sm:block font-medium',
                  isActive ? 'text-blue-700' : isDone ? 'text-blue-500' : 'text-gray-400',
                ].join(' ')}
              >
                {STEP_LABELS[i]}
              </span>
            </div>
          )
        })}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${((step - 1) / (TOTAL_STEPS - 1)) * 100}%` }}
        />
      </div>
    </div>
  )

  // ── Navigation buttons ───────────────────────────────────────────────────
  const BackButton = ({ onClick }: { onClick: () => void }) => (
    <button
      onClick={onClick}
      className="py-3 px-8 rounded-xl border-2 border-gray-300 text-gray-700 text-lg font-semibold hover:bg-gray-100 transition-colors min-h-[48px]"
    >
      Back
    </button>
  )

  const NextButton = ({
    onClick,
    disabled = false,
    label = 'Next',
  }: {
    onClick: () => void
    disabled?: boolean
    label?: string
  }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      className={[
        'py-3 px-8 rounded-xl text-lg font-semibold transition-colors min-h-[48px]',
        disabled
          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
          : 'bg-blue-600 hover:bg-blue-700 text-white',
      ].join(' ')}
    >
      {label}
    </button>
  )

  // ── Step 1: Scam Type ────────────────────────────────────────────────────
  if (step === 1) {
    return (
      <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-10">
          <ProgressBar />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            What type of scam was it?
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Select the category that best describes what happened.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {ALL_CATEGORIES.map((cat) => {
              const meta = getCategoryMeta(cat)
              const Icon = meta.icon
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setScamType(cat)
                    setStep(2)
                  }}
                  className={[
                    'flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 min-h-[90px] text-center transition-colors font-semibold text-base',
                    scamType === cat
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-700',
                  ].join(' ')}
                >
                  <Icon size={28} strokeWidth={1.8} />
                  <span className="leading-tight">{meta.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </main>
    )
  }

  // ── Step 2: Contact Method ───────────────────────────────────────────────
  const CONTACT_OPTIONS = [
    { value: 'phone', label: 'Phone', Icon: Phone },
    { value: 'email', label: 'Email', Icon: Mail },
    { value: 'text', label: 'Text Message', Icon: MessageSquare },
    { value: 'inPerson', label: 'In Person', Icon: Users },
    { value: 'socialMedia', label: 'Social Media', Icon: Share2 },
    { value: 'other', label: 'Other', Icon: MoreHorizontal },
  ]

  if (step === 2) {
    return (
      <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-10">
          <ProgressBar />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            How did they contact you?
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Select the method the scammer used to reach you.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
            {CONTACT_OPTIONS.map(({ value, label, Icon }) => (
              <button
                key={value}
                onClick={() => {
                  setContactMethod(value)
                  setStep(3)
                }}
                className={[
                  'flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 min-h-[90px] text-center transition-colors font-semibold text-base',
                  contactMethod === value
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-700',
                ].join(' ')}
              >
                <Icon size={28} strokeWidth={1.8} />
                <span>{label}</span>
              </button>
            ))}
          </div>
          <div className="flex">
            <BackButton onClick={() => setStep(1)} />
          </div>
        </div>
      </main>
    )
  }

  // ── Step 3: Description ──────────────────────────────────────────────────
  if (step === 3) {
    const charCount = description.length
    const meetsMin = charCount >= 20
    return (
      <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-10">
          <ProgressBar />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            What happened?
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Please describe the scam in your own words. The more detail, the
            better.
          </p>
          <label
            htmlFor="description"
            className="block text-lg font-semibold text-gray-800 mb-2"
          >
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={6}
            className="w-full border-2 border-gray-300 rounded-xl p-4 text-lg focus:outline-none focus:border-blue-500 resize-y"
            placeholder="Describe what happened, what the scammer said or did, and any other relevant details…"
          />
          <div
            className={[
              'text-sm mt-1 mb-6 font-medium',
              meetsMin ? 'text-green-600' : 'text-gray-500',
            ].join(' ')}
          >
            {charCount} / 20 minimum characters
            {charCount > 0 && charCount < 20 && (
              <span className="ml-2 text-amber-600">
                ({20 - charCount} more needed)
              </span>
            )}
          </div>
          <div className="flex gap-4">
            <BackButton onClick={() => setStep(2)} />
            <NextButton
              onClick={() => setStep(4)}
              disabled={!meetsMin}
            />
          </div>
        </div>
      </main>
    )
  }

  // ── Step 4: Optional Details ─────────────────────────────────────────────
  if (step === 4) {
    return (
      <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-10">
          <ProgressBar />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Optional Details
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            These details help us track local scam patterns. All fields are
            optional.
          </p>
          <div className="space-y-5">
            <div>
              <label
                htmlFor="phoneNumber"
                className="block text-lg font-semibold text-gray-800 mb-1"
              >
                Scammer&apos;s Phone Number
              </label>
              <input
                id="phoneNumber"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full border-2 border-gray-300 rounded-xl p-4 text-lg focus:outline-none focus:border-blue-500"
                placeholder="e.g. (817) 555-1234"
              />
            </div>
            <div>
              <label
                htmlFor="emailAddress"
                className="block text-lg font-semibold text-gray-800 mb-1"
              >
                Scammer&apos;s Email Address
              </label>
              <input
                id="emailAddress"
                type="email"
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                className="w-full border-2 border-gray-300 rounded-xl p-4 text-lg focus:outline-none focus:border-blue-500"
                placeholder="e.g. fake@example.com"
              />
            </div>
            <div>
              <label
                htmlFor="websiteUrl"
                className="block text-lg font-semibold text-gray-800 mb-1"
              >
                Scammer&apos;s Website
              </label>
              <input
                id="websiteUrl"
                type="url"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                className="w-full border-2 border-gray-300 rounded-xl p-4 text-lg focus:outline-none focus:border-blue-500"
                placeholder="e.g. https://fake-site.com"
              />
            </div>
            <div>
              <label
                htmlFor="dateOccurred"
                className="block text-lg font-semibold text-gray-800 mb-1"
              >
                Date It Happened
              </label>
              <input
                id="dateOccurred"
                type="date"
                value={dateOccurred}
                max={today}
                onChange={(e) => setDateOccurred(e.target.value)}
                className="w-full border-2 border-gray-300 rounded-xl p-4 text-lg focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label
                htmlFor="zipCode"
                className="block text-lg font-semibold text-gray-800 mb-1"
              >
                Your Zip Code
              </label>
              <input
                id="zipCode"
                type="text"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                className="w-full border-2 border-gray-300 rounded-xl p-4 text-lg focus:outline-none focus:border-blue-500"
                placeholder="e.g. 76104"
                maxLength={10}
              />
              <p className="text-sm text-gray-500 mt-1">
                Fort Worth zip codes start with 76
              </p>
            </div>
          </div>
          <div className="flex gap-4 mt-8">
            <BackButton onClick={() => setStep(3)} />
            <NextButton onClick={() => setStep(5)} />
          </div>
        </div>
      </main>
    )
  }

  // ── Step 5: Financial Impact ─────────────────────────────────────────────
  if (step === 5) {
    const canProceed = moneyLost !== null && reportedToPolice !== null
    return (
      <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-10">
          <ProgressBar />
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Financial Impact
          </h1>

          {/* Money lost question */}
          <fieldset className="mb-6">
            <legend className="text-xl font-semibold text-gray-800 mb-3">
              Did you lose any money?
            </legend>
            <div className="flex gap-4">
              <button
                onClick={() => setMoneyLost(true)}
                className={[
                  'flex-1 py-4 rounded-xl border-2 text-lg font-semibold transition-colors min-h-[60px]',
                  moneyLost === true
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-300 text-gray-700 hover:border-blue-400 hover:bg-blue-50',
                ].join(' ')}
              >
                Yes
              </button>
              <button
                onClick={() => {
                  setMoneyLost(false)
                  setAmountLost('')
                }}
                className={[
                  'flex-1 py-4 rounded-xl border-2 text-lg font-semibold transition-colors min-h-[60px]',
                  moneyLost === false
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-300 text-gray-700 hover:border-blue-400 hover:bg-blue-50',
                ].join(' ')}
              >
                No
              </button>
            </div>
          </fieldset>

          {/* Amount lost (shown only if Yes) */}
          {moneyLost === true && (
            <div className="mb-6">
              <label
                htmlFor="amountLost"
                className="block text-lg font-semibold text-gray-800 mb-2"
              >
                How much did you lose? (in dollars)
              </label>
              <input
                id="amountLost"
                type="number"
                min={0}
                value={amountLost}
                onChange={(e) => setAmountLost(e.target.value)}
                className="w-full border-2 border-gray-300 rounded-xl p-4 text-lg focus:outline-none focus:border-blue-500"
                placeholder="e.g. 500"
              />
            </div>
          )}

          {/* Reported to police */}
          <fieldset className="mb-8">
            <legend className="text-xl font-semibold text-gray-800 mb-3">
              Did you report this to the police?
            </legend>
            <div className="flex gap-4">
              <button
                onClick={() => setReportedToPolice(true)}
                className={[
                  'flex-1 py-4 rounded-xl border-2 text-lg font-semibold transition-colors min-h-[60px]',
                  reportedToPolice === true
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-300 text-gray-700 hover:border-blue-400 hover:bg-blue-50',
                ].join(' ')}
              >
                Yes
              </button>
              <button
                onClick={() => setReportedToPolice(false)}
                className={[
                  'flex-1 py-4 rounded-xl border-2 text-lg font-semibold transition-colors min-h-[60px]',
                  reportedToPolice === false
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-300 text-gray-700 hover:border-blue-400 hover:bg-blue-50',
                ].join(' ')}
              >
                No
              </button>
            </div>
          </fieldset>

          <div className="flex gap-4">
            <BackButton onClick={() => setStep(4)} />
            <NextButton onClick={() => setStep(6)} disabled={!canProceed} />
          </div>
        </div>
      </main>
    )
  }

  // ── Step 6: Review & Submit ──────────────────────────────────────────────
  const scamMeta = scamType ? getCategoryMeta(scamType) : null
  const contactLabel =
    CONTACT_OPTIONS.find((o) => o.value === contactMethod)?.label ?? contactMethod

  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-10">
        <ProgressBar />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Review &amp; Submit
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Please review your report before submitting.
        </p>

        <div className="divide-y divide-gray-100 mb-8 rounded-xl border border-gray-200 overflow-hidden">
          <SummaryRow label="Scam Type" value={scamMeta?.label ?? scamType} />
          <SummaryRow label="Contact Method" value={contactLabel} />
          <SummaryRow label="Description" value={description} multiline />
          {phoneNumber && (
            <SummaryRow label="Scammer's Phone" value={phoneNumber} />
          )}
          {emailAddress && (
            <SummaryRow label="Scammer's Email" value={emailAddress} />
          )}
          {websiteUrl && (
            <SummaryRow label="Website" value={websiteUrl} />
          )}
          {dateOccurred && (
            <SummaryRow label="Date Occurred" value={dateOccurred} />
          )}
          {zipCode && <SummaryRow label="Zip Code" value={zipCode} />}
          <SummaryRow
            label="Money Lost"
            value={
              moneyLost === true
                ? amountLost
                  ? `Yes — $${parseFloat(amountLost).toLocaleString()}`
                  : 'Yes'
                : 'No'
            }
          />
          <SummaryRow
            label="Reported to Police"
            value={reportedToPolice === true ? 'Yes' : 'No'}
          />
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-300 text-red-700 text-base font-medium">
            {error}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4">
          <BackButton onClick={() => setStep(5)} />
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className={[
              'flex-1 py-4 px-8 rounded-xl text-lg font-bold transition-colors min-h-[60px]',
              submitting
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-700 text-white',
            ].join(' ')}
          >
            {submitting ? 'Submitting…' : 'Submit Report'}
          </button>
        </div>
      </div>
    </main>
  )
}

function SummaryRow({
  label,
  value,
  multiline = false,
}: {
  label: string
  value: string
  multiline?: boolean
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 px-4 py-3 bg-white">
      <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide sm:w-44 shrink-0">
        {label}
      </span>
      <span
        className={[
          'text-base text-gray-900',
          multiline ? 'whitespace-pre-wrap' : '',
        ].join(' ')}
      >
        {value}
      </span>
    </div>
  )
}
