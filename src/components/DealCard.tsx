import React from 'react' 
import Image from 'next/image'
import Link from 'next/link' 
 import {  AiOutlineArrowRight } from 'react-icons/ai'
import { BsArrowLeftRight } from 'react-icons/bs'
import {LiaRupeeSignSolid} from 'react-icons/lia' ; 


const DealCard = ({item: {price , img , currentLocation , destination , date }}) => {
  
  
  return ( 
   <>
    <div className="flex flex-col md:flex-row items-center p-2 md:p-5 gap-2  bg-white border border-gray-200 rounded-lg shadow   hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700">
        <div>
     <Image
          className="object-cover w-full rounded-t-lg h-1/2 md:h-auto  md:rounded-sm md:rounded-l-lg "
          src= {img}
          alt=""
          width={100}
          height={100}
        />
        </div>
     <div>
        <div className="flex  gap-2  mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
           {currentLocation} <BsArrowLeftRight/> {destination}
        </div>
        <div className="flex justify-between ">
           <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">{date}</p>
           <Link href={"/"}>     
            <button
              type="button"  
              className="flex  items-center text-gray-900 bg-gradient-to-r from-teal-200 to-lime-200 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 focus:ring-4 focus:outline-none focus:ring-lime-200 dark:focus:ring-teal-700 font-semibold rounded-lg text-lg px-5 py-2.5 text-center mr-2 mb-2"
            >
             <LiaRupeeSignSolid/>{price}<AiOutlineArrowRight/>
            </button>
               </Link>
        </div>
     </div>
    </div>

    
  
        <div className="w-[300px] rounded-md border">
          {/* <img
            src="https://images.unsplash.com/photo-1522199755839-a2bacb67c546?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTF8fGJsb2d8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60"
            alt="Laptop"
            className="h-[200px] w-full rounded-t-md object-cover"
          /> */}
          <div className="p-4">
            {/* <h1 className="inline-flex items-center text-lg font-semibold">
              About Macbook &nbsp; <ArrowUpRight className="h-4 w-4" />
            </h1> */}
            <p className="mt-3 text-sm text-gray-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, debitis?
            </p>
            <div className="mt-4">
              <span className="mb-2 mr-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-[10px] font-semibold text-gray-900">
                #Macbook
              </span>
              <span className="mb-2 mr-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-[10px] font-semibold text-gray-900">
                #Apple
              </span>
              <span className="mb-2 mr-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-[10px] font-semibold text-gray-900">
                #Laptop
              </span>
            </div>
            <button
              type="button"
              className="mt-4 w-full rounded-sm bg-black px-2 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Read
            </button>
          </div>
        </div>
   </>
      )
    }
    
 

export default DealCard
