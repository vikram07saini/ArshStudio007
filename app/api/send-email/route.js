import nodemailer from "nodemailer";
import { db } from "@/config/db";

export async function GET() {
  try {
    
    const [rows] = await db.execute("SELECT * FROM bookingInfo ORDER BY id DESC LIMIT 1");

    if (!rows.length) {
      return Response.json({ message: "No data found" }, { status: 404 });
    }

    const booking = rows[0];

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER, 
        pass: process.env.GMAIL_PASS  
      }
    });
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: "svikii2003@gmail.com", 
      subject: "New Booking Received",
      html: `
        <h2>New Booking Details</h2>
        <p><strong>Name:</strong> ${booking.name}</p>
        <p><strong>Email:</strong> ${booking.email}</p>
        <p><strong>Phone:</strong> ${booking.phone_number}</p>
        <p><strong>Date:</strong> ${booking.booking_date}</p>
        <p><strong>Message:</strong> ${booking.message}</p>
        <p><strong>Studio Rate:</strong>${booking.studio_rate}</pz
      `,
    };
    await transporter.sendMail(mailOptions);

    return Response.json({ message: "Email sent successfully!" });

  } catch (error) {
    console.log(error);
    return Response.json({ message: "Failed to send email", error }, { status: 500 });
  }
}
