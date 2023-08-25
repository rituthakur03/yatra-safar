import React from 'react' 
import Image from 'next/image'
import Link from 'next/link' 
 import {  AiOutlineArrowRight } from 'react-icons/ai'
import { BsArrowLeftRight } from 'react-icons/bs'
import {LiaRupeeSignSolid} from 'react-icons/lia' ; 


interface DealCardProps {
  img: string;
  date: string;
  price: number;
  currentLocation: string;
  destination: string;
}

const DealCard: React.FC<DealCardProps> = ({
  img,
  date,
  price,
  currentLocation,
  destination,
}) => {
  
  return ( 
   <>
  <div className="w-[300px] rounded-md border bg-color-s">
          <Image
            src= {img}
            alt=""
            className="h-[200px] w-full rounded-t-md object-cover"
            width={100} 
            height={100}
          />
          <div className="p-4">
            <h1 className="inline-flex items-center text-lg font-semibold">
            {currentLocation} <BsArrowLeftRight/> {destination}
            </h1>
            <p className="mt-3 text-sm text-gray-600">
            {date}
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

   </>
      )
    }
    
 

export default DealCard
