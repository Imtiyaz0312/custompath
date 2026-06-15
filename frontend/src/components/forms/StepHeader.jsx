import React from 'react'

export default function StepHeader({ step, title, desc }) {
  return (
    <div className="flex gap-5 items-start mb-9 pb-6 border-b border-slate-100">
      <div className="font-light text-[56px] leading-none text-slate-900/[0.07] flex-shrink-0 tracking-[-3px] select-none">
        {String(step).padStart(2, '0')}
      </div>
      <div>
        <h2 className="text-2xl font-normal text-slate-800 mb-1">{title}</h2>
        <p className="text-[13.5px] text-slate-500 leading-relaxed">{desc}</p>
      </div>
    </div>
  )
}
