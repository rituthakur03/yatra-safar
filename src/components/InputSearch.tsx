"use client"

import { Deals } from '@/data/data'
import React, { useState } from 'react'
import FilterCard from './FilterCard'

const InputSearch = () => {
      const [text , setText] = useState("")

 const handleText = (e:any)=>{
    e.preventDefault() ; 
   setText(e.target.value)
 }

  return (
    <>
     
    <div className="flex w-full items-center space-x-2 md:w-1/3 m-auto">
      <input
        className="flex h-10 w-full rounded-md border border-color-btn bg-transparent px-3 py-2 text-sm placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-color-btn focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
        type="text"
        placeholder="Search ..."
        value={text}
        onChange={handleText}
      ></input>
      <button
        type="button"
        className="rounded-md bg-color-btn px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-color-btn-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black" 
      >
      Search
      </button>
    </div>
     <FilterCard />

    </>
  )
}

export default InputSearch
