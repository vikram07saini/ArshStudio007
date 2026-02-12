"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";
import herosectionmain from "../../../public/Images/herosectionmain.jpg";
import herosectionmain2 from "../../../public/Images/herosectionmain2.jpg";
import { GrFormNextLink } from "react-icons/gr";
import { FaLongArrowAltRight } from "react-icons/fa";
import { FaLongArrowAltLeft } from "react-icons/fa";

const HeroSection1 = () => {
  const slides = [
    {
      image: herosectionmain2,
      title: "Capture Your Moments.",
      description: "Professional Photography Services for Every Occasion",
      btn: "Book Now",
    },
    {
      image: herosectionmain,
      title: "Freeze Time With Us.",
      description: "Creating Timeless Memories Through The Lens",
      btn: "Book Now",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-screen relative overflow-hidden">
      <Image
        src={slides[currentIndex].image}
        alt="Hero Slide"
        fill
        className="object-cover transition-all duration-700 ease-in-out"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/20 md:bg-transparent"></div>
      
      <div className="absolute inset-0 flex flex-col justify-center items-start px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-12 md:pt-16 lg:pt-20 xl:pt-50 text-white transition-all duration-700">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-2 sm:mb-3 drop-shadow-xl bg-gradient-to-r from-purple-500 to-yellow-400 bg-clip-text text-transparent max-w-4xl">
          {slides[currentIndex].title}
        </h1>
        <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl mb-4 sm:mb-5 drop-shadow-lg max-w-2xl">
          {slides[currentIndex].description}
        </h3>
        <Link href="/Booking">
          <button className="px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 underline text-lg sm:text-xl md:text-2xl animate-bounce rounded-lg font-semibold text-yellow-400 hover:text-yellow-300 transition-colors duration-300">
            {slides[currentIndex].btn}
            <GrFormNextLink className="inline ml-1 sm:ml-2 text-3xl sm:text-4xl md:text-5xl text-yellow-400" />
          </button>
        </Link>
      </div>
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 md:hidden">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full ${
              index === currentIndex ? 'bg-yellow-400' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      <button
        onClick={() => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/30 text-white p-2 rounded-full md:hidden"
        aria-label="Previous slide"
      >
        <FaLongArrowAltLeft />
      </button>
      <button
        onClick={() => setCurrentIndex((prev) => (prev + 1) % slides.length)}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/30 text-white p-2 rounded-full md:hidden"
        aria-label="Next slide"
      >
     <FaLongArrowAltRight />
      </button>
    </div>
  );
};

export default HeroSection1;