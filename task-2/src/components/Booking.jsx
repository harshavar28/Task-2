import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import restaurants from "../data/restaurants";
import { useContext } from "react";
import { BookingContext } from "../context/BookingContext";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = restaurants.find((res) => res.id === parseInt(id));
  const { addBooking } = useContext(BookingContext);

  // Auto-select today's date
  const today = new Date().toISOString().split("T")[0];
  // Auto-select current time (HH:MM)
  const now = new Date();
  const currentTime = now.toTimeString().split(":").slice(0, 2).join(":");

  const [name, setName] = useState("");
  const [people, setPeople] = useState(1);
  const [date, setDate] = useState(today);
  const [time, setTime] = useState(currentTime);

  if (!restaurant) return <h2>Restaurant not found</h2>;

  const handleSubmit = (e) => {
  e.preventDefault();
  const bookingData = {
    restaurant: restaurant.name,name,people,date,time};
  addBooking(bookingData);  
  navigate("/confirmation", { state: bookingData });
};

  return (
    <div>
      <h1>Booking for {restaurant.name}</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Your Name: </label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <label>Number of People: </label>
          <input type="number" value={people} min={1} onChange={(e) => setPeople(e.target.value)} required />
        </div>
        <div>
          <label>Date: </label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </div>
        <div>
          <label>Time: </label>
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
        </div>
        <button type="submit">Confirm Booking</button>
      </form>
    </div>
  );
}

export default Booking;