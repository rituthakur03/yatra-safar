"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function signup() {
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
      <h1>Sign up</h1>
      <label htmlFor="username"></label>
      <input
        type="text"
        value={user.username}
        className="text-black"
        onChange={(e) => setUser({ ...user, username: e.target.value })}
        placeholder="username"
      />
      <label htmlFor="email"></label>
      <input
        type="email"
        value={user.email}
        className="text-black bg-white"
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        placeholder="email"
      />

      <label htmlFor="password"></label>
      <input
        type="password"
        value={user.password}
        className="text-black"
        onChange={(e) => setUser({ ...user, password: e.target.value })}
        placeholder="password"
      />
      <button onClick={onSignup}>signup</button>

      <Link href={"/login"}>Login</Link>
    </>
  );
}
