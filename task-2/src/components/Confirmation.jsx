import React from "react";
import { useLocation, Link } from "react-router-dom";

function Confirmation() {
  const location = useLocation();
  const data = location.state;

  if (!data) {
    return (
      <div>
        <h2>No booking data found!</h2>
        <Link to="/">Go Back Home</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Booking Confirmed</h1>
      <p><strong>Restaurant:</strong> {data.restaurant}</p>
      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Number of People:</strong> {data.people}</p>
      <p><strong>Date:</strong> {data.date}</p>
      <p><strong>Time:</strong> {data.time}</p>

      <Link to="/">  <button>Back to Home</button>
      </Link>
    </div>
  );
}

export default Confirmation;