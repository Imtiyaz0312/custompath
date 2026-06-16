import React from 'react'

export default function NavigationButtons({ step, totalSteps, onBack, onNext, onSubmit, onResetStep }) {
  return (
    <div className="mt-10 pt-5 border-t border-slate-100 flex max-[550px]:flex-col items-center justify-between gap-3">
      <div className="w-full flex justify-between items-center gap-2">

        {/* Left Side: Back Button */}
        <div className="flex items-center gap-2 w-full max-[550px]:justify-between">
          {step > 1 ? (
            <button
              onClick={onBack}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl max-[340px]:text-[10px] text-sm font-medium text-slate-500 border border-slate-200 hover:border-blue-600 hover:text-blue-600 transition-all cursor-pointer!"
            >
              <svg width="14" height="14" className="max-[340px]:w-[10px] max-[340px]:h-[10px]" viewBox="0 0 14 14" fill="none">
                <path d="M8.5 3L4 7l4.5 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back
            </button>
          ) : (
            <span />
          )}
        </div>

        {/* Right Side: Reset & Continue */}
        <div className="flex items-center gap-2">
          {onResetStep && (
            <button
              onClick={onResetStep}
              className="px-3 py-2.5 rounded-xl max-[340px]:text-[11px] text-xs font-medium text-slate-400 border border-slate-200 hover:border-red-300 hover:text-red-500 transition-all cursor-pointer"
            >
              Reset
            </button>
          )}

          {step < totalSteps && (
            <button
              onClick={onNext}
              className="flex items-center gap-2 px-5 py-2.5 max-[340px]:px-3 max-[340px]:py-2 rounded-xl max-[340px]:text-[11px] text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-[0_4px_14px_rgba(37,99,235,0.35)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.45)] cursor-pointer"
            >
              Continue
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M5.5 3L10 7l-4.5 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Generate Button (Only visible on final step) */}
      {step === totalSteps && (
        <button
          onClick={onSubmit}
          className="flex text-nowrap justify-center w-full min-[550px]:w-auto items-center gap-2 px-6 py-2.5 rounded-xl max-[340px]:px-4 max-[340px]:py-2 max-[340px]:text-[11px] text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-[0_4px_14px_rgba(37,99,235,0.35)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.45)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          ✦ Generate My Strategy
        </button>
      )}
    </div>
  )
}