"use client";

import Image from "next/image";

export default function About() {
  return (
    <>
      <a
        href="#"
        className="flex flex-col  items-center bg-slate-200  border border-gray-200 rounded-lg shadow md:flex-row  hover:bg-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700 p-2"
      >
        <Image
          className="object-cover w-full rounded-t-lg h-1/2 md:h-auto  md:rounded-sm md:rounded-l-lg "
          src="/images/RF.jpg"
          alt=""
          width={500}
          height={500}
        />
        <div className="flex flex-col justify-between p-4 leading-normal">
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-lime-800 dark:text-white">
            ABOUT DELHI
          </h5>

          <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
            Delhi, the capital city of India, is a captivating blend of ancient
            history, rich cultural heritage, and modern urban development.
            Spanning across millennia, this bustling metropolis has witnessed
            the rise and fall of numerous empires, each leaving behind a
            remarkable legacy. As visitors wander through the city bustling
            streets, they are greeted with an intoxicating mix of sights,
            sounds, and flavors that reflect its diverse and dynamic character.
          </p>

          <button className="text-gray-900 bg-gradient-to-r from-teal-200 to-lime-200 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 focus:ring-4 focus:outline-none focus:ring-lime-200 dark:focus:ring-teal-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2 w-40">
            Read More{" "}
          </button>
        </div>
      </a>
    </>
  );
}
