import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MostSearchedVehicles } from "@/components/Data";

interface CarDetailsProps {
  params: {
    id: string;
  };
}

export default function CarDetailsPage({ params }: CarDetailsProps) {
  const car = MostSearchedVehicles.find(car => car.id === params.id);
  
  if (!car) {
    return notFound();
  }

  return (
    <div className="px-auto w-full mt-[10vh] mb-0">
      <div className="mx-auto w-full h-auto">
        <div className="relative flex flex-col h-[130vh]">
          <div className="model bg-black text-8xl text-[#666666] text-center h-[50%]">
            <h1 className="text-[4rem] md:text-[20rem] mb-3.5 font-bold">
              {car.make.toUpperCase()}
            </h1>

            <div className="text-sm md:text-lg text-white text-start absolute top-35 left-10">
              <h2 className="mb-5 font-bold text-2xl">{car.year} {car.model}</h2>
              <p className="text-[8px] md:text-lg">
                {car.description}
              </p>
              <div className="mt-4 text-sm">
                <p>Price: ${car.prize}</p>
                <p>Location: {car.city}</p>
                <p>Fuel: {car.fuel}</p>
                <p>Mileage: {car.milage}</p>
                <p>Transmission: {car.transition}</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-t from-[#000000ad] to-[#666666] h-[50%]">
   
          </div>

          <div className="absolute left-[10%] top-[15rem] md:top-50 w-[80%]">
            <Image
              src={car.imageUrl}
              alt={`${car.year} ${car.make} ${car.model}`}
              width={830}
              height={300}
              className="object-contain w-full h-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}