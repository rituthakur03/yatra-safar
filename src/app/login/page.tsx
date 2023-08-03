"use client";

import React, { useState } from "react";
import { AiOutlineMail } from "react-icons/ai";
import { BiSolidLockAlt } from "react-icons/bi";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const router = useRouter();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const onLogin = async () => {
    try {
      const response = await axios.post("api/users/login", user);
      console.log("Login Success", response.data);
      router.push("/home");
    } catch (error: any) {
      console.log("Login failed", error.message);
    }
  };
  return (
    <>
      <div
        className="flex flex-col m-auto items-center "
        style={{ backgroundColor: "rgb(213 239 149)" }}
      >
        <h5 className="mb-2 text-2xl font-bold tracking-tight text-lime-800 dark:text-white">
          LOGIN
        </h5>

        <label
          htmlFor="email"
          className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
        ></label>
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
            <AiOutlineMail className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </div>

          <input
            type="email"
            value={user.email}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            placeholder="email"
          />
        </div>

        <label
          htmlFor="password"
          className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
        ></label>
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
            <BiSolidLockAlt className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </div>
          <input
            type="password"
            value={user.password}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            placeholder="password"
          />
        </div>
        <button
          onClick={onLogin}
          className="text-gray-900 bg-gradient-to-r from-teal-200 to-lime-200 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 focus:ring-4 focus:outline-none focus:ring-lime-200 dark:focus:ring-teal-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2"
        >
          Login
        </button>

        <Link
          href={"/signup"}
          className="mb-2 text-1xl font-bold tracking-tight text-lime-800 dark:text-white"
        >
          Do not you have account ? Sign Up
        </Link>
      </div>
    </>
  );
}
