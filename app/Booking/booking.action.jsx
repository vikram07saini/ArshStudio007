"use server";
import { db } from "@/config/db";

export const bookingInfo = async (formData) => {
  const { name, email, phone_number,booking_date, message,studio_rate } =
    Object.fromEntries(formData.entries());
 const[existing]=await db.execute(
    "SELECT * FROM bookingInfo WHERE booking_date=?",
    [booking_date]
 );
 if(existing.length>0){
    return{
        error:"This date is already booked!please choose another date."
    };
 }
 await db.execute(
  "INSERT INTO bookingInfo (name, email, phone_number, booking_date, message, studio_rate) VALUES (?, ?, ?, ?, ?, ?)",
  [name, email, phone_number, booking_date, message, studio_rate]
);

 await fetch("http://localhost:3000/api/send-email");
 return{success:true};

};
