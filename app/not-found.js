"use client";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">
      <div
        className="border border-dashed border-gray-300 p-12 flex flex-col items-center rounded-2xl 
                bg-white/70 backdrop-blur-md shadow-xl hover:shadow-2xl transition-all duration-300"
      >
        <h1
          className="text-[100px] font-extrabold text-transparent bg-clip-text 
                 bg-gradient-to-r from-black to-gray-500 leading-none"
        >
          404
        </h1>
        <p className="text-lg tracking-widest text-gray-700 mt-2">
          PAGE NOT FOUND
        </p>

        <p className="text-sm text-gray-500 mt-2 text-center">
          The page you are looking for doesn’t exist or was moved.
        </p>
        <button
          onClick={() => router.back()}
          className="mt-10 flex items-center gap-2 border border-black px-6 py-3 rounded-xl 
               bg-black text-white font-lighterbold
               hover:bg-white hover:text-black hover:font-lighterbold
               hover:scale-105 transition-all duration-300"
        >
          ⬅ Go Back
        </button>
      </div>
    </div>
  );
}
