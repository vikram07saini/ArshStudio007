import { db } from "@/config/db";
import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const body = await req.json();
    const id = Number(body.id);
    const status = body.status;

    const [rows] = await db.execute(
      "SELECT * FROM bookingInfo WHERE id = ?",
      [id]
    );

    const booking = rows[0];

    if (!booking) {
      return Response.json({ error: "Booking not found" }, { status: 404 });
    }

    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_PASS,
        },
      });

      const message =
        status === "accepted"
          ? `Hello ${booking.name}, Your booking is ACCEPTED.`
          : `Hello ${booking.name}, Your booking is REJECTED.Because We Already Have a Offline Booking work on this Date.`;

      await transporter.sendMail({
        from: process.env.GMAIL_USER,
        to: booking.email,
        subject: "Booking Status",
        text: message,
      });
    } catch (mailErr) {
      console.log("Mail failed but continuing:", mailErr.message);
    }

    await db.execute(
      "UPDATE bookingInfo SET status = ? WHERE id = ?",
      [status, id]
    );

    return Response.json({ success: true });
  } catch (err) {
    console.log("API ERROR:", err);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
