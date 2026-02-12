import React from 'react'
import Link from 'next/link'
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { icon: <FaFacebookF />, href: "#", label: "Facebook" },
    { icon: <FaXTwitter />, href: "#", label: "Twitter" },
    { icon: <FaLinkedinIn />, href: "#", label: "LinkedIn" },
    { icon: <FaInstagram />, href: "#", label: "Instagram" },
  ];

  return (
    <footer className="bg-black text-gray-500">
      <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="text-center lg:text-left">
            <p className="text-sm sm:text-base">
              Copyright © {currentYear}, GoodLayers. All rights reserved
            </p>
            <p className="hidden md:block text-xs mt-2 text-gray-600">
              Professional photography studio services
            </p>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            {socialLinks.map((social, index) => (
              <Link
                key={index}
                href={social.href}
                className="text-gray-500 hover:text-white transition-colors duration-300"
                aria-label={social.label}
              >
                <span className="text-xl sm:text-2xl">
                  {social.icon}
                </span>
              </Link>
            ))}
          </div>
          <div className="hidden lg:flex items-center gap-6 text-sm">
            <Link href="/privacy" className="hover:text-white transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors duration-300">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors duration-300">
              Contact Us
            </Link>
          </div>
        </div>
        <div className="lg:hidden mt-6 pt-6 border-t border-gray-800">
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link href="/privacy" className="hover:text-white transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors duration-300">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors duration-300">
              Contact Us
            </Link>
          </div>
        </div>
        <div className="md:hidden mt-6 text-center text-xs text-gray-600">
          <p>Arsh Studio &copy; {currentYear}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;