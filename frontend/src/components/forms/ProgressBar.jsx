import React from 'react'
import { Link } from 'react-router-dom'
import { STEPS } from '../../data/formConstants.js'

export default function ProgressBar({ step, onBack, onStepClick }) {
  const pct = ((step - 1) / (STEPS.length - 1)) * 100

  const renderNavItems = () => (
    STEPS.map((s, i) => {
      const targetStep = i + 1;
      const isCompleted = targetStep < step;
      const isCurrent = targetStep === step;

      return (
        <button
          key={i}
          onClick={() => isCompleted && onStepClick ? onStepClick(targetStep) : null}
          className={`flex items-center justify-center gap-1.5 px-2 py-1 border-b-2 transition-all whitespace-nowrap ${isCompleted ? 'cursor-pointer hover:bg-slate-50' : 'cursor-default opacity-80'
            } ${isCurrent ? 'border-blue-600' : isCompleted ? 'border-blue-300' : 'border-transparent'
            }`}
        >
          <span className={`font-mono text-[10px] min-w-[18px] text-left ${isCurrent ? 'text-blue-600 font-semibold' : isCompleted ? 'text-emerald-600' : 'text-slate-300'
            }`}>
            {isCompleted ? '✓' : String(targetStep).padStart(2, '0')}
          </span>
          <span className={`hidden md:block text-xs font-medium ${isCurrent ? 'text-blue-600' : 'text-slate-400'}`}>
            {s}
          </span>
        </button>
      
      )
    })
  )

  return (
    <div className="sticky top-0 z-50 bg-white shadow-sm flex flex-col w-full">
      <header className="flex items-center justify-between gap-4 px-4 sm:px-8 h-[58px] border-b border-blue-100/50">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-[13px] font-medium text-slate-500 hover:text-blue-600 hover:bg-blue-50 px-2 py-1.5 rounded-md transition-all min-w-[65px] cursor-pointer"
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path d="M9.5 3L5 7.5l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back
        </button>

        <Link
          to="/"
          className="font-bold text-xs sm:text-sm md:text-base no-underline text-inherit hover:opacity-80 transition-opacity logo-font"
        >
          Custom<span className="text-blue-600 logo-font">Path</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex flex-1 justify-center gap-2 lg:gap-4">
          {renderNavItems()}
        </nav>

        <span className="font-mono text-[10px] text-slate-300 min-w-[36px] text-right">
          {step}/{STEPS.length}
        </span>
      </header>

      {/* Mobile Nav (Scrollable) */}
      <nav className="flex md:hidden overflow-x-auto px-4 py-2 gap-3 border-b border-slate-50 no-scrollbar items-center bg-white justify-center">
        {renderNavItems()}
      </nav>

      {/* Progress Line */}
      <div className="h-[3px] bg-slate-100 w-full">
        <div
          className="h-full bg-gradient-to-r from-blue-600 to-blue-400 transition-[width] duration-500 ease-[cubic-bezier(.4,0,.2,1)]"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}