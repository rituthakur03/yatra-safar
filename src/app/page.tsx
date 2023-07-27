"use client"
import { useState } from "react"


export default function Home() {
  
   const [first , setFirst] = useState("Ritu") ; 
   const [last , setLast] = useState("Thakur") ; 
   const [email , setEmail] = useState("ritutec001@gmail") ; 
    function handlefirst(e : any){
      setFirst(e.target.value)
    }
    function handlelast(e : any){
      setLast(e.target.value)
    }
    function handleemail(e : any){
      setEmail(e.target.value)
    }

   
 
  return (
    <div>
      <input type="text" value={first} onChange={handlefirst} className="text-black"/>
      <input type="text" value={last} onChange={handlelast}/>
      <input type="text" value={email} onChange={handleemail}/>
    
   <p> Welcome ! {first} {last} and your email {email}</p>
     
    </div>
  )
}
