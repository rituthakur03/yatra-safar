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
    <div className='flex items-center justify-center flex-col bg-color-p   p-2 w-[100%]'>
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
      <div className="flex flex-col  items-center bg-color-p boxRating  md:flex-row   " key={h.id}>
      <Image
        className="object-cover  max-w-[400px] rounded-t-lg max-h-[350px]  md:rounded-sm md:rounded-l-lg "
        src={h.img}
        alt=""
        width={300}
        height={300}
      />
      <div className="flex flex-col justify-between p-4 leading-normal gap-2 ">
        <h5 className="text-2xl font-bold tracking-tight text-lime-800 dark:text-white p-4 m-auto">
          {h.title}
        </h5>

        <p className="m-auto font-normal text-xl text-gray-500 dark:text-gray-400 max-w-[320px] p-4 ">
          {h.desc}
        </p>
        <div className='flex items-center justify-between  '>
                <div className='flex items-center   boxRating'>
                  <LiaRupeeSignSolid/>{" "}{h.price}/night
                </div>
                <div className='flex items-center  boxRating'>
                 <AiFillStar className='text-yellow-600'/>{" "}{h.rating}({h.review}K{" "}review)
                </div>
              </div>
        <button className="text-gray-900 bg-gradient-to-r from-teal-200 to-lime-200 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 focus:ring-4 focus:outline-none focus:ring-lime-200 dark:focus:ring-teal-700 font-medium rounded-lg text-sm px-5 py-2.5   mb-2 max-w-[250px] mx-auto">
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
