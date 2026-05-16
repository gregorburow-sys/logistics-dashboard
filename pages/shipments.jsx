import { useContext } from 'react'
import TopNav from '../components/top-nav'
import ShipmentTrackingStatus from '../components/shipment-tracking-status'
import { DataContext } from '../utilities/DataContext'

const Shipments = () => {
  const { shipmentTracking } = useContext(DataContext)
  const [shipmentTrackingData] = shipmentTracking

  return (
    <div className='h-full'>
      <TopNav/>

      <section className="mt-2">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white"> Shipments </h2>
        <p className="my-1 text-slate-600 dark:text-white text-sm">
          Track all active shipments and their current delivery status on the IPI Network.
        </p>
      </section>

      <section className='flex justify-between flex-wrap mt-2'>
        {shipmentTrackingData.map((shipment) => (
          <ShipmentTrackingStatus key={shipment.id} shipment={shipment} />
        ))}
      </section>
    </div>
  )
}

export default Shipments
