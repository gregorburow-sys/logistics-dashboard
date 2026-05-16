import React from 'react'
import { GiCargoShip } from 'react-icons/gi'

const statusStyles = {
  Delivered: {
    dot: 'bg-green-500',
    pill: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200',
  },
  'In Transit': {
    dot: 'bg-yellow-500',
    pill: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200',
  },
  Delayed: {
    dot: 'bg-red-500',
    pill: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200',
  },
}

const ShipmentTrackingStatus = ({ shipment }) => {
  const { id, status, estimatedDelivery, lastUpdate } = shipment
  const styles = statusStyles[status] || {
    dot: 'bg-slate-400',
    pill: 'bg-slate-100 text-slate-700 dark:bg-evening-blue dark:text-white',
  }

  return (
    <div className='relative w-72 mt-6 mx-auto md:mx-5 lg:mx-0 rounded bg-white px-6 py-5 overflow-hidden text-slate-800 transition-colors duration-500 dark:text-white dark:bg-night-blue'>
      <div className='flex justify-between items-start'>
        <div>
          <p className='uppercase font-medium text-xs'> Shipment ID </p>
          <p className='font-bold text-xl my-1 uppercase'> {id} </p>
        </div>
        <span className='text-2xl text-slate-500 dark:text-white'>
          <GiCargoShip />
        </span>
      </div>

      <span className={`inline-flex items-center font-medium text-xs rounded-full px-3 py-1 mt-2 ${styles.pill}`}>
        <span className={`w-2 h-2 rounded-full mr-2 ${styles.dot}`}></span>
        {status}
      </span>

      <div className='mt-4 text-sm'>
        <p className='uppercase font-medium text-xs text-slate-500 dark:text-slate-300'> Estimated Delivery </p>
        <p className='font-medium'> {estimatedDelivery} </p>
      </div>

      <div className='mt-3 text-sm'>
        <p className='uppercase font-medium text-xs text-slate-500 dark:text-slate-300'> Last Update </p>
        <p className='font-medium'> {lastUpdate} </p>
      </div>
    </div>
  )
}

export default ShipmentTrackingStatus
