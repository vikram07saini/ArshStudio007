"use client";

import { useState } from "react";

export default function AdminPage() {
  const [image, setImage] = useState(null);
  const [msg, setMsg] = useState("");

  const uploadImage = async () => {
    if (!image) return alert("Select an image");

    const formData = new FormData();
    formData.append("image", image);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      setMsg("Upload failed");
      return;
    }

    setMsg("Image uploaded successfully");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300 p-4 sm:p-6 md:p-8">
      <div className="bg-white w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl rounded-lg sm:rounded-xl md:rounded-2xl shadow-lg sm:shadow-xl p-6 sm:p-8 md:p-10 lg:p-12">
        <div className="mb-4 sm:mb-6 md:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold sm:font-extrabold text-center text-gray-800">
            Admin Upload
          </h1>
          <p className="text-gray-600 text-center text-sm sm:text-base mt-2 sm:mt-3">
            Upload and manage your images
          </p>
        </div>
        <div className="flex flex-col items-center gap-4 sm:gap-5 md:gap-6">
          <label className="w-full cursor-pointer border-2 border-dashed border-gray-300 hover:border-gray-400 active:border-gray-500 rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6 text-center transition-all duration-200 ease-in-out hover:bg-gray-50">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setImage(file);
                  setMsg("");
                }
              }}
            />
            <div className="flex flex-col items-center justify-center space-y-2 sm:space-y-3">
              <svg 
                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-gray-400" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="1.5" 
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
              <p className="text-gray-700 font-medium text-sm sm:text-base">
                {image ? image.name : "Click to upload or drag & drop"}
              </p>
              <p className="text-gray-500 text-xs sm:text-sm">
                PNG, JPG, JPEG up to 5MB
              </p>
            </div>
          </label>
          <button
            onClick={uploadImage}
            className="w-full py-3 sm:py-4 rounded-lg sm:rounded-xl bg-black text-white font-semibold text-sm sm:text-base hover:bg-gray-800 transition-all duration-200 ease-in-out active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!image}
          >
            Upload Image
          </button>
          {msg && (
            <div className={`w-full text-center p-3 sm:p-4 rounded-lg ${
              msg.includes("failed") 
                ? "bg-red-50 text-red-600" 
                : "bg-green-50 text-green-600"
            }`}>
              <p className="font-medium text-sm sm:text-base">
                {msg}
              </p>
              {msg.includes("successfully") && image && (
                <p className="text-xs sm:text-sm mt-1 opacity-80">
                  Ready to upload another image
                </p>
              )}
            </div>
          )}
          {image && !msg.includes("successfully") && (
            <div className="mt-2 sm:mt-4 w-full">
              <p className="text-gray-600 font-medium text-sm sm:text-base mb-2">
                Preview:
              </p>
              <div className="relative w-full h-40 sm:h-48 md:h-56 lg:h-64 rounded-lg overflow-hidden border border-gray-200">
                <img
                  src={URL.createObjectURL(image)}
                  alt="Preview"
                  className="w-full h-full object-contain bg-gray-50"
                />
                <button
                  onClick={() => setImage(null)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full hover:bg-red-600 transition"
                  aria-label="Remove image"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-100">
          <p className="text-gray-500 text-xs sm:text-sm text-center">
            <span className="hidden sm:inline">For best results, use images with a 16:9 aspect ratio.</span>
            <span className="sm:hidden">Use 16:9 images for best results.</span>
            <br className="hidden sm:block" />
            <span className="block sm:inline mt-1 sm:mt-0">Supported on all devices and screen sizes.</span>
          </p>
        </div>
      </div>
    </div>
  );
}