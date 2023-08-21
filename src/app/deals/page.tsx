import React from 'react'
//  import { Deals } from '@/data/data'
//  import DealCard from '@/components/DealCard'


const page = () => {
  return (
    <>
    <div className='flex m-auto flex-col p-2 md:p-5'>
    <h5 className="flex mb-2 text-4xl font-semibold tracking-tight text-lime-800 dark:text-white m-auto">
            DEALS
          </h5>
        <div className="flex flex-wrap gap-2">

    {/* {
        Deals.map((item)=>{
            return <DealCard key={item.id} item = {item}/>
        })
    } */}
        </div>
    </div>
    </>
  )
}

export default page
