"use client";
import { IoMenu } from "react-icons/io5";
import React, { useState } from 'react';
import Link from 'next/link';
import { FiX } from "react-icons/fi";
import { IoIosPhonePortrait } from "react-icons/io";

function Navbar() {
  const Navlinks = [
    { id: 1, name: "Showroom", path: "/showroom" },
    { id: 2, name: "Configurate", path: "/configurate" },
    { id: 3, name: "Services", path: "/services" },
    { id: 4, name: "Blogs", path: "/blogs" },
    { id: 5, name: "About Us", path: "/about-us" },
  ];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header>
      <nav className='w-full h-[10vh] bg-[#ffffffb7] fixed top-0 left-0 z-50 shadow-lg'>
        <div className="container mx-auto flex justify-between items-center h-full px-4">
          {/* Logo */}
          <div className="logo">
            <Link href='/' className='text-blue-800 font-extrabold text-xl'>
              Clover Leaf <span className="text-red-700">Motors</span>
            </Link>
          </div>

          {/* Desktop Navbar */}
          <div className="hidden lg:flex items-center">
            <ul className="flex space-x-6"> {/* Replaced mx-6 with space-x-6 */}
              {Navlinks.map((link) => (
                <li key={link.id} className="flex-shrink-0"> {/* Prevents squeezing */}
                  <Link
                    href={link.path}
                    className="text-gray-900 font-medium text-base md:text-lg whitespace-nowrap hover:text-red-600 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li className="ml-4 text-3xl text-blue-700">
                <Link href='/contact'><IoIosPhonePortrait /></Link>
              </li>
            </ul>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-3xl text-gray-800"
            >
              {mobileMenuOpen ? <FiX /> : <IoMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed top-[10vh] left-0 w-full bg-white shadow-lg z-40">
            <ul className="py-4">
              {Navlinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.path}
                    className="block py-3 px-6 text-gray-800 hover:bg-gray-100"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;