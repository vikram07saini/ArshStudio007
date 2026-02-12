import React from "react";
import Image from "next/image";
import SectionImg1 from "../../../public/Images/aboutimg1.jpg";
import SectionImg2 from "../../../public/Images/aboutimg2.jpg";
import { GoDotFill } from "react-icons/go";

const Section1 = () => {
  return (
    <>
      <div className="hidden lg:flex items-center justify-between gap-16">
        <div className="overflow-hidden rounded-2xl shadow-2xl">
          <Image
            src={SectionImg1}
            alt="about photography"
            className="object-cover transition-transform duration-700 hover:scale-105"
            width={790}
            height={300}
          />
        </div>
        <div className="w-[500px] bg-white/70 backdrop-blur-md p-8 rounded-2xl shadow-xl">
          <p className="font-bold text-xl leading-relaxed">
            Founded in 2008 by professional photographer, John Smith. We produce
            visual content from creative direction to post production.
          </p>

          <h1
            className="mt-6 mb-5 px-5 py-2 inline-block font-semibold text-black 
                         bg-gradient-to-r from-yellow-400 to-yellow-300 rounded-md"
          >
            WE ARE A TEAM OF PROFESSIONAL PHOTOGRAPHERS
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed">
            Far far away, behind the word mountains, far from the countries
            Vokalia and Consonantia, there live the blind texts. Separated they
            live in Bookmarksgrove right at the coast of the Semantics.
          </p>
        </div>
      </div>
      <div className="lg:hidden px-4">
        <div className="flex flex-col gap-8">
          <div className="relative h-72 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src={SectionImg1}
              alt="about photography"
              fill
              className="object-cover"
            />
          </div>

          <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg">
            <p className="font-bold text-lg">
              Founded in 2008 by professional photographer, John Smith.
            </p>

            <h1
              className="my-4 px-4 py-2 text-sm font-semibold text-center
                           bg-gradient-to-r from-yellow-400 to-yellow-300 rounded"
            >
              WE ARE A TEAM OF PROFESSIONAL PHOTOGRAPHERS
            </h1>

            <p className="text-gray-600 text-base">
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia.
            </p>
          </div>
        </div>
      </div>
      <div className="hidden lg:flex items-center justify-between gap-16 mt-20">
        <div className="w-[500px] bg-white/70 backdrop-blur-md p-8 rounded-2xl shadow-xl">
          <p className="font-bold text-2xl leading-relaxed">
            I have photographed weddings, street, and events across the UK,
            Europe, and Asia.
          </p>

          <h1
            className="mt-6 mb-4 px-6 py-2 inline-block font-bold
                         bg-gradient-to-r from-yellow-400 to-yellow-300 rounded-md"
          >
            WHY CHOOSE US
          </h1>

          <ul className="mt-5 space-y-3">
            {[
              "Professional in-house assistants",
              "Top Standard Studio",
              "High Technology equipments",
              "Best Location",
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-2 text-lg font-semibold"
              >
                <GoDotFill className="text-yellow-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-2xl shadow-2xl">
          <Image
            src={SectionImg2}
            alt="photoshoot info"
            className="object-cover transition-transform duration-700 hover:scale-105"
            width={795}
            height={500}
          />
        </div>
      </div>
      <div className="lg:hidden px-4 mt-16">
        <div className="flex flex-col gap-8">
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg">
            <p className="font-bold text-xl">
              I have photographed weddings, street, and events worldwide.
            </p>

            <h1
              className="my-4 px-4 py-2 text-sm font-bold text-center
                           bg-gradient-to-r from-yellow-400 to-yellow-300 rounded"
            >
              WHY CHOOSE US
            </h1>

            <ul className="space-y-3">
              {[
                "Professional in-house assistants",
                "Top Standard Studio",
                "High Technology equipments",
                "Best Location",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 font-semibold">
                  <GoDotFill className="text-yellow-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src={SectionImg2}
              alt="photoshoot info"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Section1;
