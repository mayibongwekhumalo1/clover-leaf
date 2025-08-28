"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { FaRegArrowAltCircleLeft } from "react-icons/fa";
import { MostSearchedVehicles } from "@/components/Data";
import { IoLocationOutline } from "react-icons/io5";
import { BsFuelPump } from "react-icons/bs";
import { IoMdSpeedometer } from "react-icons/io";
import { GiGearStickPattern } from "react-icons/gi";
import { FaHeart } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";

// Dynamic import of react-slick
const Slider = dynamic(() => import("react-slick"), {
  ssr: false,
  loading: () => <p>Loading...</p>,
});

// Import your car details
import { carDetails } from "@/components/Data";

// Import slick carousel CSS files
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface ArrowProps {
  className?: string;
  style?: React.CSSProperties;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

// Custom Arrow Components
function NextArrow(props: ArrowProps) {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className || ""} before:content-none`}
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

function PrevArrow(props: ArrowProps) {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className || ""} before:content-none text-2xl`}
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
  // State for filters
  const [makeFilter, setMakeFilter] = useState<string>("all");
  const [modelFilter, setModelFilter] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([600, 16000]);
  const [filteredVehicles, setFilteredVehicles] =
    useState(MostSearchedVehicles);

  const uniqueMakes = Array.from(
    new Set(MostSearchedVehicles.map((car) => car.make))
  );
  const uniqueModels = Array.from(
    new Set(MostSearchedVehicles.map((car) => car.model))
  );

  //  filters whenever they change

  useEffect(() => {
    const filtered = MostSearchedVehicles.filter((vehicle) => {
      const matchesMake = makeFilter === "all" || vehicle.make === makeFilter;
      const matchesModel =
        modelFilter === "all" || vehicle.model === modelFilter;
      const vehiclePrice = parseFloat(vehicle.prize.replace(/,/g, ""));
      const matchesPrice =
        vehiclePrice >= priceRange[0] && vehiclePrice <= priceRange[1];

      return matchesMake && matchesModel && matchesPrice;
    });
    setFilteredVehicles(filtered);
  }, [makeFilter, modelFilter, priceRange]);

  // Slider settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  // Handle price range change
  const handlePriceChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const newValue = parseInt(e.target.value);
    const newRange = [...priceRange] as [number, number];
    newRange[index] = newValue;
    setPriceRange(newRange);
  };

  return (
    <main className="overflow-x-hidden">
      {/* Carousel Section */}
      <section className="bg-white mt-[10vh] h-auto py-10 flex justify-center items-center px-4 sm:px-10 lg:px-20">
        <div className="container w-full max-w-7xl">
          <h3 className="relative top-15 left-0 right-0 text-center md:text-left md:top-10 md:left-6 text-black text-2xl md:text-5xl font-bold z-30">
            Showroom
          </h3>
          <Slider {...settings} className="showroom-slider">
            {carDetails.map((car, index) => (
              <div
                key={index}
                className="relative top-20 md:top-70 lg:top-25  h-[65vh] sm:h-70vh] md:h-[80vh] lg:h-[135vh]"
              >
                {/* Background Text */}
                <div className="absolute top-10 lg:-top-15 left-0 w-full text-center ">
                  <h1 className="text-5xl sm:text-6xl md:text-8xl font-semibold text-[#bdc1ca]">
                    {car.brand.toUpperCase()} <br />
                    <span className="font-bold text-6xl sm:text-8xl md:text-[10rem] text-[#00000085]">
                      {car.model.toUpperCase()}
                    </span>
                  </h1>
                </div>

                {/* Car Image */}
                <div className="relative top-30 lg:40 w-full flex justify-center items-center z-10 overflow-y-hidden">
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

                {/* Buttons */}
                <div className="  mt-30 h-auto md:mt-30 lg:mt-35 flex flex-col sm:flex-row justify-center items-center gap-4 z-20">
                  <Link
                    href="/"
                    className="px-6 py-3 w-full sm:w-[200px] bg-white text-black border-2 font-bold cursor-pointer hover:bg-blue-700 hover:text-white transition duration-300 text-center"
                  >
                    View Details
                  </Link>
                  <Link
                    href={`/showroom/${car.id}`}
                    className="px-6 py-3 w-full sm:w-[200px] bg-white text-black border-2 font-bold cursor-pointer hover:bg-blue-700 hover:text-white transition duration-300 text-center"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      {/* Car filter section */}
      <section className="bg-[#f7f7f7] py-10 md:py-20">
        {/* Filters */}
        <div className="container mx-auto p-4 md:p-10">
          <div className="hidden md:flex flex-col md:flex-row justify-between gap-6">
            {/* Dropdown filters */}
            <div className="dropdowns flex flex-col md:flex-row gap-4 w-full md:w-auto">
              <select
                name="Make"
                value={makeFilter}
                onChange={(e) => setMakeFilter(e.target.value)}
                className="w-full md:w-50 py-3 px-4 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Makes</option>
                {uniqueMakes.map((make, index) => (
                  <option key={index} value={make}>
                    {make}
                  </option>
                ))}
              </select>

              <select
                name="Model"
                value={modelFilter}
                onChange={(e) => setModelFilter(e.target.value)}
                className="w-full md:w-50 py-3 px-4 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Models</option>
                {uniqueModels.map((model, index) => (
                  <option key={index} value={model}>
                    {model}
                  </option>
                ))}
              </select>
            </div>

            {/* Price range slider */}
            <div className="w-full md:w-1/2 flex flex-col space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-700">
                  Price Range: ${priceRange[0]} - ${priceRange[1]}
                </span>
                <span className="text-gray-500 text-sm">
                  {filteredVehicles.length} cars found
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <input
                  type="range"
                  min="600"
                  max="16000"
                  value={priceRange[0]}
                  onChange={(e) => handlePriceChange(e, 0)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <input
                  type="range"
                  min="600"
                  max="16000"
                  value={priceRange[1]}
                  onChange={(e) => handlePriceChange(e, 1)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>

            {/* Submit button (search)  */}
            <button
              type="button"
              className="bg-red-600 text-white px-6 py-3 flex items-center justify-center h-full hover:bg-red-700 transition-colors"
            >
              <FaSearch className="mr-2" />
              {filteredVehicles.length} cars
            </button>
          </div>

          {/* Mobile filters */}
          <div className="md:hidden flex flex-col space-y-4 mt-4">
            <select
              name="Make"
              value={makeFilter}
              onChange={(e) => setMakeFilter(e.target.value)}
              className="w-full py-3 px-4 bg-white border border-gray-300 rounded-md shadow-sm"
            >
              <option value="all">All Makes</option>
              {uniqueMakes.map((make, index) => (
                <option key={index} value={make}>
                  {make}
                </option>
              ))}
            </select>

            <select
              name="Model"
              value={modelFilter}
              onChange={(e) => setModelFilter(e.target.value)}
              className="w-full py-3 px-4 bg-white border border-gray-300 rounded-md shadow-sm"
            >
              <option value="all">All Models</option>
              {uniqueModels.map((model, index) => (
                <option key={index} value={model}>
                  {model}
                </option>
              ))}
            </select>

            <div className="flex flex-col space-y-2">
              <span className="text-gray-700">
                Price: ${priceRange[0]} - ${priceRange[1]}
              </span>
              <input
                type="range"
                min="600"
                max="16000"
                value={priceRange[0]}
                onChange={(e) => handlePriceChange(e, 0)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <input
                type="range"
                min="600"
                max="16000"
                value={priceRange[1]}
                onChange={(e) => handlePriceChange(e, 1)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Vehicle listings */}
        <div className="container mx-auto px-4 sm:px-10 lg:px-20">
          <h2 className="text-3xl md:text-4xl font-bold text-start mb-8">
            Most Searched Vehicles
          </h2>

          {filteredVehicles.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-xl text-gray-500">
                No vehicles match your filters. Try adjusting your criteria.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filteredVehicles.map((car, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 group overflow-hidden"
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={car.URL}
                      alt={`${car.name} ${car.name}`}
                      width={300}
                      height={200}
                      className="w-full h-48 sm:h-56 object-cover rounded-t-lg group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-opacity-20 transition-all duration-300"></div>
                    <span className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 text-xs rounded">
                      {car.similar} Similar
                    </span>
                  </div>

                  <div className="details-container py-3 rounded-3xl bg-white w-full px-4 ">
                    <h3 className="text-xl font-semibold mt-2 group-hover:text-blue-600 transition-colors">
                      {car.name}
                    </h3>
                    <p className="text-red-500 font-bold">$ {car.prize}</p>
                    <p className="flex space-x-1.5 items-center text-gray-600">
                      <IoLocationOutline className="text-red-500 font-bold mr-2" />
                      {car.city}
                    </p>

                    <div className="spec-div flex justify-between w-full my-5">
                      <div className="flex items-center">
                        <BsFuelPump className="align-top text-2xl mr-2.5 text-red-400" />
                        <div className="flex flex-col">
                          <span className="text-[#bdc1ca] text-xs">
                            Fuel type
                          </span>
                          <span className="text-black text-sm">{car.fuel}</span>
                        </div>
                      </div>

                      <div className="flex items-center border-x-2 px-4 border-[#bdc1ca]">
                        <IoMdSpeedometer className="align-top text-2xl mr-2.5 text-red-400" />
                        <div className="flex flex-col">
                          <span className="text-[#bdc1ca] text-xs">
                            Mileage
                          </span>
                          <span className="text-black text-sm">
                            {car.milage}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <GiGearStickPattern className="align-top text-2xl mr-2.5 text-red-400" />
                        <div className="flex flex-col">
                          <span className="text-[#bdc1ca] text-xs">
                            Transmission
                          </span>
                          <span className="text-black text-sm">
                            {car.transition}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* CTA button */}
                    <div className="flex justify-between items-center my-4 pb-2">
                      <Link
                        href={`/showroom/${car.id}`}
                        className="text-black font-semibold hover:text-blue-600 transition-colors"
                      >
                        View Details
                      </Link>
                      <button className="text-gray-400 hover:text-red-500 transition-colors">
                        <FaHeart />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
