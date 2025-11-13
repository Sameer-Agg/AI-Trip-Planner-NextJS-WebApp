import { PricingTable } from '@clerk/nextjs'
import { IconMoneybag } from '@tabler/icons-react'
import React from 'react'

const Pricing = () => {
  return (
   


     <div className='w-screen h-[90vh] flex items-center justify-center flex-col gap-10' style={{ maxWidth: '800px', margin: '0 auto', padding: '0 1rem' }}>
        <h1 className='flex items-center gap-2 text-4xl font-bold'>AI Powered <strong className='text-primary'> Trip Planning</strong> - Pick Your Plan </h1>
      <PricingTable />
    </div>
  )
}

export default Pricing