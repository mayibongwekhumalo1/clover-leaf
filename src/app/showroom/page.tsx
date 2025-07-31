import React from 'react'
import Link from "next/link";


export default function Showroom() {

   


  return (
    <main>
    
      {/* banner */}
      <section className='bg-white mt-[10vh] h-[90vh] flex justify-center item-center '>


        <div className="container  border-2">
          <h3  className='text-black text-2xl md:text-5xl font-bold mt-10'>Showroom</h3>

          {/* content */}

          <div className="relative left-0 top-0  text-center">
              <h1 className='text-8xl font-semibold  text-gray-400'>
                MAZDA <br /> <span className="font-extrabold text-9xl"> CX5</span>
              </h1>

              <div className="the-car absolute" >
          
              </div>
          </div>

        </div>
       
      
      </section>









    </main>
  )
}

