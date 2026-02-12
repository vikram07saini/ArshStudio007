"use client";
import React, { useEffect, useRef } from "react"; 
import Link from "next/link";
import {
  FaSquareInstagram,
  FaFacebook,
  FaSquareXTwitter,
} from "react-icons/fa6";
import {
  FaGooglePlus,
  FaLongArrowAltRight,
  FaLongArrowAltLeft,
  FaCamera,
} from "react-icons/fa";
import Image from "next/image";
import MenModel from "../../../public/Images/menModel.jpg";

const Section2 = () => {
  const paraRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target); 
        }
      },
      { threshold: 0.3 }
    );

    if (paraRef.current) observer.observe(paraRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="hidden lg:flex justify-around p-12 pb-20 max-w-[1400px] mx-auto">
        <div className="w-[400px] font-bold text-2xl">
          <p ref={paraRef} className="slide-left">
            Founded in 2008 by professional photographer, John Smith. We produce
            visual content service creative to post production.
          </p>

          <div className="pt-6">
            <div className="flex gap-6">
              <Link href=""><FaSquareInstagram className="text-2xl" /></Link>
              <Link href=""><FaFacebook className="text-2xl" /></Link>
              <Link href=""><FaGooglePlus className="text-2xl" /></Link>
              <Link href=""><FaSquareXTwitter className="text-2xl" /></Link>
            </div>
            <hr className="mt-5 border-yellow-500 border-2 w-full" />
          </div>
        </div>

        <div className="w-[400px] text-lg">
          <p className="text-gray-500">
            Far far away, behind the word mountains, far from the countries
            Vokalia and Consonantia, there live the blind texts. Separated they
            live in Bookmarksgrove right at the coast of the Semantics,
            <span className="font-bold text-gray-600">
              {" "}
              A large language ocean.
            </span>
            A small river named Duden flows by their place and supplies it with
            the necessary regelialia.
          </p>
        </div>

        <div className="w-[300px] text-lg">
          <p className="text-gray-500">
            Lorem Ipsum decided to leave for the far World of Grammar. The Big
            Oxmox advised her not to do so, because there were thousands of bad
            Commas, wild Question Marks and devious Semikoli...
          </p>
          <div className="mt-6">
            <Link className="font-bold hover:text-yellow-500" href="/About">
              Read More
            </Link>
          </div>
        </div>
      </div>
      <div className="lg:hidden flex flex-col p-6 md:p-8 gap-10 max-w-[900px] mx-auto">
        <div className="font-bold text-xl md:text-2xl">
          <p>
            Founded in 2008 by professional photographer, John Smith. We produce
            visual content service creative to post production.
          </p>

          <div className="mt-4">
            <div className="flex gap-4 md:gap-6 pt-4">
              <Link href=""><FaSquareInstagram className="text-xl md:text-2xl" /></Link>
              <Link href=""><FaFacebook className="text-xl md:text-2xl" /></Link>
              <Link href=""><FaGooglePlus className="text-xl md:text-2xl" /></Link>
              <Link href=""><FaSquareXTwitter className="text-xl md:text-2xl" /></Link>
            </div>
            <hr className="mt-4 border-yellow-500 border-2 w-full" />
          </div>
        </div>

        <p className="text-gray-500 text-base md:text-lg">
          Far far away, behind the word mountains, far from the countries
          Vokalia and Consonantia...
        </p>

        <p className="text-gray-500 text-base md:text-lg">
          Lorem Ipsum decided to leave for the far World of Grammar...
        </p>

        <Link className="font-bold hover:text-yellow-500" href="/About">
          Read More
        </Link>
      </div>
      <div className="hidden lg:block bg-yellow-400 relative py-20">
        <div className="max-w-[1400px] mx-auto px-10 relative">
          <h1 className="font-bold text-2xl inline-block rotate-[270deg] absolute left-0 top-[-76] animate-pulse">
            Our Services
          </h1>

          <FaLongArrowAltRight className="text-4xl animate-pulse absolute left-[55px] top-5 rotate-90" />

          <div className="flex justify-between items-center pt-10">
            <div className="relative w-full">
              <p className="text-8xl font-bold text-gray-200 blur-sm">
                PHOTO SHOOT
              </p>

              <div className="absolute top-20">
                <h1 className="text-5xl font-extrabold">PHOTOSHOOT SERVICES</h1>
                <h2 className="text-2xl mt-3">Modeling & Personal shootings</h2>

                <div className="flex gap-6 items-center mt-10 ml-30">
                  <FaCamera className="text-6xl" />
                  <p className="font-semibold w-3/4">
                    Far far away, behind the word mountains, far from the
                    countries Vokalia and Consonantia...
                  </p>
                </div>

                <div className="flex items-center justify-center gap-2 text-xl font-semibold mt-10">
                  <Link className="text-white hover:text-black" href="/About">
                    Learn More
                  </Link>
                  <FaLongArrowAltLeft className="text-white text-2xl" />
                </div>
              </div>
            </div>

            <Image
              src={MenModel}
              alt="men model"
              width={600}
              height={600}
              className="object-cover rounded-3xl"
            />
          </div>
        </div>
      </div>
      <div className="lg:hidden bg-yellow-400 py-12">
        <div className="text-center">
          <h1 className="font-bold text-2xl md:text-3xl animate-pulse">
            Our Services
          </h1>
          <FaLongArrowAltRight className="text-3xl md:text-4xl animate-pulse mx-auto mt-2" />
        </div>

        <div className="flex flex-col items-center px-4 md:px-6 mt-6">
          <p className="text-5xl font-bold text-yellow-500/30 blur-sm mb-6">
            PHOTO SHOOT
          </p>

          <div className="relative w-64 h-64 md:w-80 md:h-80 mb-6">
            <Image
              src={MenModel}
              alt="model"
              fill
              className="object-cover rounded-3xl"
            />
          </div>

          <h1 className="text-2xl md:text-4xl font-extrabold">
            PHOTOSHOOT SERVICES
          </h1>
          <h2 className="text-lg md:text-xl mt-2 mb-4">
            Modeling & Personal shootings
          </h2>

          <div className="flex flex-col md:flex-row gap-4 items-center">
            <FaCamera className="text-5xl" />
            <p className="font-semibold text-center md:text-left">
              Far far away, behind the word mountains...
            </p>
          </div>

          <div className="flex items-center gap-2 text-xl font-semibold mt-6">
            <Link href="/About" className="hover:text-black">
              Learn More
            </Link>
            <FaLongArrowAltLeft className="text-2xl" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Section2;
