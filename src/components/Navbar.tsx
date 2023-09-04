"use client";

import React, { useState } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import Link from "next/link";

const Navbar = () => {
  const menuItems = [
    {
      name: "Home",
      href: "/home",
    },
    {
      name: "Deals",
      href: "/deals",
    },
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <>
      <div className="relative w-full bg-slate-600 ">
        <div className=" flex  items-center justify-between px-4 p-2 sm:px-6 lg:px-8 fixed bg-color-p w-full z-10 text-color-s">
          <div className="inline-flex items-center space-x-2 ">
            <Link href ={"/home"}>

            <span className="font-bold text-lg hover:text-color-w"> YatraSafar</span>
            </Link>
          </div>
          <div className="hidden grow items-start lg:flex">
            <ul className="ml-12 inline-flex space-x-8">
              {menuItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-lg font-semibold  hover:text-color-w"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden lg:block">
            <Link href={"/signup"}>
              <button
                type="button"
                className="text-gray-900 bg-gradient-to-r from-teal-200 to-lime-200 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 focus:ring-4 focus:outline-none focus:ring-lime-200 dark:focus:ring-teal-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2"
              >
                SIGNUP/LOGIN
              </button>
            </Link>
          </div>
          <div className="lg:hidden">
            <AiOutlineMenu
              onClick={toggleMenu}
              className="h-6 w-6 cursor-pointer "
            />
          </div>
          {isMenuOpen && (
            <div className="absolute right-0  top-0 z-50 origin-top-right transform p-2 transition lg:hidden bg-color-p">
              <div className="divide-y-2 divide-gray-50 rounded-lg  shadow-lg ring-1 ring-black ring-opacity-5">
                <div className="px-5 pb-6 pt-5">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center space-x-2">
                      <span className="font-bold text-lg"> YatraSafar</span>
                    </div>
                    <div className="-mr-2">
                      <button
                        type="button"
                        onClick={toggleMenu}
                        className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                      >
                        <span className="sr-only ">Close menu</span>
                        <AiOutlineClose
                          className="h-6 w-6"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                  <div className="mt-6">
                    <nav className="grid gap-y-4">
                      {menuItems.map((item) => (
                        <a
                          key={item.name}
                          href={item.href}
                          className="-m-3 flex items-center rounded-md p-3 text-lg font-semibold hover:bg-color-btn"
                        >
                          <span className="ml-3 text-base font-medium ">
                            {item.name}
                          </span>
                        </a>
                      ))}
                    </nav>
                  </div>
                  <Link href={"/signup"}>
                    <button
                      type="button"
                      className="text-gray-900 bg-gradient-to-r from-teal-200 to-lime-200 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 focus:ring-4 focus:outline-none focus:ring-lime-200 dark:focus:ring-teal-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 my-4"
                    >
                      SIGNUP/LOGIN
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
