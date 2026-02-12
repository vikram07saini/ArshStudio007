"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

const GalleryPage = () => {
  const [uploadedImages, setUploadedImages] = useState([]);
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch('/api/gallery');
        const data = await res.json();
        setUploadedImages(data.images || []);
      } catch (error) {
        console.error('Failed to fetch images:', error);
      }
    };
    fetchImages();
  }, []);

  const staticImages = [
    { src: "/Gallery/img1.jpg", alt: "Studio portrait photography" },
    { src: "/Gallery/img2.jpg", alt: "Outdoor photoshoot session" },
    { src: "/Gallery/img3.jpg", alt: "Professional model photography" },
    { src: "/Gallery/img4.jpg", alt: "Creative lighting setup" },
    { src: "/Gallery/img5.jpg", alt: "Wedding photography sample" },
    { src: "/Gallery/img6.jpg", alt: "Product photography work" },
    { src: "/Gallery/img7.jpg", alt: "Commercial photoshoot" },
    { src: "/Gallery/img8.jpg", alt: "Studio lighting techniques" },
    { src: "/Gallery/img9.jpg", alt: "Portrait photography" },
    { src: "/Gallery/img10.jpg", alt: "Fashion photography" },
    { src: "/Gallery/img11.jpg", alt: "Event photography coverage" },
    { src: "/Gallery/img12.jpg", alt: "Creative composition work" },
    { src: "/Gallery/img13.jpg", alt: "Professional studio setup" },
    { src: "/Gallery/img14.jpg", alt: "Photography art piece" },
  ];

  const allImages = [
    ...staticImages,
    ...uploadedImages.map(filename => ({ src: `/uploads/${filename}`, alt: "Uploaded image" })),
  ];

  return (
    <div className="bg-black min-h-screen py-8 md:py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-white mb-8 md:mb-12 lg:mb-16 tracking-wide">
          Our Gallery
        </h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {allImages.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg md:rounded-xl lg:rounded-2xl aspect-square"
            >
              <div className="relative w-full h-full">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  priority={index < 8}
                />
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm md:text-base font-semibold">
                  Photoshoot #{index + 1}
                </p>
              </div>
            </div>
          ))}
        </div>
        {/* <div className="lg:hidden flex justify-center mt-10">
          <button className="px-8 py-3 bg-yellow-500 text-black font-semibold rounded-full hover:bg-yellow-400 transition-colors duration-300">
            Load More
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default GalleryPage;
