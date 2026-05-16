import { useState } from 'react'
import { FaCcVisa, FaCcMastercard, FaCcPaypal, FaTrashAlt } from 'react-icons/fa'
import TopNav from '../components/top-nav'
import PaymentMethodForm from '../components/payment-method-form'

const initialMethods = [
  { id: 1, type: 'Visa', label: 'Visa ending in 4242', holder: 'Peter Okerulu', expiry: '08/27' },
  { id: 2, type: 'PayPal', label: 'PayPal (peter@ipi.network)', holder: 'peter@ipi.network', expiry: '—' },
]

const brandIcon = (type) => {
  if (type === 'Visa') return <FaCcVisa className="text-3xl text-blue-600" />
  if (type === 'Mastercard') return <FaCcMastercard className="text-3xl text-orange-500" />
  return <FaCcPaypal className="text-3xl text-blue-500" />
}

const Payments = () => {
  const [methods, setMethods] = useState(initialMethods)

  const addMethod = (method) => setMethods((prev) => [...prev, method])
  const removeMethod = (id) => setMethods((prev) => prev.filter((m) => m.id !== id))

  return (
    <>
      <TopNav />
      <section className="mt-2">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white"> Payments </h2>
        <p className="my-1 text-slate-600 dark:text-white text-sm">
          Manage the payment methods used to settle invoices on the IPI Network.
        </p>
      </section>

      <section className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PaymentMethodForm onAdd={addMethod} />
        </div>

        <div className="bg-white dark:bg-night-blue rounded p-6">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">Saved methods</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            {methods.length} method{methods.length === 1 ? '' : 's'} on file
          </p>

          {methods.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No payment methods yet.</p>
          ) : (
            <ul className="space-y-3">
              {methods.map((m) => (
                <li
                  key={m.id}
                  className="flex items-center justify-between border border-slate-200 dark:border-evening-blue rounded p-3"
                >
                  <div className="flex items-center gap-3">
                    {brandIcon(m.type)}
                    <div>
                      <p className="text-sm font-medium text-slate-800 dark:text-white">{m.label}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {m.holder} · Exp {m.expiry}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeMethod(m.id)}
                    aria-label={`Remove ${m.label}`}
                    className="text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <FaTrashAlt />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}

export default Payments
