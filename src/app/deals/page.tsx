"use client";

import React, { useState  , useEffect} from "react";
import { Deals } from "@/data/data";
import DealCard from "@/components/DealCard";
import Navbar from "@/components/Navbar";

export default function DealsPage () {
  
  const [filterdata , setFilterdata] = useState(Deals) ; 
    const [text , setText] = useState("")

  const handleText = (e:any)=>{
     e.preventDefault() ; 
    setText(e.target.value) ; 
  }
 
  useEffect(() => {
    const searchResult = () => {
      const searchText = text.toLowerCase();
      const search = Deals.filter((deal) => (deal.title.toLowerCase().includes(searchText)||
       deal.place.toLowerCase().includes(searchText)));   
      setFilterdata(search) ;
    };
    searchResult();
  }, [text]);

  function handleToHigh() {
    const sortedDealsToHigh = Deals.slice().sort((deal1, deal2) => {
      return deal1.price - deal2.price;
    });
    setFilterdata(sortedDealsToHigh) ; 
  }

  function handleToLow() {
    const sortedDealsToLow = Deals.slice().sort((deal1, deal2) => {
      return deal1.price - deal2.price;
    });
    setFilterdata(sortedDealsToLow.reverse())
  }
  return (
    <>
      <Navbar />
      <div className="flex m-auto flex-col p-2 md:p-5 bg-color-p min-h-screen ">
        <h5 className="flex mb-2 text-4xl font-semibold tracking-tight text-color-s mx-auto my-10">
          DEALS
        </h5>
        <div className="flex w-full items-center space-x-2 md:w-1/3 m-auto">
      <input
        className="flex h-10 w-full rounded-md border border-color-btn bg-transparent px-3 py-2 text-sm placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-color-btn focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
        type="text"
        placeholder="Search Hotel or Place ..."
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

        {/* filter */}

        <div className="flex w-full items-center space-x-2 md:w-1/3 m-auto">
          <div className="flex flex-col gap-2 items-center bg-color-p  border border-color-btn  shadow  p-2 m-2">
            <span className="font-bold text-lg text-color-w"> FILTER </span>

            <div className="grid gap-2 grid-cols-2">
              <button
                className="rounded-md bg-color-btn px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-color-btn-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                onClick={handleToHigh}
              >
                LOW TO HIGH
              </button>
              <button
                className="rounded-md bg-color-btn px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-color-btn-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                onClick={handleToLow}
              >
                HIGH TO LOW
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 justify-center items-center md:gap-5 md:p-3">
          {filterdata.map((item) => {
            return <DealCard key={item.id} {...item} />;
          })}
        </div>
      </div>
    </>
  );
};


