"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Banner from "@/components/Banner";
import Image from "next/image";
import { logoURL } from "@/components/Data";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 1,
    },
  },
};

export default function Home() {
  const [sectionRef, sectionInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [servicesRef, servicesInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const settings = {
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <main>
      <Banner
        title={
          <>
            Clover Leaf <span className="text-[#ff0000]">Motors</span> - Drive with Confidence
          </>
        }
        subtitle="Backed by genuine parts, expert service and trusted brands."
        ctaText="Explore"
        path="/showroom"
      >
        <div className="absolute -bottom-70 md:bottom-[0] lg:bottom-[10vh]  lg:left-[23vw] img h-[80%] w-[80%]  md:h-[70%] md:w-[80%] z-20">
          <Image
            src="/red-card.png"
            alt="Banner Image"
            width={1000}
            height={300}
            className="object-cover"
          />
        </div>
      </Banner>

      {/* Browse by Make Section  */}
      <motion.section
        ref={sectionRef}
        initial="hidden"
        animate={sectionInView ? "visible" : "hidden"}
        variants={containerVariants}
        className="relative top-30 min-h-[400px] py-10 px-4 md:px-20"
      >
        <div className="container text-center md:text-start">
          <motion.h2 variants={itemVariants} className="font-extrabold text-4xl mb-8">
            Browse by Make
          </motion.h2>
          <motion.div variants={itemVariants} className="slider-container px-4 py-8">
            <Slider {...settings}>
              {logoURL.map((item) => (
                <div key={item} className="px-2">
                  <div className="bg-transparent p-4 h-40 flex items-center justify-center">
                    <Image
                      src={item}
                      alt={`Logo ${item}`}
                      width={100}
                      height={100}
                      className="object-contain"
                    />
                  </div>
                </div>
              ))}
            </Slider>
          </motion.div>
        </div>
      </motion.section>

      {/* Our Services Section  */}
      <motion.section
        ref={servicesRef}
        initial="hidden"
        animate={servicesInView ? "visible" : "hidden"}
        variants={containerVariants}
        className=" mt-20 py-10 px-4 md:px-20"
      >
        <div className="container text-center">
         
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Service Cards  */}
            <motion.div
              variants={itemVariants}
              className="bg-white mb-16 p-6 flex flex-col justify-end items-start text-white shadow-md bg-cover bg-center bg-no-repeat h-[300px] md:h-[400px]"
              style={{ backgroundImage: "url('/service1.png')" }}
            >
              <h3 className="font-semibold text-3xl mb-4 px-6 py-2 bg-[#00000080]">
                Parts
              </h3>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-white p-6 flex flex-col justify-end items-start text-white shadow-md bg-cover bg-center bg-no-repeat h-[300px] md:h-[400px]"
              style={{ backgroundImage: "url('/services2.png')" }}
            >
              <h3 className="font-semibold text-3xl mb-4 px-6 py-2 bg-[#00000080]">
                Vehicle Service
              </h3>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-white p-6 flex flex-col justify-end items-start text-white shadow-md bg-cover bg-center bg-no-repeat h-[300px] md:h-[400px]"
              style={{ backgroundImage: "url('/images/home/services3.png')" }}
            >
              <h3 className="font-semibold text-3xl mb-4 px-4 py-2 bg-[#00000080]">
                Car Sale
              </h3>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Test drive*/}

      <motion.section
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="bg-gray-200 mb-20 py-10 px-4 md:px-20 flex items-center md:items-start justify-center h-[400px] md:h-[70vh] lg:h-[120vh] bg-cover bg-center bg-no-repeat"

        style={{ backgroundImage: "url('/bg3.png')" }}
      >


        <div className="container text-center md:text-start text-white h-full">

          <motion.h2 variants={itemVariants} className="font-extrabold text-4xl  md:ml-26 mb-8">
            Test Drive the <br /> car you Love
          </motion.h2>
          
          <div className="w-full  h-auto flex flex-col justify-center">

                <motion.div className="w-[80%] h-[70%] self-center">
              <Image src="/white car.png" alt="Test Drive" width={500} height={300} className=" w-full h-full object-cover object-center" />
          </motion.div>


          <Link href='/test' 
          
          className=" w-full mt-10 md:ml-30 px-6 py-2 md:w-[200px] bg-white text-black font-bold  cursor-pointer hover:bg-blue-700 hover:text-white transition duration-300"
          
          >Book A Test Drive
          
          </Link>

          </div>


          
        
         
        
        </div>



        </motion.section>

              {/* why us */}

        <motion.section
         initial="hidden"
        animate="visible"
        variants={containerVariants}

        className="w-full  md:h-[600px] flex flex-col justify-end items-start px-10 md:px-20 py-20 bg-center  md:bg-center-right bg- bg-no-repeat"
        
        style={{ backgroundImage: "url('/why us.png')" }}
        
        >
          <h1 className="my-15 bg-[#000000b7] px-6 py-2 text-1.5xl  lg:text-7xl text-white font-semibold">
            Why choose Clover <br /> Leaf Motors ??
          </h1>

          <Link href='/why'
          
          className="mt- px-6 py-2 w-full md:w-[150px] bg-white text-black font-bold  cursor-pointer hover:bg-blue-700 hover:text-white transition duration-300"
          >

              Explore

          </Link>
        </motion.section>


    </main>
  );
}