import React, { useState } from 'react'

export default function FeedbackPopup({ isOpen, onClose, onSubmit }) {
  const [feedback, setFeedback] = useState('')
  const [rating, setRating] = useState(0)
  const [hovered, setHovered] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const MAX_CHARS = 400
  const charCount = feedback.length

  // Valid if it has non-whitespace characters, doesn't exceed the limit, and has a rating
  const isValid = feedback.trim().length > 0 && charCount <= MAX_CHARS && rating > 0

  async function handleSubmit() {
    if (!isValid || submitting) return
    setSubmitting(true)
    try {
      await onSubmit({ feedback: feedback.trim(), rating })
      setSubmitted(true)
    } catch (e) {
      console.error(e)
    } finally {
      setSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[10000] px-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
        {submitted ? (
          <div className="text-center py-4">
            <div className="text-5xl mb-4">🙏</div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">Thank you!</h2>
            <p className="text-sm text-slate-500 mb-6">Your feedback helps us improve CustomPath.</p>
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold text-slate-900 mb-1">How was your strategy?</h2>
              <p className="text-sm text-slate-500">Your feedback helps us improve</p>
            </div>

            {/* Stars */}
            <div className="flex justify-center gap-2 mb-6">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHovered(star)}
                  onMouseLeave={() => setHovered(0)}
                  className="text-4xl transition-transform duration-150 hover:scale-110"
                >
                  <span className={star <= (hovered || rating) ? 'text-amber-400' : 'text-slate-200'}>★</span>
                </button>
              ))}
            </div>

            <textarea
              value={feedback}
              onChange={(e) => {
                if (e.target.value.length <= MAX_CHARS) {
                  setFeedback(e.target.value)
                }
              }}
              maxLength={MAX_CHARS}
              placeholder="Share your experience — what worked, what could be better…"
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
            />

            <div className="flex justify-between text-xs mt-1.5 mb-5">
              <span className={charCount >= MAX_CHARS ? 'text-red-500 font-medium' : 'text-slate-400'}>
                {charCount} / {MAX_CHARS} characters
              </span>
              <span className="text-slate-400">{rating}/5 stars</span>
            </div>

            <button
              onClick={handleSubmit}
              disabled={!isValid || submitting}
              className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all cursor-pointer ${isValid
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-[0_4px_14px_rgba(37,99,235,0.3)]'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
            >
              {submitting ? 'Submitting…' : 'Submit Feedback'}
            </button>

            <button
              onClick={onClose}
              className="w-full mt-2.5 py-2.5 text-sm text-slate-400 ransition-colors border hover:border-2 rounded-md cursor-pointer hover:border-red-400/40 hover:text-red-400/80"
            >
              Skip for now
            </button>
          </>
        )}
      </div>
    </div>
  )
}