import React from 'react'
  import { Deals } from '@/data/data'
  import DealCard from '@/components/DealCard'
import Navbar from '@/components/Navbar'
import InputSearch from '@/components/InputSearch'



const page = () => {
  return (
    <>
    <Navbar />
    <div className='flex m-auto flex-col p-2 md:p-5 bg-color-p min-h-screen '>
    <h5 className="flex mb-2 text-4xl font-semibold tracking-tight text-color-s mx-auto my-10">
            DEALS
          </h5>
          <InputSearch />
        <div className="flex flex-wrap gap-2 justify-center items-center md:gap-5 md:p-3">

    {
        Deals.map((item)=>{
            return  <DealCard key={item.id} {...item}/> 
        })
    }
        </div>
    </div>
    </>
  )
}

export default page
