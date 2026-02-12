"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa6";
import { FaSquareXTwitter } from "react-icons/fa6";
import { IoCall } from "react-icons/io5";
import { HiMenu, HiX } from "react-icons/hi";
import Image from "next/image";
import logo from "../public/Images/asp.png";

const Navbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/About" },
    { name: "Studio Rate", href: "/StudioRate" },
    { name: "Gallery", href: "/Gallery" },
    { name: "Booking", href: "/Booking" },
  ];

  const socialLinks = [
    {
      icon: (
        <FaSquareInstagram className="transition-all duration-500 hover:rotate-[360deg]" />
      ),
      href: "",
    },
    {
      icon: (
        <FaFacebook className="transition-all duration-500 hover:rotate-[360deg]" />
      ),
      href: "",
    },
    {
      icon: (
        <FaSquareXTwitter className="transition-all duration-500 hover:rotate-[360deg]" />
      ),
      href: "",
    },
    {
      icon: (
        <IoCall className="transition-all duration-500 hover:rotate-[360deg]" />
      ),
      href: "",
    },
  ];

  return (
    <nav className="bg-black p-4 sticky top-0 z-50 shadow-2xl shadow-black">
      <div className="container mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <Link href="/">
              <Image src={logo} alt="logo" width={80} height={80} className="transition-all duration-500 hover:rotate-[360deg]" />
            </Link>
          </div>
 
          <div className="hidden lg:flex">
            <ul className="flex gap-6 xl:gap-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    className={`font-bold text-lg hover:text-yellow-400 transition-colors duration-300 ${
                      pathname === link.href ? "text-yellow-400" : "text-white"
                    }`}
                    href={link.href}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:flex">
            <ul className="flex gap-4 xl:gap-6">
              {socialLinks.map((social, index) => (
                <li key={index}>
                  <Link
                    className="text-xl text-white hover:text-yellow-400"
                    href={social.href}
                  >
                    {social.icon}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <button
            className="lg:hidden text-white text-2xl focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-gray-800">
            <div className="flex flex-col space-y-4">
              <ul className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      className={`font-bold text-lg block py-2 hover:text-yellow-400 transition-colors duration-300 ${
                        pathname === link.href
                          ? "text-yellow-400"
                          : "text-white"
                      }`}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-gray-800">
                <ul className="flex justify-center gap-6">
                  {socialLinks.map((social, index) => (
                    <li key={index}>
                      <Link
                        className="text-2xl text-white hover:text-yellow-400"
                        href={social.href}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {social.icon}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        <div className="hidden md:hidden lg:hidden mt-4 pt-4 border-t border-gray-800">
          <ul className="flex flex-wrap justify-center gap-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  className={`font-bold text-base hover:text-yellow-400 transition-colors duration-300 ${
                    pathname === link.href ? "text-yellow-400" : "text-white"
                  }`}
                  href={link.href}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden md:flex lg:hidden mt-4 pt-4 border-t border-gray-800">
          <ul className="flex justify-center gap-6">
            {socialLinks.map((social, index) => (
              <li key={index}>
                <Link
                  className="text-xl text-white hover:text-yellow-400"
                  href={social.href}
                >
                  {social.icon}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
