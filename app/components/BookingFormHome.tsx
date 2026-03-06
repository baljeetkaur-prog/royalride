"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation"; // <-- import router
import "leaflet/dist/leaflet.css";
import "./BookingFormHome.css";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaRoad } from "react-icons/fa";

// Dynamically import map to avoid SSR issues
const MapBox = dynamic(() => import("./MapBox"), { ssr: false });

type Suggestion = {
  name: string;
  lat: number;
  lon: number;
};

export default function BookingFormHome() {
  const router = useRouter(); // <-- initialize router
  const [pickupDate, setPickupDate] = useState<string | undefined>(undefined);
  const [pickupTime, setPickupTime] = useState<string | undefined>(undefined);
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [pickupCoord, setPickupCoord] = useState<[number, number] | null>(null);
  const [dropoffCoord, setDropoffCoord] = useState<[number, number] | null>(null);
  const [pickupSuggestions, setPickupSuggestions] = useState<Suggestion[]>([]);
  const [dropoffSuggestions, setDropoffSuggestions] = useState<Suggestion[]>([]);
  const [distance, setDistance] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [routeCoords, setRouteCoords] = useState<[number, number][]>([]);

  const pickupDebounce = useRef<NodeJS.Timeout | null>(null);
  const dropoffDebounce = useRef<NodeJS.Timeout | null>(null);

  const fetchSuggestions = async (
    query: string,
    setSuggestions: React.Dispatch<React.SetStateAction<Suggestion[]>>
  ) => {
    if (!query) {
      setSuggestions([]);
      return;
    }
    try {
      const res = await fetch(`/api/suggestions?q=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      if (query) setSuggestions(data);
    } catch (err) {
      console.error("Autocomplete error:", err);
      setSuggestions([]);
    }
  };

  const handlePickupChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPickupLocation(value);
    if (pickupDebounce.current) clearTimeout(pickupDebounce.current);
    pickupDebounce.current = setTimeout(() => {
      if (value.trim() === "") setPickupSuggestions([]);
      else fetchSuggestions(value, setPickupSuggestions);
    }, 300);
  };

  const handleDropoffChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setDropoffLocation(value);
    if (dropoffDebounce.current) clearTimeout(dropoffDebounce.current);
    dropoffDebounce.current = setTimeout(() => {
      if (value.trim() === "") setDropoffSuggestions([]);
      else fetchSuggestions(value, setDropoffSuggestions);
    }, 300);
  };

  const selectPickup = (s: Suggestion) => {
    setPickupLocation(s.name);
    setPickupCoord([s.lat, s.lon]);
    setPickupSuggestions([]);
  };

  const selectDropoff = (s: Suggestion) => {
    setDropoffLocation(s.name);
    setDropoffCoord([s.lat, s.lon]);
    setDropoffSuggestions([]);
  };

  const handleCalculate = async () => {
    if (!pickupCoord || !dropoffCoord) {
      alert("Please select both pickup and dropoff locations.");
      return;
    }
    try {
      const url = `https://router.project-osrm.org/route/v1/driving/${pickupCoord[1]},${pickupCoord[0]};${dropoffCoord[1]},${dropoffCoord[0]}?overview=full&geometries=geojson`;
      const res = await fetch(url);
      const data = await res.json();
      if (!data.routes || data.routes.length === 0) throw new Error("No route found");
      const route = data.routes[0];
      setDistance(route.distance / 1000); // km
      setDuration(route.duration / 60); // minutes
      setRouteCoords(route.geometry.coordinates.map((c: number[]) => [c[1], c[0]]));
    } catch (err) {
      console.error(err);
      alert("Could not calculate route. Try different locations.");
    }
  };

  const handleBookNow = () => {
    router.push("/find-ride"); // <-- navigate to /find-ride
  };

  const durationHours = Math.floor(duration / 60);
  const durationMinutes = Math.round(duration % 60);

  return (
    <section className="bookingfhome-section">
      <div className="bookingfhome-overlay">
        <div className="bookingfhome-header">
          <p className="bookingfhome-smallHeading">Plan Your Luxury Ride</p>
          <h1 className="bookingfhome-bigHeading">
            Book Your Premium Taxi & Calculate Trip Details in Austria
          </h1>
        </div>

        <div className="bookingfhome-container">
          {/* LEFT FORM */}
          <div className="bookingfhome-leftBox">
            {/* Pickup Date */}
            <div className="bookingfhome-formGroup">
              <label className="bookingfhome-label">
                <FaCalendarAlt className="label-icon" /> Pickup Date
              </label>
              <input
                type="date"
                value={pickupDate || ""}
                onChange={(e) => setPickupDate(e.target.value)}
              />
            </div>

            {/* Pickup Time */}
            <div className="bookingfhome-formGroup">
              <label className="bookingfhome-label">
                <FaClock className="label-icon" /> Pickup Time
              </label>
              <input
                type="time"
                value={pickupTime || ""}
                onChange={(e) => setPickupTime(e.target.value)}
              />
            </div>

            {/* Pickup Location */}
            <div className="bookingfhome-formGroup">
              <label className="bookingfhome-label">
                <FaMapMarkerAlt className="label-icon" /> Pickup Location
              </label>
              <input
                type="text"
                placeholder="Enter pickup location"
                value={pickupLocation}
                onChange={handlePickupChange}
              />
              {pickupSuggestions.length > 0 && (
                <ul className="bookingfhome-suggestionsList">
                  {pickupSuggestions.map((s, i) => (
                    <li
                      key={i}
                      className="bookingfhome-suggestionItem"
                      onClick={() => selectPickup(s)}
                    >
                      <FaMapMarkerAlt className="bookingfhome-suggestionIcon" />
                      <span className="bookingfhome-suggestionText">{s.name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Dropoff Location */}
            <div className="bookingfhome-formGroup">
              <label className="bookingfhome-label">
                <FaMapMarkerAlt className="label-icon" /> Dropoff Location
              </label>
              <input
                type="text"
                placeholder="Enter dropoff location"
                value={dropoffLocation}
                onChange={handleDropoffChange}
              />
              {dropoffSuggestions.length > 0 && (
                <ul className="bookingfhome-suggestionsList">
                  {dropoffSuggestions.map((s, i) => (
                    <li
                      key={i}
                      className="bookingfhome-suggestionItem"
                      onClick={() => selectDropoff(s)}
                    >
                      <FaMapMarkerAlt className="bookingfhome-suggestionIcon" />
                      <span className="bookingfhome-suggestionText">{s.name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button className="bookingfhome-calculateBtn" onClick={handleCalculate}>
              Calculate Distance & Time
            </button>
          </div>

          {/* RIGHT MAP */}
          <div className="bookingfhome-rightMap">
            <MapBox
              pickupLocation={pickupCoord}
              dropoffLocation={dropoffCoord}
              routeCoordinates={routeCoords}
            />

            <div className="bookingfhome-routeInfo">
              <div className="routeInfo-item">
                <FaRoad className="routeInfo-icon" />
                <span>Total Distance: {distance.toFixed(2)} km</span>
              </div>

              <div className="routeInfo-divider" />

              <div className="routeInfo-item">
                <FaClock className="routeInfo-icon" />
                <span>Total Time: {durationHours} h {durationMinutes} m</span>
              </div>
            </div>

            <div className="bookingfhome-bookBtnContainer">
              <button
                className="bookingfhome-bookBtn"
                onClick={handleBookNow} // <-- working button
              >
                Book My Taxi <span className="arrow">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}