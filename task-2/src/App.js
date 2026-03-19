import React from "react";
import { BrowserRouter, Routes, Route, Link} from "react-router-dom";
import Home from "./components/Home";
import RestaurantDetails from "./components/RestaurantDetails";
import Booking from "./components/Booking";
import Confirmation from "./components/Confirmation";
import MyBookings from "./components/MyBookings";
import AllBookings from "./components/AllBookings";

function App() {
  return (
    
    <BrowserRouter>
    <nav style={{ display: "flex", gap: "20px", padding: "10px", borderBottom: "1px solid black" }}>
      <Link to="/">Home</Link>
      <Link to="/my-bookings">My Bookings</Link>
      <Link to="/all-bookings">All Bookings</Link>
    </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurant/:id" element={<RestaurantDetails />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/my-bookings" element={<MyBookings />} />
<Route path="/all-bookings" element={<AllBookings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;