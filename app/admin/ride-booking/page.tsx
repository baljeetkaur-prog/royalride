import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/authOptions";
import connectToMongo from "@/lib/mongodb";
import RideBooking from "@/models/RideBooking";
import "./RideBookingsAdminPage.css";

export const dynamic = "force-dynamic";

export default async function RideBookingsAdminPage() {
  // 🔐 Protect this page
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login"); // change path if needed
  }

  await connectToMongo();

  const bookings = await RideBooking.find()
    .sort({ createdAt: -1 })
    .lean();

  return (
    <div className="ride-admin-page">
      <h2>Ride Booking Queries</h2>

      <div className="table-wrapper">
        <table className="ride-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Car</th>
              <th>Trip</th>
              <th>Date</th>
              <th>Passengers</th>
              <th>Luggage</th>
              <th>Distance</th>
              <th>Duration</th>
              <th>Submitted</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking: any) => (
              <tr key={booking._id.toString()}>
                <td>
                  {booking.firstName} {booking.lastName}
                </td>
                <td>{booking.email}</td>
                <td>{booking.phone}</td>
                <td>{booking.car}</td>
                <td>
                  {booking.pickup} → {booking.drop}
                </td>
                <td>
                  {booking.date} {booking.time}
                </td>
                <td>{booking.passengers}</td>
                <td>{booking.luggage}</td>
                <td>{booking.totalDistance}</td>
                <td>{booking.totalTime}</td>
                <td>
                  {new Date(booking.createdAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}