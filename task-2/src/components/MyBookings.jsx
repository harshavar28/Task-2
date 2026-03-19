import React, { useContext, useState } from "react";
import { BookingContext } from "../context/BookingContext";

function MyBookings() {
  const { bookings } = useContext(BookingContext);
  const [userName, setUserName] = useState("");

 const myBookings = userName ? bookings.filter((b) =>b.name.toLowerCase().includes(userName.toLowerCase()))
  : [];

  return (
    <div>
      <h1>My Bookings</h1>

      <input type="text" placeholder="Enter your name to see bookings" value={userName} onChange={(e) => setUserName(e.target.value)} />

      {userName && myBookings.length === 0 && <p>No bookings found for "{userName}"</p>}

      {myBookings.map((b, index) => (<div key={index} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <p><strong>Restaurant:</strong> {b.restaurant}</p>
          <p><strong>Name:</strong> {b.name}</p>
          <p><strong>People:</strong> {b.people}</p>
          <p><strong>Date:</strong> {b.date}</p>
          <p><strong>Time:</strong> {b.time}</p>
        </div>))}
    </div>
  );
}

export default MyBookings;