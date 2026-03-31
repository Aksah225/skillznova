"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function RegisterPage(){

 const router = useRouter()

 const [form,setForm] = useState({

  name:"",
  email:"",
  password:""

 })

 const [error,setError] = useState("")

 const handleSubmit = async(e:any)=>{

  e.preventDefault()

  try{

   const res = await fetch(
    "http://localhost:5000/api/auth/register",
   {

    method:"POST",

    headers:{
     "Content-Type":"application/json"
    },

    body:JSON.stringify(form)

   })

   const data = await res.json()

   if(!res.ok){

    setError(data.message)

    return
   }

   alert("Registered successfully")

   router.push("/login")

  }
  catch(err){

   setError("Server error")

  }

 }

 return(

  <div className="flex justify-center items-center h-screen">

   <form
    onSubmit={handleSubmit}
    className="border p-8 w-96 space-y-3 rounded"
   >

    <h1 className="text-2xl font-bold">
     Register
    </h1>

    {error && (
     <p className="text-red-500">
      {error}
     </p>
    )}

    <input

     type="text"

     placeholder="Name"

     className="border w-full p-2"

     value={form.name}

     onChange={(e)=>

      setForm({
       ...form,
       name:e.target.value
      })

     }

    />

    <input

     type="email"

     placeholder="Email"

     className="border w-full p-2"

     value={form.email}

     onChange={(e)=>

      setForm({
       ...form,
       email:e.target.value
      })

     }

    />

    <input

     type="password"

     placeholder="Password"

     className="border w-full p-2"

     value={form.password}

     onChange={(e)=>

      setForm({
       ...form,
       password:e.target.value
      })

     }

    />

    <button

     className="bg-black text-white w-full p-2"

    >
     Register

    </button>

   </form>

  </div>

 )
}