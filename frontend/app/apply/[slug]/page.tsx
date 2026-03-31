"use client"

import { useState } from "react"

export default function ApplyPage(
 { params }: { params:{ slug:string } }
){

 const [form,setForm] = useState({

  name:"",
  email:"",
  phone:"",
  college:"",
  resume:""

 })

 function handleChange(e:any){

  setForm({
   ...form,
   [e.target.name]: e.target.value
  })

 }


 async function submitForm(){

  await fetch(
   "http://localhost:5000/api/apply",
   {
    method:"POST",

    headers:{
     "Content-Type":"application/json"
    },

    body: JSON.stringify({

     ...form,
     internship: params.slug

    })

   }
  )

  alert("Application submitted")

 }

 return(

  <div className="p-10 max-w-xl">

   <h1 className="text-2xl font-bold mb-6">

    Apply for {params.slug}

   </h1>


   <input
    name="name"
    placeholder="Name"
    onChange={handleChange}
    className="border p-2 mb-3 w-full"
   />



   <input
    name="email"
    placeholder="Email"
    onChange={handleChange}
    className="border p-2 mb-3 w-full"
   />


   <input
    name="phone"
    placeholder="Phone"
    onChange={handleChange}
    className="border p-2 mb-3 w-full"
   />


   <input
    name="college"
    placeholder="College"
    onChange={handleChange}
    className="border p-2 mb-3 w-full"
   />


   <input
    name="resume"
    placeholder="Resume link (drive)"
    onChange={handleChange}
    className="border p-2 mb-3 w-full"
   />


   <button
    onClick={submitForm}
    className="bg-black text-white px-4 py-2"
   >

    Submit

   </button>

  </div>

 )

}