"use client";

import React, { useState } from "react";
import { BsPersonCircle } from "react-icons/bs";
import { AiOutlineMail } from "react-icons/ai";
import { BiSolidLockAlt } from "react-icons/bi";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Signup() {
  const router = useRouter();
  const [user, setUser] = useState({
    email: "",
    password: "",
    username: "",
  });

  const onSignup = async () => {
    try {
      const response = await axios.post("/api/users/signup", user);
      console.log("signUp success", response.data);
      router.push("/login");
    } catch (error: any) {
      console.log("signUp failed", error.message);
    }
  };
  return (
    <>
      <section className="p-2 bg-[url('../../public/images/sl.png')] bg-cover bg-center text-cyan-100 md:min-h-screen">
        <div className="flex items-center justify-center  px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <div className="xl:mx-auto xl:w-full xl:max-w-sm 2xl:max-w-md">
            <div className="mb-2"></div>
            <h2 className="text-2xl font-bold leading-tight text-cyan-100">
              Sign up to create account
            </h2>
            <p className="mt-2 text-base text-cyan-100">
              Already have an account?{" "}
              <Link
                href={"/login"}
                className="font-medium text-cyan-200 transition-all duration-200 hover:underline"
              >
                Sign In
              </Link>
            </p>
            <div className="mt-8">
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="username"
                    className="text-base font-medium text-cyan-200"
                  >
                    {" "}
                    User Name{" "}
                  </label>

                  <div className="relative mt-2 ">
                    <div className="absolute inset-y-0 left-0 flex  items-center p-1 pointer-events-none">
                      <BsPersonCircle className="w-4 h-4 text-cyan-100 dark:text-cyan-100" />
                    </div>

                    <input
                      className="flex text-cyan-200  h-10 w-full rounded-md border border-gray-300 bg-transparent px-6 py-2 text-sm placeholder:text-cyan-100 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 "
                      type="text"
                      value={user.username}
                      onChange={(e) =>
                        setUser({ ...user, username: e.target.value })
                      }
                      placeholder="username"
                    ></input>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="text-base font-medium text-cyan-200"
                  >
                    {" "}
                    Email address{" "}
                  </label>
                  <div className="mt-2 relative">
                    <div className="absolute inset-y-0 left-0 flex items-center p-1 pointer-events-none">
                      <AiOutlineMail className="w-4 h-4 text-cyan-100 dark:text-cyan-100" />
                    </div>
                    <input
                      className="flex text-cyan-200 h-10 w-full rounded-md border border-gray-300 bg-transparent px-6 py-2 text-sm placeholder:text-cyan-100 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
                      type="email"
                      placeholder="Email"
                      value={user.email}
                      onChange={(e) =>
                        setUser({ ...user, email: e.target.value })
                      }
                    ></input>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="text-base font-medium text-cyan-200"
                    >
                      {" "}
                      Password{" "}
                    </label>
                  </div>
                  <div className="mt-2 relative">
                    <div className="absolute inset-y-0 left-0 flex items-center p-1 pointer-events-none">
                      <BiSolidLockAlt className="w-4 h-4 text-cyan-100 dark:text-cyan-100" />
                    </div>
                    <input
                      className="flex text-cyan-200 h-10 w-full rounded-md border border-gray-300 bg-transparent px-6 py-2 text-sm placeholder:text-cyan-100 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
                      type="password"
                      placeholder="Password"
                      value={user.password}
                      onChange={(e) =>
                        setUser({ ...user, password: e.target.value })
                      }
                    ></input>
                  </div>
                </div>
                <div>
                  <button
                    type="button"
                    className="flex  text-gray-900 bg-gradient-to-r from-teal-200 to-lime-200 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 focus:ring-4 focus:outline-none focus:ring-lime-200 dark:focus:ring-teal-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2"
                    onClick={onSignup}
                  >
                    Create Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
