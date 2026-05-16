import { useState } from 'react'
import { FaCcVisa, FaCcMastercard, FaCcPaypal, FaLock } from 'react-icons/fa'

const formatCardNumber = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 16)
  return digits.replace(/(.{4})/g, '$1 ').trim()
}

const formatExpiry = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  if (digits.length <= 2) return digits
  return `${digits.slice(0, 2)}/${digits.slice(2)}`
}

const PaymentMethodForm = ({ onAdd }) => {
  const [provider, setProvider] = useState('card')
  const [cardName, setCardName] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [zip, setZip] = useState('')
  const [paypalEmail, setPaypalEmail] = useState('')
  const [status, setStatus] = useState(null)

  const resetForm = () => {
    setCardName('')
    setCardNumber('')
    setExpiry('')
    setCvv('')
    setZip('')
    setPaypalEmail('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (provider === 'card') {
      const digits = cardNumber.replace(/\s/g, '')
      if (!cardName || digits.length < 13 || expiry.length < 5 || cvv.length < 3) {
        setStatus({ type: 'error', message: 'Please fill in all card details correctly.' })
        return
      }
      const brand = digits.startsWith('4') ? 'Visa' : 'Mastercard'
      onAdd({
        id: Date.now(),
        type: brand,
        label: `${brand} ending in ${digits.slice(-4)}`,
        holder: cardName,
        expiry,
      })
    } else {
      if (!paypalEmail.includes('@')) {
        setStatus({ type: 'error', message: 'Please enter a valid PayPal email address.' })
        return
      }
      onAdd({
        id: Date.now(),
        type: 'PayPal',
        label: `PayPal (${paypalEmail})`,
        holder: paypalEmail,
        expiry: '—',
      })
    }

    setStatus({ type: 'success', message: 'Payment method added.' })
    resetForm()
  }

  const tabClasses = (active) =>
    `flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium border transition-colors ${
      active
        ? 'bg-blue-600 text-white border-blue-600'
        : 'bg-white dark:bg-evening-blue text-slate-700 dark:text-slate-200 border-slate-300 dark:border-evening-blue hover:border-blue-500'
    }`

  const inputClasses =
    'w-full px-3 py-2 rounded-md bg-white dark:bg-evening-blue border border-slate-300 dark:border-evening-blue text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'

  return (
    <div className="bg-white dark:bg-night-blue rounded p-6">
      <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">Add a payment method</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Choose a card or PayPal. This is a demo form — details stay in your browser.
          </p>
        </div>
        <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
          <FaLock /> Secured
        </span>
      </div>

      <div className="flex gap-3 mb-5">
        <button type="button" onClick={() => setProvider('card')} className={tabClasses(provider === 'card')}>
          <FaCcVisa /> <FaCcMastercard /> Card
        </button>
        <button type="button" onClick={() => setProvider('paypal')} className={tabClasses(provider === 'paypal')}>
          <FaCcPaypal /> PayPal
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {provider === 'card' ? (
          <>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Cardholder name
              </label>
              <input
                type="text"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                placeholder="Peter Okerulu"
                className={inputClasses}
                autoComplete="off"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Card number
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                placeholder="4242 4242 4242 4242"
                className={inputClasses}
                autoComplete="off"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  Expiry
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={expiry}
                  onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                  placeholder="MM/YY"
                  className={inputClasses}
                  autoComplete="off"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  CVV
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="123"
                  className={inputClasses}
                  autoComplete="off"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  Billing ZIP
                </label>
                <input
                  type="text"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="100001"
                  className={inputClasses}
                  autoComplete="off"
                />
              </div>
            </div>
          </>
        ) : (
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              PayPal email
            </label>
            <input
              type="email"
              value={paypalEmail}
              onChange={(e) => setPaypalEmail(e.target.value)}
              placeholder="peter@example.com"
              className={inputClasses}
              autoComplete="off"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              In production, this would hand off to PayPal&#39;s hosted checkout — your password is never entered here.
            </p>
          </div>
        )}

        {status && (
          <div
            className={`text-sm px-3 py-2 rounded ${
              status.type === 'success'
                ? 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-100'
                : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100'
            }`}
          >
            {status.message}
          </div>
        )}

        <button
          type="submit"
          className="w-full md:w-auto px-6 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
        >
          {provider === 'card' ? 'Add card' : 'Link PayPal'}
        </button>
      </form>
    </div>
  )
}

export default PaymentMethodForm
