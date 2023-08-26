import React from 'react' 
import Image from 'next/image'
import {LiaRupeeSignSolid} from 'react-icons/lia' ; 
import { AiFillStar } from 'react-icons/ai';
import {MdLocationPin} from 'react-icons/md'
import Link from 'next/link';


interface DealCardProps {
  id : string ; 
  img: string;
  title: string;
  price: number;
  place: string;
  rating: number;
  review: number;
}

const DealCard: React.FC<DealCardProps> = ({
  id , 
  img,
  title,
  price,
  place,
  rating,
  review,
}) => {
  
  return ( 
   <>
  
  <div className="w-[300px] rounded-md border bg-color-s">
          <Image
            src= {img}
            alt=""
            className="object-cover w-full rounded-t-lg h-1/2 md:h-auto  md:rounded-sm md:rounded-l-lg"
            width={500} 
            height={500}
          />
         
          <div className="p-4 text-gray-600 gap-2 flex flex-col">
            <h1 className="inline-flex items-center text-lg font-semibold">
            {title}
            </h1>
            <p className=" text-sm text-gray-600 flex items-center">
            <MdLocationPin/>{" "}{place}
            </p>
              <div className='flex items-center justify-between'>
                <div className='flex items-center'>
                  <LiaRupeeSignSolid/>{price}/night
                </div>
                <div className='flex items-center'>
                 <AiFillStar className='text-yellow-600'/>{" "}{rating}({review}K{" "}review)
                </div>
              </div>
              <Link href={`/deals/${id}`}>
              <button
                type="button"
                className="text-gray-900 bg-gradient-to-r from-teal-200 to-lime-200 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 focus:ring-4 focus:outline-none focus:ring-lime-200 dark:focus:ring-teal-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2"
              >
                Read More
              </button>
            </Link>
          </div>
        
        </div>
   

   </>
      )
    }
    
 

export default DealCard
