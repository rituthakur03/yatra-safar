"use client"

import React  from "react"
import axios from "axios"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function login(){
    const [user , setUser] = React.useState({
  email : "" , 
  password : "" , 
    })

    const onLogin = async () => {
        
    }
    return(
        <>
         <h1>Login </h1>
        
         <label htmlFor="email"></label>
         <input type="email" value={user.email}
         className="text-black bg-white"
         onChange={(e)=>setUser({...user , email : e.target.value})}
         placeholder="email"
         />

         <label htmlFor="password"></label>
         <input type="password" value={user.password}
         className="text-black"
         onChange={(e)=>setUser({...user , password : e.target.value})}
         placeholder="password"
         />
         <button  onClick={onLogin}
         >Login</button>

         <Link href={"/signup"}>Sign Up</Link>
        </>
    )
}

