"use client";

import React from "react";
import Link from "next/link";
import { FaChevronRight  } from "react-icons/fa6";
import { LuFacebook } from "react-icons/lu";
import { FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaGoogle } from "react-icons/fa";


function Footer() {
  return (
    <footer
      className="w-full min-h-[500px] mt-20 bg-gray-800 text-white flex  items-center justify-center p-4 bg-cover bg-no-repeat bg-center"
      style={{ backgroundImage: "url('/footBg.png')" }}
    >
      <div className="container h-full ">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

          <div className="flex flex-col justify-start items-center   space-y-7 py-20  h-[450px]">
            <h3 className="text-2xl font-bold italic text-blue-800">
              Clover Leaf <span className="text-[#ff0000]">Motors</span>
            </h3>

            <p className="text-xl">
              Zimbabwe leading <br /> automotive dealer
            </p>

            <div className="socialMedia flex space-x-2.5 text-white text-2xl">
                  <FaGoogle />
                  <BsTwitterX />
                  <FaInstagram />
                  <LuFacebook />

            </div>
          </div>

          {/* pages links */}
          <div className="text-white flex flex-col justify-start  items-center space-y-7 py-20 ">
            <h3 className="text-2xl font-bold ">Other Pages</h3>

            <div className="pagesLinks">
              <Link
                href="/"
                className="text-lg flex  hover:text-[#ff0000] items-center space-x-3.5 "
              >
                <FaChevronRight  />
                Home
              </Link>
              <Link
                href="/abour-us"
                className="text-lg flex  hover:text-[#ff0000] items-center space-x-3.5"
              >
                
                <FaChevronRight  />
                about us
              </Link>
              <Link
                href="/services"
                className="text-lg flex  hover:text-[#ff0000] items-center space-x-3.5"
              >
                
                <FaChevronRight  />
                Services
              </Link>
              <Link
                href="/showroom"
                className="text-lg flex  hover:text-[#ff0000] items-center space-x-3.5"
              >
                
                <FaChevronRight  />
                Showroom
              </Link>
              <Link
                href="/configurate"
                className="text-lg flex  hover:text-[#ff0000] items-center space-x-3.5"
              >
                
                <FaChevronRight  />
                Configuration
              </Link>
              <Link
                href="/blogs"
                className="text-lg flex  hover:text-[#ff0000] items-center space-x-3.5"
              >
                
                <FaChevronRight  />
                Blogs
              </Link>
            </div>
          </div>


          {/* quick Links */}
          <div className="text-white flex flex-col justify-start  items-center space-y-7 py-20 ">
            <h3 className="text-2xl font-bold ">Other Pages</h3>

            <div className="pagesLinks">
              <Link
                href="/"
                className="text-lg flex space-x-2.5 hover:text-[#ff0000] items-center"
              >
                <FaChevronRight  />
                Finance Options
              </Link>
              <Link
                href="/abour-us"
                className="text-lg flex space-x-2.5 hover:text-[#ff0000] items-center"
              >
                
                <FaChevronRight  />
                Contact Us
              </Link>
              <Link
                href="/services"
                className="text-lg flex space-x-2.5 hover:text-[#ff0000] items-center"
              >
                
                <FaChevronRight  />
                Book a Test Drive
              </Link>
              <Link
                href="/showroom"
                className="text-lg flex space-x-2.5 hover:text-[#ff0000] items-center"
              >
                
                <FaChevronRight  />
                FAQ
              </Link>
              <Link
                href="/configurate"
                className="text-lg flex space-x-2.5 hover:text-[#ff0000] items-center"
              >
                
                <FaChevronRight  />
                News
              </Link>
            </div>
          </div>
              {/* Newsletter CTA */}
          <div className="text-white flex flex-col justify-start  items-center space-y-7 py-20">

            <h3 className="text-2xl font-bold ">Newsletter</h3>

            <p className="text-lg font-semibold">
              Subscribe to our newsletter.
            </p>

            <form className="flex flex-col space-y-4 w-full max-w-md">
              <input
                type="email"
                placeholder=" email"
                className="px-4 py-2 rounded bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#ff0000]"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-[#ff0000] cursor-pointer text-white font-bold rounded hover:bg-red-600 transition duration-300"
              >
                Subscribe
              </button>
            </form>


          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
