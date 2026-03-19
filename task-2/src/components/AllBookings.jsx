import React, { useContext } from "react";
import { BookingContext } from "../context/BookingContext";

function AllBookings() {
  const { bookings } = useContext(BookingContext);
  if (bookings.length === 0) return <h2>No bookings yet!</h2>;

  return (
    <div>
      <h1>All Bookings</h1>
      {bookings.map((b, index) => (<div key={index} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <p><strong>Restaurant:</strong> {b.restaurant}</p>
          <p><strong>Name:</strong> {b.name}</p>
          <p><strong>People:</strong> {b.people}</p>
          <p><strong>Date:</strong> {b.date}</p>
          <p><strong>Time:</strong> {b.time}</p>
        </div>))}
    </div>
  );
}

export default AllBookings;