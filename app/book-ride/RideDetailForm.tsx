"use client";

import { useEffect, useState } from "react";
import { FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";
import ReCAPTCHA from "react-google-recaptcha";
import "./RideDetailForm.css";
import toast from "react-hot-toast";

interface Car {
  _id: string;
  name: string;
}

interface Suggestion {
  name: string;
  lat: number;
  lon: number;
}

interface CarDetailFormProps {
  carId?: string;
}

export default function CarDetailForm({ carId }: CarDetailFormProps) {
  const [cars, setCars] = useState<Car[]>([]);
  const [selectedCar, setSelectedCar] = useState<string>(carId || "");
  const [tripType, setTripType] = useState<string>("vienna-airport");
  const [transferType, setTransferType] = useState<string>("one-way");
  const [pickup, setPickup] = useState<string>("Vienna");
  const [drop, setDrop] = useState<string>("Airport");
  const [pickupCoord, setPickupCoord] = useState<[number, number] | null>(null);
  const [dropCoord, setDropCoord] = useState<[number, number] | null>(null);
  const [pickupSuggestions, setPickupSuggestions] = useState<Suggestion[]>([]);
  const [dropSuggestions, setDropSuggestions] = useState<Suggestion[]>([]);
  const [pickupDebounce, setPickupDebounce] = useState<NodeJS.Timeout | null>(null);
  const [dropDebounce, setDropDebounce] = useState<NodeJS.Timeout | null>(null);
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
const [passengers, setPassengers] = useState<string>("");
const [luggage, setLuggage] = useState<string>("");
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
const [submitted, setSubmitted] = useState<boolean>(false);
  const [distance, setDistance] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);

const handleCaptchaChange = (token: string | null) => {
  setCaptchaToken(token);
};

  // Fetch cars
  useEffect(() => {
    const fetchCars = async () => {
      const res = await fetch("/api/cars/get");
      const data = await res.json();
      if (data.success) setCars(data.cars);
    };
    fetchCars();
  }, []);

  // Update pickup/drop based on trip type
  useEffect(() => {
    const VIENNA_COORD: [number, number] = [48.2082, 16.3738];
    const AIRPORT_COORD: [number, number] = [48.1103, 16.5696];

    if (tripType === "vienna-airport") {
      setPickup("Vienna");
      setDrop("Airport");
      setPickupCoord(VIENNA_COORD);
      setDropCoord(AIRPORT_COORD);
    } else if (tripType === "airport-vienna") {
      setPickup("Airport");
      setDrop("Vienna");
      setPickupCoord(AIRPORT_COORD);
      setDropCoord(VIENNA_COORD);
    } else {
      setPickup("");
      setDrop("");
      setPickupCoord(null);
      setDropCoord(null);
    }
  }, [tripType]);

  const fetchSuggestions = async (
    query: string,
    setSuggestions: React.Dispatch<React.SetStateAction<Suggestion[]>>
  ) => {
    if (!query) return setSuggestions([]);
    try {
      const res = await fetch(`/api/suggestions?q=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setSuggestions(data);
    } catch {
      setSuggestions([]);
    }
  };

  const handlePickupChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPickup(value);
    if (pickupDebounce) clearTimeout(pickupDebounce);
    setPickupDebounce(
      setTimeout(() => fetchSuggestions(value, setPickupSuggestions), 300)
    );
  };

  const handleDropChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setDrop(value);
    if (dropDebounce) clearTimeout(dropDebounce);
    setDropDebounce(
      setTimeout(() => fetchSuggestions(value, setDropSuggestions), 300)
    );
  };

  const selectPickup = (s: Suggestion) => {
    setPickup(s.name);
    setPickupCoord([s.lat, s.lon]);
    setPickupSuggestions([]);
  };

  const selectDrop = (s: Suggestion) => {
    setDrop(s.name);
    setDropCoord([s.lat, s.lon]);
    setDropSuggestions([]);
  };

const calculateDistanceTime = async (
  from: [number, number],
  to: [number, number]
) => {
  try {
    setIsCalculating(true);   // 🔥 Start loading
    setDistance(0);
    setDuration(0);

    const url = `https://router.project-osrm.org/route/v1/driving/${from[1]},${from[0]};${to[1]},${to[0]}?overview=false`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.routes || !data.routes.length) throw new Error("No route");

    const route = data.routes[0];
    setDistance(route.distance / 1000);
    setDuration(route.duration / 60);
  } catch {
    setDistance(0);
    setDuration(0);
  } finally {
    setIsCalculating(false);  // 🔥 Stop loading
  }
};

  useEffect(() => {
    if (pickupCoord && dropCoord) calculateDistanceTime(pickupCoord, dropCoord);
    else {
      setDistance(0);
      setDuration(0);
    }
  }, [pickupCoord, dropCoord]);

const handleSubmit = async (e: React.FormEvent) => {
e.preventDefault();

if (!captchaToken) {
  toast.error("Please verify the captcha");
  return;
}

if (!selectedCar) {
  toast.error("Please select a car");
  return;
}

  const formattedDistance = distance.toFixed(2) + " km";
  const formattedTime =
    Math.floor(duration / 60) + "h " + Math.round(duration % 60) + "m";

  const bookingData = {
    firstName,
    lastName,
    email,
    phone,
    car: selectedCar,
    pickup,
    drop,
    transferType,
    date,
    time,
    passengers,
    luggage,
    totalDistance: formattedDistance,
    totalTime: formattedTime,
  };

  const message = `New Ride Booking 🚖

Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone}
Car: ${selectedCar}
Trip: ${pickup} → ${drop}
Transfer: ${transferType}
Date: ${date} ${time}
Passengers: ${passengers}
Luggage: ${luggage}
Distance: ${formattedDistance}
Duration: ${formattedTime}`;

  /* 🔥 1️⃣ Open WhatsApp FIRST (always works) */
  const clientNumber = "918283018784";
  const waUrl = `https://wa.me/${clientNumber}?text=${encodeURIComponent(
    message
  )}`;
  window.open(waUrl, "_blank");

  /* 🔥 2️⃣ Send to Formspree (do not await) */
  fetch("https://formspree.io/f/xpqjblno", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(bookingData),
  }).catch(() => {
    console.log("Formspree failed (ignored)");
  });

  /* 🔥 3️⃣ Save to backend in background (non-blocking) */
  setTimeout(() => {
    fetch("/api/ride-booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookingData),
    }).catch(() => {
      console.log("Backend save failed (ignored)");
    });
  }, 0);

  toast.success("Ride request sent successfully!");
};

  return (
    <div className="rideform-wrapper">

      <form onSubmit={handleSubmit} className="rideform-detail-form">
        <div className="rideform-header">
          <h3>Book Your Ride</h3>
        </div>

        <div className="rideform-body">
          {/* First Name & Last Name */}
          <div className="rideform-row">
            <div className="rideform-col">
           <label className="required-label">First Name</label>
              <input 
  type="text"
  placeholder="Enter first name"
  value={firstName}
  onChange={(e) => setFirstName(e.target.value)}
  required
/>
            </div>
            <div className="rideform-col">
            <label className="required-label">Last Name</label>
             <input 
  type="text"
  placeholder="Enter last name"
  value={lastName}
  onChange={(e) => setLastName(e.target.value)}
  required
/>
            </div>
          </div>

          {/* Email full width */}
          <div className="rideform-row">
            <div className="rideform-col-full">
       <label className="required-label">Email</label>
              <input
  type="email"
  placeholder="Enter your email address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>
            </div>
          </div>

          {/* Phone full width */}
          <div className="rideform-row">
            <div className="rideform-col-full">
           <label className="required-label">Phone</label>
            <input
  type="tel"
  placeholder="Enter your phone number"
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
  required
/>
            </div>
          </div>

          {/* Trip Type & Transfer Type */}
          <div className="rideform-row">
            <div className="rideform-col">
          <label className="required-label">Trip Type</label>
              <select value={tripType} onChange={(e) => setTripType(e.target.value)} required>
                <option value="vienna-airport">Vienna → Airport</option>
                <option value="airport-vienna">Airport → Vienna</option>
                <option value="other">Other Location</option>
              </select>
            </div>
            <div className="rideform-col">
           <label className="required-label">Transfer Type</label>
              <select value={transferType} onChange={(e) => setTransferType(e.target.value)} required>
                <option value="one-way">One Way</option>
                <option value="two-way">Two Way</option>
              </select>
            </div>
          </div>

          {/* Pickup & Dropoff full width for "other" */}
          {tripType === "other" && (
            <>
              <div className="rideform-row">
                <div className="rideform-col-full">
                  <label>Pickup Location</label>
                 <input
  type="text"
  placeholder="Enter pickup location"
  value={pickup}
  onChange={handlePickupChange}
  required
/>
             {pickupSuggestions.length > 0 && (
  <ul className="rideform-suggestionsList">
    {pickupSuggestions.map((s, i) => (
      <li
        key={i}
        className="rideform-suggestionItem"
        onClick={() => selectPickup(s)}
      >
        <FaMapMarkerAlt className="rideform-suggestionIcon" />
        <span className="rideform-suggestionText">{s.name}</span>
      </li>
    ))}
  </ul>
)}
                </div>
              </div>
              <div className="rideform-row">
                <div className="rideform-col-full">
                  <label>Dropoff Location</label>
                 <input
  type="text"
  placeholder="Enter dropoff location"
  value={drop}
  onChange={handleDropChange}
  required
/>
           {dropSuggestions.length > 0 && (
  <ul className="rideform-suggestionsList">
    {dropSuggestions.map((s, i) => (
      <li
        key={i}
        className="rideform-suggestionItem"
        onClick={() => selectDrop(s)}
      >
        <FaMapMarkerAlt className="rideform-suggestionIcon" />
        <span className="rideform-suggestionText">{s.name}</span>
      </li>
    ))}
  </ul>
)}
                </div>
              </div>
            </>
          )}

          {/* Total Distance & Total Time */}
<div className="rideform-summary">
  <div className="rideform-summary-item">
    <span>Total Distance</span>
   <strong className="rideform-value">
  {isCalculating ? (
    <div className="rideform-spinner-wrapper">
      <span className="rideform-spinner"></span>
    </div>
  ) : (
    `${distance.toFixed(2)} km`
  )}
</strong>
  </div>

  <div className="rideform-summary-item">
    <span>Total Time</span>
<strong className="rideform-value">
  {isCalculating ? (
    <div className="rideform-spinner-wrapper">
      <span className="rideform-spinner"></span>
    </div>
  ) : (
    `${Math.floor(duration / 60)}h ${Math.round(duration % 60)}m`
  )}
</strong>
  </div>
</div>
          {/* Date & Time */}
          <div className="rideform-row">
            <div className="rideform-col">
          <label className="required-label">Date</label>
            <input
  type="date"
  placeholder="Select date"
  value={date}
  onChange={(e) => setDate(e.target.value)}
  required
/>
            </div>
            <div className="rideform-col">
        <label className="required-label">Time</label>
             <input
  type="time"
  placeholder="Select time"
  value={time}
  onChange={(e) => setTime(e.target.value)}
  required
/>
            </div>
          </div>

          {/* Choose Car full width */}
          <div className="rideform-row">
            <div className="rideform-col-full">
           <label className="required-label">Choose Car</label>
              <select value={selectedCar} onChange={(e) => setSelectedCar(e.target.value)} required>
                <option value="">Select Car</option>
                {cars.map((car) => (
                  <option key={car._id} value={car.name}>{car.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Passengers & Luggage */}
     {/* Passengers & Luggage */}
<div className="rideform-row">
  <div className="rideform-col">
    <label>Passengers</label>
 <input
  type="text"
  placeholder="Number of passengers"
  value={passengers}
  onChange={(e) => setPassengers(e.target.value)}
  required
/>
  </div>
  <div className="rideform-col">
    <label>Luggage</label>
  <input
  type="text"
  placeholder="Number of luggage"
  value={luggage}
  onChange={(e) => setLuggage(e.target.value)}
/>
  </div>
</div>
<div style={{ marginTop: "10px" }}>
  <ReCAPTCHA
    sitekey="6LfYOXQsAAAAAK7P3PDqF-FIN3g7isORPszrZa6f"
    onChange={handleCaptchaChange}
  />
</div>

    <button type="submit" className="rideform-submit-btn">
  <FaPaperPlane className="rideform-btn-icon" />
  Submit
</button>
        </div>
      </form>
    </div>
  );
}