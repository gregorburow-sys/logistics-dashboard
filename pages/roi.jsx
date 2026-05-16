import { useContext, useMemo } from 'react'
import { FaChartLine, FaCoins, FaTruckLoading } from 'react-icons/fa'
import { MdOutlineLocalShipping, MdAttachMoney, MdCancel } from 'react-icons/md'
import TopNav from '../components/top-nav'
import LineChart from '../components/line-chart'
import { DataContext } from '../utilities/DataContext'

// Tunable Parcel Performance assumptions (in USD per parcel).
// Adjust these to recompute every KPI on the page.
const REVENUE_PER_PARCEL = 4.5
const COST_PER_PARCEL = 3.2
const ASSUMPTIONS = [
  { label: 'Revenue / parcel', value: `$${REVENUE_PER_PARCEL.toFixed(2)}` },
  { label: 'Cost / parcel', value: `$${COST_PER_PARCEL.toFixed(2)}` },
  { label: 'Net / parcel', value: `$${(REVENUE_PER_PARCEL - COST_PER_PARCEL).toFixed(2)}` },
]

const formatUSD = (value) => {
  const abs = Math.abs(value)
  if (abs >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`
  if (abs >= 1_000) return `$${(value / 1_000).toFixed(1)}K`
  return `$${value.toFixed(0)}`
}

const formatPct = (value) => `${value.toFixed(1)}%`
const formatNumber = (value) => value.toLocaleString('en-US')

const Kpi = ({ icon, label, value, sub, accent }) => (
  <div className="bg-white dark:bg-night-blue rounded p-5 flex-1 min-w-[180px]">
    <div className="flex items-center justify-between mb-3">
      <p className="uppercase font-medium text-xs text-slate-600 dark:text-slate-400"> {label} </p>
      <span className={`text-xl ${accent}`}>{icon}</span>
    </div>
    <p className="text-2xl font-bold text-slate-800 dark:text-white"> {value} </p>
    {sub && <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{sub}</p>}
  </div>
)

const ROI = () => {
  const { yearly, monthly, daily, logData } = useContext(DataContext)
  const [yearlyShipments] = yearly
  const [monthlyShipments] = monthly
  const [dailyShipments] = daily

  const ytd = useMemo(() => {
    const totalShipments = yearlyShipments.reduce((s, m) => s + m.shipments, 0)
    const totalVehicles = yearlyShipments.reduce((s, m) => s + m.vehicles, 0)
    const revenue = totalShipments * REVENUE_PER_PARCEL
    const cost = totalShipments * COST_PER_PARCEL
    const net = revenue - cost
    const roiPct = cost === 0 ? 0 : (net / cost) * 100
    const utilization = totalVehicles === 0 ? 0 : totalShipments / totalVehicles

    const completed = logData.filter((l) => l.logStatus === 'Completed').length
    const inTransit = logData.filter((l) => l.logStatus === 'In Transit').length
    const cancelled = logData.filter((l) => l.logStatus === 'Cancelled').length
    const totalLogs = logData.length || 1
    const onTimeRate = ((completed + inTransit) / totalLogs) * 100
    const cancelledRate = (cancelled / totalLogs) * 100

    return {
      totalShipments,
      totalVehicles,
      revenue,
      cost,
      net,
      roiPct,
      utilization,
      onTimeRate,
      cancelledRate,
    }
  }, [yearlyShipments, logData])

  const monthlyRoi = useMemo(
    () =>
      yearlyShipments.map((m) => {
        const revenue = m.shipments * REVENUE_PER_PARCEL
        const cost = m.shipments * COST_PER_PARCEL
        const net = revenue - cost
        const roiPct = cost === 0 ? 0 : (net / cost) * 100
        return { ...m, revenue, cost, net, roiPct }
      }),
    [yearlyShipments]
  )

  const roiChartData = useMemo(
    () => ({
      labels: monthlyRoi.map((m) => m.month),
      datasets: [
        {
          label: 'Net (USD)',
          data: monthlyRoi.map((m) => m.net),
          borderColor: '#14b8a6',
          borderWidth: 2,
        },
        {
          label: 'Revenue (USD)',
          data: monthlyRoi.map((m) => m.revenue),
          borderColor: '#8b5cf6',
          borderWidth: 2,
        },
      ],
    }),
    [monthlyRoi]
  )

  return (
    <div>
      <TopNav />

      <section className="mt-2">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white"> ROI from Parcel Performance </h2>
        <p className="my-1 text-slate-600 dark:text-white text-sm">
          Return on investment derived from the shipment volume, vehicle utilization, and delivery
          status data shown on the Shipments page.
        </p>
      </section>

      <section className="mt-6 flex flex-wrap gap-4">
        <Kpi
          icon={<FaChartLine />}
          label="ROI (YTD)"
          value={formatPct(ytd.roiPct)}
          sub={`Net ${formatUSD(ytd.net)} on ${formatUSD(ytd.cost)} cost`}
          accent="text-teal-500"
        />
        <Kpi
          icon={<MdAttachMoney />}
          label="Revenue (YTD)"
          value={formatUSD(ytd.revenue)}
          sub={`${formatNumber(ytd.totalShipments)} parcels`}
          accent="text-blue-600"
        />
        <Kpi
          icon={<FaCoins />}
          label="Operating cost"
          value={formatUSD(ytd.cost)}
          sub={`$${COST_PER_PARCEL.toFixed(2)} per parcel`}
          accent="text-orange-500"
        />
        <Kpi
          icon={<MdOutlineLocalShipping />}
          label="On-time rate"
          value={formatPct(ytd.onTimeRate)}
          sub="From active vehicle logs"
          accent="text-teal-500"
        />
        <Kpi
          icon={<MdCancel />}
          label="Cancelled rate"
          value={formatPct(ytd.cancelledRate)}
          sub="From active vehicle logs"
          accent="text-pink-500"
        />
        <Kpi
          icon={<FaTruckLoading />}
          label="Asset utilization"
          value={`${ytd.utilization.toFixed(2)}×`}
          sub={`${formatNumber(ytd.totalShipments)} parcels / ${formatNumber(ytd.totalVehicles)} vehicle-days`}
          accent="text-violet-500"
        />
      </section>

      <section className="mt-8 bg-white dark:bg-night-blue p-5 rounded">
        <div className="flex justify-between flex-wrap items-end mb-4">
          <div>
            <h3 className="font-bold text-slate-800 dark:text-white"> Monthly ROI trend </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Net contribution and revenue per month, derived from `yearlyShipments`.
            </p>
          </div>
          <div className="flex gap-5">
            <div className="flex items-center">
              <div className="w-5 h-1.5 mr-2 bg-teal-500" />
              <p className="text-xs text-slate-600 dark:text-white"> Net </p>
            </div>
            <div className="flex items-center">
              <div className="w-5 h-1.5 mr-2 bg-violet-500" />
              <p className="text-xs text-slate-600 dark:text-white"> Revenue </p>
            </div>
          </div>
        </div>
        <LineChart chartData={roiChartData} />
      </section>

      <section className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-night-blue p-5 rounded overflow-x-auto">
          <h3 className="font-bold text-slate-800 dark:text-white mb-3"> Monthly breakdown </h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-evening-blue">
                <th className="py-2 pr-2">Month</th>
                <th className="py-2 pr-2 text-right">Parcels</th>
                <th className="py-2 pr-2 text-right">Revenue</th>
                <th className="py-2 pr-2 text-right">Cost</th>
                <th className="py-2 pr-2 text-right">Net</th>
                <th className="py-2 pr-2 text-right">ROI</th>
              </tr>
            </thead>
            <tbody>
              {monthlyRoi.map((m) => (
                <tr key={m.id} className="border-b border-slate-100 dark:border-evening-blue/50 text-slate-700 dark:text-slate-200">
                  <td className="py-2 pr-2 font-medium">{m.month}</td>
                  <td className="py-2 pr-2 text-right">{formatNumber(m.shipments)}</td>
                  <td className="py-2 pr-2 text-right">{formatUSD(m.revenue)}</td>
                  <td className="py-2 pr-2 text-right">{formatUSD(m.cost)}</td>
                  <td className="py-2 pr-2 text-right text-teal-600 dark:text-teal-400">{formatUSD(m.net)}</td>
                  <td className="py-2 pr-2 text-right">{formatPct(m.roiPct)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">
            Source: `yearlyShipments` from <code>DataContext</code>, with revenue and cost coefficients applied.
          </p>
        </div>

        <div className="bg-white dark:bg-night-blue p-5 rounded">
          <h3 className="font-bold text-slate-800 dark:text-white mb-3"> Assumptions </h3>
          <ul className="space-y-2 mb-4">
            {ASSUMPTIONS.map((a) => (
              <li key={a.label} className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-300">{a.label}</span>
                <span className="font-medium text-slate-800 dark:text-white">{a.value}</span>
              </li>
            ))}
          </ul>
          <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            <p className="mb-2">
              <strong>How ROI is computed:</strong> ROI = (revenue − cost) / cost, where revenue and
              cost scale linearly with parcel volume.
            </p>
            <p>
              Coefficients are placeholders — tune them at the top of <code>pages/roi.jsx</code> or
              wire them to a real billing source.
            </p>
          </div>
          <p className="text-[10px] uppercase tracking-wide text-slate-400 dark:text-slate-500 mt-4">
            Daily sample size: {dailyShipments.length} · Monthly sample size: {monthlyShipments.length}
          </p>
        </div>
      </section>
    </div>
  )
}

export default ROI
