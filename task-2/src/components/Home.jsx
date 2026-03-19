import React, { useState } from "react";
import restaurantsData from "../data/restaurants";
import { Link } from "react-router-dom";

function Home() {
  const [search, setSearch] = useState("");

  const filteredRestaurants = restaurantsData.filter((res) =>res.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Restaurant List</h1>

      <input type="text" placeholder="Search restaurant..." value={search} onChange={(e) => setSearch(e.target.value)}/>
      {filteredRestaurants.map((res) => (<div key={res.id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <h3>{res.name}</h3>
          <p>{res.cuisine}</p>
          <p>{res.rating}</p>

          <Link to={`/restaurant/${res.id}`}>
            <button>View</button>
          </Link>
        </div>))}
    </div>
  );
}

export default Home;