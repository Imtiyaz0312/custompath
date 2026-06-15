import React from 'react'

export default function StepResetButton({ onConfirm }) {
  return (
    <button
      type="button"
      className="bg-transparent border-[1.5px] border-slate-200 text-slate-400 text-xs px-3.5 py-2 rounded-md cursor-pointer font-medium transition-colors hover:border-red-400 hover:text-red-500"
      onClick={onConfirm}
      title="Clear answers for this step"
    >
      ↺ Reset Step
    </button>
  )
}
