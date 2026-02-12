
import { cookies } from "next/headers";

export default function AdminLayout({ children }) {
  console.log("ADMIN LAYOUT RUNNING ON SERVER");

  return <>{children}</>;
}
