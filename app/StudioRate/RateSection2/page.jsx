"use client";
import React, { useState } from "react";
import Link from "next/link";

const Page = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const studioRate = [
    {
      title: "STUDIO ONLY",
      subtitle: "NO EQUIPMENTS",
      rate: 60,
      highlight: false,
      points: [
        "❌ Full access to equipments",
        "❌ Technical assistant",
        "❌ In-house computer graphic",
        "❌ Extra Cameras",
      ],
    },
    {
      title: "STUDIO + EQUIPMENTS",
      subtitle: "POPULAR CHOICE",
      rate: 90,
      highlight: true,
      points: [
        "✔ Full access to equipments",
        "✔ Technical assistant",
        "❌ In-house computer graphic",
        "❌ Extra cameras",
      ],
    },
    {
      title: "ALL INCLUDED",
      subtitle: "PREMIUM PACKAGE",
      rate: 120,
      highlight: false,
      points: [
        "✔ Full access to equipments",
        "✔ Technical assistant",
        "✔ In-house computer graphic",
        "✔ Extra cameras",
      ],
    },
  ];

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev === studioRate.length - 1 ? 0 : prev + 1));
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev === 0 ? studioRate.length - 1 : prev - 1));

  return (
    <>
      <section className="hidden lg:flex justify-center gap-10 bg-black py-20">
        {studioRate.map((item, index) => (
          <div
            key={index}
            className={`w-[340px] rounded-2xl overflow-hidden border 
            ${
              item.highlight ? "border-yellow-400 scale-105" : "border-gray-700"
            }
            bg-white shadow-xl`}
          >
            <div className="bg-black text-center py-8">
              <h1 className="text-yellow-400 text-xl font-bold tracking-wide">
                {item.title}
              </h1>
              <p className="text-gray-300 text-sm mt-1">{item.subtitle}</p>
            </div>
            <div className="text-center py-6">
              <h1 className="text-5xl font-extrabold">
                <span className="text-xl font-light">$</span>
                {item.rate}
                <span className="text-xl font-light">/H</span>
              </h1>
            </div>
            <div className="px-8 py-6 space-y-3">
              {item.points.map((point, i) => (
                <p key={i} className="text-gray-600 border-b pb-2">
                  {point}
                </p>
              ))}
            </div>
            <div className="bg-black p-6 flex justify-center">
              <Link href="/Booking">
                <button className="bg-yellow-400 px-8 py-3 font-semibold rounded-lg hover:bg-yellow-300 transition">
                  BOOK NOW
                </button>
              </Link>
            </div>
          </div>
        ))}
      </section>
      <section className="lg:hidden bg-black py-16">
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {studioRate.map((item, index) => (
              <div key={index} className="w-full flex-shrink-0 px-4">
                <div className="rounded-2xl overflow-hidden bg-white shadow-xl">
                  <div className="bg-black text-center py-6">
                    <h1 className="text-yellow-400 text-lg font-bold">
                      {item.title}
                    </h1>
                    <p className="text-gray-300 text-xs">{item.subtitle}</p>
                  </div>

                  <div className="text-center py-5">
                    <h1 className="text-4xl font-extrabold">
                      <span className="text-lg font-light">$</span>
                      {item.rate}
                      <span className="text-lg font-light">/H</span>
                    </h1>
                  </div>

                  <div className="px-6 py-4 space-y-2">
                    {item.points.map((point, i) => (
                      <p key={i} className="text-gray-600 border-b pb-1">
                        {point}
                      </p>
                    ))}
                  </div>

                  <div className="bg-black p-5 flex justify-center">
                    <Link href="/Booking">
                      <button className="bg-yellow-400 w-full py-3 rounded-lg font-semibold">
                        BOOK NOW
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-between items-center mt-8 px-6">
          <button onClick={prevSlide} className="text-yellow-400 font-semibold">
            ← Prev
          </button>

          <div className="flex gap-2">
            {studioRate.map((_, index) => (
              <div
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full cursor-pointer ${
                  currentSlide === index ? "bg-yellow-400" : "bg-gray-600"
                }`}
              />
            ))}
          </div>

          <button onClick={nextSlide} className="text-yellow-400 font-semibold">
            Next →
          </button>
        </div>
      </section>
    </>
  );
};

export default Page;
