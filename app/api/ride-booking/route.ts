import { NextResponse } from "next/server";
import connectToMongo from "@/lib/mongodb";
import RideBooking from "@/models/RideBooking";

// ✅ CREATE BOOKING
export async function POST(req: Request) {
  try {
    await connectToMongo();

    const body = await req.json();
    const booking = await RideBooking.create(body);

    return NextResponse.json(
      { success: true, booking },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to save booking" },
      { status: 500 }
    );
  }
}

// ✅ GET BOOKING COUNT (for dashboard)
export async function GET() {
  try {
    await connectToMongo();

    const count = await RideBooking.countDocuments();

    return NextResponse.json({
      success: true,
      count,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}