"use client";



import React from 'react';
import Link from "next/link";
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { FaRegArrowAltCircleLeft } from "react-icons/fa"; 

// Dynamic import of react-slick
const Slider = dynamic(() => import('react-slick'), {
  ssr: false,
  loading: () => <p>Loading...</p>
});

// Import your car details
import { carDetails } from '@/components/Data';

// Import slick carousel CSS files
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Custom Arrow Components
function NextArrow(props) {

  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} before:content-none`}
      style={{
        ...style,
        display: "block",
        right: "10px",
        zIndex: 1,
      }}
      onClick={onClick}
    >
      
        


        <FaRegArrowAltCircleRight className="text-gray-600" size={24} />
      
      
    </div>
  );
}

function PrevArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} before:content-none text-2xl`}
      style={{
        ...style,
        display: "block",
        left: "8px",
        zIndex: 1,
      }}
      onClick={onClick}
    >

        <FaRegArrowAltCircleLeft className="text-gray-600 text-3xl" size={24} />
     
    </div>
  );
}



export default function Showroom() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    nextArrow: <NextArrow  />,
    prevArrow: <PrevArrow />,
  };

  return (
    <main className='overflow-x-hidden'>
      {/* Carousel Section */}
      <section className='bg-white mt-[10vh] h-auto   py-10 flex justify-center items-center px-4 sm:px-10 lg:px-20'>
        <div className="container w-full max-w-7xl">
           <h3 className='relative top-15 left-0 right-0 text-center md:text-left md:top-10 md:left-6 text-black text-2xl md:text-5xl font-bold z-30'>
                  Showroom
                </h3>
          <Slider {...settings} className="showroom-slider">
            {carDetails.map((car, index) => (
            <div key={index} className="relative top-20 md:top-70 lg:top-25 h-[60vh] sm:h-70vh] md:h-[80vh] lg:h-[110vh]">
                
               

                {/* Background Text */}
                <div className="absolute  top-10  lg:-top-15 left-0   w-full text-center z-0   ">
                  <h1 className='text-5xl sm:text-6xl md:text-8xl font-semibold text-[#bdc1ca]'>
                    {car.brand.toUpperCase()} <br /> 
                    <span className="font-bold text-6xl sm:text-8xl md:text-[10rem] text-[#00000085]">
                      {car.model.toUpperCase()}
                    </span>
                  </h1>
                </div>
                
                {/* Car Image */}
                <div className="relative top-30  lg:40 w-full flex justify-center items-center z-10 overflow-y-hidden">
                  <div className="w-full max-w-4xl px-4">
                    <Image
                      src={car.image}
                      alt={`${car.brand} ${car.model}`}
                      width={900}
                      height={300}
                      className="object-contain w-full h-full"
                      priority={index === 0} 
                    />
                  </div>
                </div>
              </div>
            ))}
          </Slider>

          {/* Buttons */}
          <div className="mt-10 md:mt-10 flex flex-col sm:flex-row justify-center items-center gap-4 z-20">
            <Link href='/' 
              className="px-6 py-3 w-full sm:w-[200px] bg-white text-black border-2 font-bold cursor-pointer hover:bg-blue-700 hover:text-white transition duration-300 text-center"
            >
              View Details
            </Link>
            <Link href='/'
              className="px-6 py-3 w-full sm:w-[200px] bg-[#112c8f] text-white font-bold cursor-pointer hover:bg-blue-700 hover:text-white transition duration-300 text-center"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>



      {/* car filter section */}

      <section className="bg-[#f7f7f7] py-10 md:py-20 ">

            {/* filters */}
            
            <div className="container mx-auto p-4 md:p-10">
            
            </div>
        
        <div className="container mx-auto px-4 sm:px-10 lg:px-20">
          <h2 className="text-3xl md:text-4xl font-bold text-start mb-8">Most Searched Vehicles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {carDetails.map((car, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                <Image
                  src={car.image}
                  alt={`${car.brand} ${car.model}`}
                  width={300}
                  height={200}
                  className="w-full h-auto object-cover rounded-t-lg"
                />
                <h3 className="text-xl font-semibold mt-4">{car.brand} {car.model}</h3>
                <p className="text-gray-600 mt-2">{car.brand}</p>
                <Link href={`/cars/${car.id}`} className="text-blue-600 hover:underline mt-4 inline-block">
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </div>

      </section>
















    </main>
  );
}