"use client";
import { BiSolidMap } from "react-icons/bi";
import { AiOutlineMail } from "react-icons/ai";
import { IoMdCall } from "react-icons/Io";

export default function Footer() {
  return (
    <>
      <footer className=" dark:bg-gray-900" style={{backgroundColor: "#e5eb85" }}>
        <div className="mx-auto w-full max-w-screen-xl">
          <div className="grid grid-cols-2 gap-8 px-4 py-6 lg:py-8 md:grid-cols-4">
            <div>
              <h2 className="mb-6 text-sm font-semibold text-slate-900  dark:text-white">
                QUICK LINKS
              </h2>
              <ul className="text-slate-800 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <a href="#" className=" hover:underline">
                    Distance Chart
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Weather Update
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Currency Converter
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Airlines Timetable
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-slate-900  dark:text-white">
                TRIP PLAN
              </h2>
              <ul className="text-slate-800 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Visa
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Wellness and Spas
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Best Time to Visit
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Indian Tourist Destinations
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-slate-900 uppercase dark:text-white">
                CONTACT INFO
              </h2>
              <ul className="text-slate-800 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    <BiSolidMap /> 18-A, D.D.A.SCO Complex Defence Colony, New
                    Delhi-24{" "}
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    <IoMdCall /> +91-11-23365358 , 23363607
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    <AiOutlineMail />
                    yatrasafar@gmail.com
                  </a>
                </li>
              </ul>
            </div>
           
          </div>
         
            <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
              <span className="text-sm text-slate-900 sm:text-center dark:text-gray-400">
                CopyRight © 2023 . All Rights Reserved.
              </span>
            </div>
         
        </div>
      </footer>
    </>
  );
}
