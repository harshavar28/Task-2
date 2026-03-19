import React from "react";
import { useParams, Link } from "react-router-dom";
import restaurants from "../data/restaurants";

function RestaurantDetails() {
  const { id } = useParams();
  const restaurant = restaurants.find((res) => res.id === parseInt(id));

  if (!restaurant) {
    return <h2>Restaurant not found</h2>;
  }

  return (
    <div>
      <h1>{restaurant.name}</h1>
      <p>Cuisine: {restaurant.cuisine}</p>
      <p>Rating:  {restaurant.rating}</p>
      <Link to={`/booking/${restaurant.id}`}>
        <button>Book Table</button>
      </Link>
    </div>
  );
}

export default RestaurantDetails;