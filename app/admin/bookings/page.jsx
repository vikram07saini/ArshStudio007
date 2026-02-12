import { db } from "@/config/db";
import BookingActions from "@/Components/BookingActions";

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  const [rows] = await db.execute(
    "SELECT * FROM bookingInfo ORDER BY booking_date DESC"
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          Booking Requests
        </h1>

        {rows.length === 0 ? (
          <p>No bookings found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-black text-white text-left">
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Details</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {rows.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="p-3 font-semibold">{item.name}</td>
                    <td className="p-3">{item.email}</td>
                    <td className="p-3">{item.phone_number}</td>
                    <td className="p-3">
                      {new Date(item.booking_date).toLocaleDateString()}
                    </td>
                    <td className="p-3">{item.message}</td>

                    <td className="p-3">{item.status}</td>

                    <td className="p-3">
<BookingActions
  key={item.id + item.booking_status}
  id={item.id}
  status={item.booking_status}
/>

                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
