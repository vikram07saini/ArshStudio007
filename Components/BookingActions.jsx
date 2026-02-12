"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BookingActions({ id, status }) {
  const router = useRouter();

  // Local state (very important)
  const [currentStatus, setCurrentStatus] = useState(
    (status || "pending").toLowerCase().trim()
  );

  const updateStatus = async (newStatus) => {
    try {
      // Instantly update UI
      setCurrentStatus(newStatus);

      await fetch("/api/admin/booking-status", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, status: newStatus }),
      });

      router.refresh(); // sync with server
    } catch (err) {
      console.log(err);
    }
  };

  // If accepted
  if (currentStatus === "accepted") {
    return (
      <span className="bg-green-100 text-green-700 px-3 py-1 rounded">
        Accepted
      </span>
    );
  }

  // If rejected
  if (currentStatus === "rejected") {
    return (
      <span className="bg-red-100 text-red-700 px-3 py-1 rounded">
        Rejected
      </span>
    );
  }

  // If pending
  return (
    <div className="flex gap-2">
      <button
        onClick={() => updateStatus("accepted")}
        className="bg-green-500 text-white px-3 py-1 rounded"
      >
        Accept
      </button>

      <button
        onClick={() => updateStatus("rejected")}
        className="bg-red-500 text-white px-3 py-1 rounded"
      >
        Reject
      </button>
    </div>
  );
}
