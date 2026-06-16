import { ArrowLeft, ArrowRight } from 'lucide-react'
import React, { useEffect, useState } from 'react'

const API = import.meta.env.VITE_API_URL || ''
const basePrice = import.meta.env.VITE_BASE_PRICE || '99900'
const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID || ''
const STORAGE_KEY = 'cp_licence_key'

function loadRazorpay() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true)
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

export default function LicenceGate({ onValidKey, onClose, children }) {
  const [phase, setPhase] = useState('checking')
  const [licenceKey, setLicenceKey] = useState('')
  const [inputKey, setInputKey] = useState('')
  const [remaining, setRemaining] = useState(0)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [coupon, setCoupon] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [couponChecking, setCouponChecking] = useState(false)
  const [couponError, setCouponError] = useState('')
  const [finalPrice, setFinalPrice] = useState(basePrice)
  const [paidKey, setPaidKey] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) verifyKey(saved, true)
    else setPhase('enter_key')
  }, [])

  async function verifyKey(key, silent = false) {
    if (!silent) setLoading(true)
    setError('')
    try {
      const res = await fetch(`${API}/api/key/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ licence_key: key }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'Invalid key')

      localStorage.setItem(STORAGE_KEY, key)
      setLicenceKey(key)
      setRemaining(data.remaining)
      setPhase('valid')
      onValidKey(key)
    } catch (e) {
      localStorage.removeItem(STORAGE_KEY)
      setError(e.message)
      setPhase('enter_key')
    } finally {
      setLoading(false)
    }
  }

  async function handleEnterKey(e) {
    e.preventDefault()
    if (!inputKey.trim()) return
    await verifyKey(inputKey.trim().toUpperCase())
  }

  async function handleApplyCoupon() {
    if (!coupon.trim()) return
    setCouponChecking(true)
    setCouponError('')
    try {
      const res = await fetch(`${API}/api/coupon/check`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ coupon: coupon.trim().toUpperCase() }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'Invalid coupon')
      setCouponApplied(true)
      setFinalPrice(data.discounted_price)
    } catch (e) {
      setCouponError(e.message)
      setCouponApplied(false)
      setFinalPrice(basePrice)
    } finally {
      setCouponChecking(false)
    }
  }

  async function handlePayment() {
    setLoading(true)
    setError('')
    try {
      const loaded = await loadRazorpay()
      if (!loaded) throw new Error('Could not load Razorpay. Check your internet connection.')

      const orderRes = await fetch(`${API}/api/payment/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ coupon: couponApplied ? coupon.trim().toUpperCase() : '' }),
      })
      const orderData = await orderRes.json()
      if (!orderRes.ok) throw new Error(orderData.detail || 'Could not create payment order')

      const rzp = new window.Razorpay({
        key: RAZORPAY_KEY_ID || orderData.key_id,
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.order_id,
        name: 'CustomPath AI',
        description: '3 Strategy Generations',
        theme: { color: '#1C3A2B' },

        handler: async (response) => {
          const verifyRes = await fetch(`${API}/api/payment/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              coupon: couponApplied ? coupon.trim().toUpperCase() : '',
            }),
          })
          const verifyData = await verifyRes.json()
          if (!verifyRes.ok) throw new Error(verifyData.detail || 'Payment verification failed')

          const newKey = verifyData.licence_key
          localStorage.setItem(STORAGE_KEY, newKey)
          setLicenceKey(newKey)
          setRemaining(verifyData.remaining)
          setPaidKey(newKey)
          setPhase('paid_success')
          setLoading(false)
        },

        modal: { ondismiss: () => setLoading(false) },
      })

      rzp.open()
    } catch (e) {
      setError(e.message)
      setLoading(false)
    }
  }

  function handleContinueAfterPayment() {
    setPhase('valid')
    onValidKey(paidKey)  // use paidKey, set synchronously in the Razorpay handler
  }

  function handleChangeKey() {
    localStorage.removeItem(STORAGE_KEY)
    setLicenceKey('')
    setInputKey('')
    setPaidKey('')
    setError('')
    setPhase('enter_key')
  }

  // ── Key valid — show children with remaining badge ──────────────
  if (phase === 'valid') {
    return (
      <>
        <div className="fixed bottom-4 right-4 z-[1000] bg-[#1C3A2B] text-[#EDE8DF] px-4 py-2 rounded-md text-xs font-mono flex items-center gap-2.5 shadow-lg">
          <span>🔑 {licenceKey}</span>
          <span className="opacity-60">|</span>
          <span className={remaining <= 1 ? 'text-orange-400' : 'text-emerald-300'}>
            {remaining} use{remaining !== 1 ? 's' : ''} left
          </span>
          <button onClick={handleChangeKey} className="bg-transparent border border-white/20 text-[#EDE8DF] cursor-pointer text-[10px] px-2 py-0.5 rounded">
            Change Key
          </button>
        </div>
        {children}
      </>
    )
  }

  // ── Overlay for all other phases ────────────────────────────────
  return (
    <div className="fixed inset-0 bg-[rgba(15,25,50,0.80)] flex items-center justify-center z-[9999] p-4">
      <div className="bg-[#FDFCF9] rounded-xl p-10 w-full max-w-[420px] shadow-2xl border-t-4 border-[#1C3A2B]">

        {/* Logo */}
        <div className="text-center mb-6">
          <div className="font-bold text-md sm:text-xl">
            Custom<span className="text-blue-600">Path</span>
          </div>
          <div className="text-[12px] text-[#9BA8B5] mt-1 tracking-wide">
            <span className="text-blue-600 font-semibold tracking-wider text-xs uppercase mb-4 block">
              AI BUSINESS STRATEGY ENGINE
            </span>
          </div>
        </div>

        {/* ── CHECKING ── */}
        {phase === 'checking' && (
          <div className="text-center text-[#6B7A8D] py-4">
            Checking access key...
          </div>
        )}

        {/* ── ENTER KEY ── */}
        {phase === 'enter_key' && (
          <>
            <h2 className="text-lg font-semibold text-[#1E2D40] mb-2">Enter Access Key</h2>
            <p className="text-xs text-[#6B7A8D] mb-6 leading-relaxed">
              Enter your licence key to generate your business strategy.
              Don't have one? Purchase below.
            </p>

            <form onSubmit={handleEnterKey}>
              <input
                value={inputKey}
                onChange={e => setInputKey(e.target.value.toUpperCase())}
                placeholder="PATH-XXXX-XXXX"
                className="w-full px-4 py-3 border-[1.5px] border-[#E2DDD6] rounded-md font-mono text-base tracking-[2px] mb-3 outline-none uppercase box-border"
                autoFocus
              />
              {error && <div className="text-[#C0392B] text-sm mb-3">{error}</div>}
              <button
                type="submit"
                disabled={loading || !inputKey.trim()}
                className="w-full py-3.5 bg-blue-600 text-white border-none rounded-md text-sm font-bold mb-4 disabled:opacity-60 cursor-pointer hover:bg-blue-700 transition-colors"
              >
                {loading ? 'Checking...' : 'Activate Key'}
              </button>
            </form>

            <div className="text-center text-[#9BA8B5] text-xs mb-4">— or —</div>

            <button
              onClick={() => setPhase('payment')}
              className="w-full py-3.5 bg-blue-600 text-white border-none rounded-md text-sm font-bold cursor-pointer hover:bg-blue-700 transition-colors"
            >
              Buy Access - ₹{basePrice / 100}
            </button>

            {/* Added Close Button */}
            {onClose && (
              <button
                onClick={onClose}
                className="w-full mt-3 py-2 text-sm font-medium text-[#9BA8B5] border-2 rounded-md cursor-pointer hover:border-red-400/40 hover:text-red-400/80 "
              >
                Close
              </button>
            )}
          </>
        )}

        {/* ── PAYMENT ── */}
        {phase === 'payment' && (
          <>
            <h2 className="text-lg font-bold text-[#1E2D40] mb-2">Buy Access</h2>
            <div className="bg-[#F7F5F0] rounded-lg p-4 mb-4 border border-[#E2DDD6]">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-bold text-[#1E2D40] text-[15px]">3 Strategy Generations</div>
                  <div className="text-xs text-[#6B7A8D] mt-1">Valid for 30 days · Instant access</div>
                </div>
                <div className="text-right">
                  {couponApplied && (
                    <div className="text-xs text-[#9BA8B5] line-through">₹{basePrice / 100}</div>
                  )}
                  <div className="text-[22px] font-extrabold text-[#1C3A2B]">₹{finalPrice / 100}</div>
                </div>
              </div>
            </div>

            {/* Coupon */}
            <div className="flex items-center gap-2 mb-3">
              <input
                value={coupon}
                onChange={e => { setCoupon(e.target.value.toUpperCase()); setCouponApplied(false); setCouponError(''); setFinalPrice(basePrice) }}
                placeholder="Coupon code (optional)"
                disabled={couponApplied}
                className={`flex-1 px-3.5 py-2.5 border-[1.5px] rounded-md font-mono text-sm outline-none uppercase m-0 ${couponApplied ? 'border-[#4A7C65] bg-blue-100' : 'border-[#E2DDD6] bg-white'}`}
              />
              <button
                onClick={couponApplied ? () => { setCouponApplied(false); setCoupon(''); setFinalPrice(basePrice) } : handleApplyCoupon}
                disabled={couponChecking || (!coupon.trim() && !couponApplied)}
                className={`px-4 h-[41px] rounded-md border-none text-white font-bold text-xs disabled:opacity-50 mt-2 cursor-pointer ${couponApplied ? 'bg-[#C0392B]' : 'bg-blue-600'}`}
              >
                {couponChecking ? '...' : couponApplied ? 'Remove' : 'Apply'}
              </button>
            </div>
            {couponApplied && (
              <div className="text-xs text-[#4A7C65] mb-2 font-semibold">
                ✓ Coupon applied - ₹{(basePrice - finalPrice) / 100} off!
              </div>
            )}
            {couponError && <div className="text-[#C0392B] text-xs mb-2">{couponError}</div>}
            {error && <div className="text-[#C0392B] text-sm mb-3">{error}</div>}

            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white border-none rounded-md text-sm font-bold mb-3 disabled:opacity-60 cursor-pointer"
            >
              {loading ? 'Processing...' : `Pay ₹${finalPrice / 100} with Razorpay`}
            </button>

            <button
              onClick={() => { setPhase('enter_key'); setError('') }}
              className="w-full py-2.5 bg-transparent border-2 border-blue-600/40  hover:border-blue-600 hover:text-blue-600 rounded-md text-[13px] text-blue-600 flex justify-center gap-2 items-center cursor-pointer"
            >
              <ArrowLeft size={18} /> <span>Back (I have a key)</span>
            </button>

            {/* Added Close Button */}
            {onClose && (
              <button
                onClick={onClose}
                className="w-full mt-3 py-2 text-sm font-medium text-[#9BA8B5] transition-colors border hover:border-2 rounded-md cursor-pointer hover:border-red-400/40 hover:text-red-400/80"
              >
                Close
              </button>
            )}
          </>
        )}

        {/* ── PAID SUCCESS ── */}
        {phase === 'paid_success' && (
          <>
            <div className="text-center mb-6">
              <div className="text-4xl mb-2">✅</div>
              <h2 className="text-lg font-bold text-[#1E2D40]">Payment Successful!</h2>
              <p className="text-[13px] text-[#6B7A8D] mt-1.5">
                Your access key has been generated. Save it — you'll need it next time.
              </p>
            </div>

            <div className="bg-blue-100 border-2 border-blue-600 rounded-lg p-4 text-center mb-6">
              <div className="mb-1.5">
                <span className="text-blue-600 font-semibold tracking-wider text-xs uppercase mb-4 block">
                  YOUR ACCESS KEY
                </span>
              </div>
              <div className="font-mono text-[22px] font-extrabold text-[#1C3A2B] tracking-[3px]">
                {paidKey}
              </div>
              <div className="text-[11px] text-[#6B7A8D] mt-2">
                {remaining} generations · Valid 30 days
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(paidKey)
                  setCopied(true)
                  setTimeout(() => setCopied(false), 3000)
                }}
                className="mt-2.5 px-4 py-1.5 bg-white text-blue-600 border-[1.5px] border-blue-600 rounded text-xs cursor-pointer transition-colors"
              >
                {copied ? "Copied!" : "Copy Key"}
              </button>
            </div>

            <button
              onClick={handleContinueAfterPayment}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 cursor-pointer text-white border-none rounded-md text-sm font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <span>Start Building My Strategy</span> <ArrowRight size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  )
}