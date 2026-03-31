async function getData(){

 const res = await fetch(

  "http://localhost:5000/api/apply",

  { cache:"no-store" }

 )

 return res.json()

}


export default async function AdminPage(){

 const data = await getData()

 return(

  <div className="p-10">

   <h1 className="text-2xl font-bold mb-6">

    Applications

   </h1>


   {data.map((item:any,i:number)=>(

    <div
     key={i}
     className="border p-4 mb-4"
    >

     <p>Name: {item.name}</p>

     <p>Email: {item.email}</p>

     <p>Phone: {item.phone}</p>

     <p>College: {item.college}</p>

     <p>Internship: {item.internship}</p>

     <a
      href={item.resume}
      className="text-blue-600"
     >

      Resume

     </a>

    </div>

   ))}

  </div>

 )

}