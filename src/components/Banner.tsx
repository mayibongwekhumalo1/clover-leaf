

import Link from 'next/link';
import React from 'react'


type bannerProps={
    title: React.ReactNode
    subtitle: string
    path: string
    ctaText: string
    children: React.ReactNode
    



}


export default function Banner({title,subtitle,ctaText,children,path}:bannerProps) {




  return (
    <section className=' relative banner bg-amber-300 top-[10vh] left-0 w-full h-[90vh] md:h-[100vh] bg-cover bg-center bg-no-repeat'
    
    style={{ backgroundImage: "url('/bg.png')" }}
    
    >
        <div className='  p-10 lg:pl-10 flex-col items-center justify-center text-white h-full  bg-[#000000af] w-full space-y-3.5 md:flex-row md:space-x-2.5'>

            {children}

            <div className="text  my-10 md:max-w-200">
                <h1 className="text-2xl md:text-6xl font-bold my-7 ">{title}</h1>
                <p className=" text-xl md:text-2xl  md:w-[50%]">{subtitle}</p>
    
                
            </div>

              {/* CTA Button */}

             <Link href={path} className="mt- px-6 py-2 bg-white text-black font-bold  cursor-pointer hover:bg-blue-700 hover:text-white transition duration-300"> {ctaText}</Link>
        
        </div>
    </section>
  )
}

 