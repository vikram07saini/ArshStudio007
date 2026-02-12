"use client";
import React from "react";

export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-300"></div>
      </div>
      <div className="relative z-10 text-center space-y-8">
        <div className="relative mx-auto w-32 h-32">
          <div className="absolute inset-0 border-4 border-transparent border-t-gray-500 border-r-yellow-400 rounded-full animate-spin"></div>
          <div className="absolute inset-4 border-4 border-transparent border-b-cyan-500 border-l-white rounded-full animate-spin-slow"></div>
          <div className="absolute inset-8 border-4 border-transparent border-t-yellow-400 border-r-yellow-500 rounded-full animate-spin-slower"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-white rounded-full animate-bounce"></div>
          </div>
        </div>

        
        <div className="space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-gray-500 to-yellow-400 bg-clip-text text-transparent">
            ARSH STUDIO
          </h1>
          <p className="text-gray-400 text-lg">
            Crafting something amazing for you
          </p>

          <div className="flex justify-center space-x-2">
            <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce delay-100"></div>
            <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce delay-200"></div>
            <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce delay-300"></div>
          </div>
        </div>
        <div className="w-64 md:w-80 mx-auto">
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full animate-progress"></div>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slower {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
        .animate-spin-slower {
          animation: spin-slower 4s linear infinite;
        }
        .animate-progress {
          animation: progress 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
