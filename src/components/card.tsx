"use client" 

import React from 'react';
import Image from 'next/image';
import {MostPopular} from '@/data/data' ; 
import { Swiper, SwiperSlide } from 'swiper/react';


import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


import { Autoplay, Pagination, Navigation } from 'swiper/modules';

export default function Card() {
  return (
    <>
  <div className='flex flex-col  p-3 mt-2'>
  <h5 className="mb-2 text-2xl font-bold tracking-tight text-yellow-600 dark:text-white">
           MOST POPULAR PLACES
          </h5>
    
    <div>

      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
      >
        {MostPopular.map((mp)=>(

        <SwiperSlide key={mp.id} >
        <Image
          className="object-cover w-full rounded-t-lg h-1/2 md:h-auto  md:rounded-md md:rounded-l-lg md:w-1/2  "
          src= {mp.img}
          alt=""
          width={500}
          height={500}
        />

            
        </SwiperSlide>
        ))}
        
      </Swiper>
    </div>

    
  </div>
    </>
  );
}
