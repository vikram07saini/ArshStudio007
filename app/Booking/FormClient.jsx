"use client";

import { useState } from "react";
import { bookingInfo } from "./booking.action";

export default function FormClient() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  return (
    <>
      <form
        action={async (formData) => {
          setError("");
          const res = await bookingInfo(formData);

          if (res?.error) {
            setError(res.error);
            return;
          }
          setOpen(true);
        }}
        className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:w-[450px] bg-white p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl shadow-lg shadow-yellow-400 space-y-4 sm:space-y-6"
      >
        {error && (
          <p className="text-red-600 font-semibold bg-red-100 p-2 sm:p-3 rounded-lg text-sm sm:text-base">
            {error}
          </p>
        )}

        <div className="space-y-3 sm:space-y-4">
          <input
            required
            name="name"
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg sm:rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
          />

          <input
            required
            name="phone_number"
            type="tel"
            placeholder="Phone Number"
            className="w-full p-3 rounded-lg sm:rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
          />

          <input
            required
            name="email"
            type="email"
            placeholder="E-Mail"
            className="w-full p-3 rounded-lg sm:rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
          />
          <select
            required
            name="studio_rate"
            className="w-full p-3 rounded-lg sm:rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-yellow-400 transition-all bg-white"
          >
            <option value="">Select Studio Rate</option>
            <option value="Studio Only - $60/H">Studio Only – $60 / Hour</option>
            <option value="Studio + Equipments - $90/H">
              Studio + Equipments – $90 / Hour
            </option>
            <option value="All Included - $120/H">
              All Included – $120 / Hour
            </option>
          </select>

          <input
            type="date"
            required
            name="booking_date"
            className="w-full p-3 rounded-lg sm:rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
          />

          <textarea
            name="message"
            required
            placeholder="Your Message"
            className="w-full p-3 h-24 sm:h-32 rounded-lg sm:rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-yellow-400 transition-all resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-yellow-400 text-black font-semibold py-3 rounded-lg sm:rounded-xl hover:bg-yellow-600 transition-all shadow-md hover:shadow-xl"
        >
          SUBMIT NOW
        </button>
      </form>
      {open && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
          <div className="bg-white w-full max-w-xs sm:max-w-sm p-6 sm:p-8 rounded-xl shadow-2xl text-center space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold">Thank You!</h2>
            <p className="text-gray-700">
              We will connect with you soon.
            </p>

            <button
              onClick={() => setOpen(false)}
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
