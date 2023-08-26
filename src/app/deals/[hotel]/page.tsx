import { Deals } from '@/data/data'
import Image from 'next/image';
import Link from 'next/link';
import {FC} from 'react'
import { AiFillStar } from 'react-icons/ai';
import { LiaRupeeSignSolid } from 'react-icons/lia';

interface pageProps{
    params : {hotel :string}
}

const page :FC<pageProps> = ({params}) => {
 
  return (
    <> 
    <div className='flex items-center justify-center flex-col bg-color-p md:min-h-screen rounded-lg '>
    <Link href={"/deals"}>
              <button
                type="button"
                className="text-gray-900 bg-gradient-to-r from-teal-200 to-lime-200 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 focus:ring-4 focus:outline-none focus:ring-lime-200 dark:focus:ring-teal-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center mx-0 mr-2 mb-2"
              >
                Back 
              </button>
            </Link>
     {
     Deals.filter(d => d.id === params.hotel).map((h) => ( 
      <div className="flex flex-col  items-center bg-color-p  border border-gray-200  shadow md:flex-row   p-2" key={h.id}>
      <Image
        className="object-cover w-full rounded-t-lg h-1/2 md:h-auto  md:rounded-sm md:rounded-l-lg "
        src={h.img}
        alt=""
        width={500}
        height={500}
      />
      <div className="flex flex-col justify-between p-4 leading-normal gap-5 ">
        <h5 className="mb-2 text-2xl font-bold tracking-tight text-lime-800 dark:text-white">
          {h.title}
        </h5>

        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
          {h.desc}
        </p>
        <div className='flex items-center justify-between  '>
                <div className='flex items-center border border-gray-200  shadow '>
                  <LiaRupeeSignSolid/>{h.price}/night
                </div>
                <div className='flex items-center border border-gray-200  shadow '>
                 <AiFillStar className='text-yellow-600'/>{" "}{h.rating}({h.review}K{" "}review)
                </div>
              </div>
        <button className="text-gray-900 bg-gradient-to-r from-teal-200 to-lime-200 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 focus:ring-4 focus:outline-none focus:ring-lime-200 dark:focus:ring-teal-700 font-medium rounded-lg text-sm px-5 py-2.5   mb-2 w-96 mx-auto">
          Reserve for Tonight
        </button>
      </div>
    </div>
        
      ))}
    </div>

    </>
  ) ; 
}


export default page
