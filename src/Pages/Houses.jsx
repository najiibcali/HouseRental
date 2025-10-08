import React, { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "./Footer";

const Houses = () => {
  const housesData = [
    {
      id: 1,
      title: "Modern Apartment in Hamar Weyne",
      price: 1200,
      location: "Mogadishu, Somalia",
      image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1000",
    },
    {
      id: 2,
      title: "Family Villa in Garowe",
      price: 2000,
      location: "Garowe, Somalia",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000",
    },
    {
      id: 3,
      title: "Cozy House in Hargeisa",
      price: 950,
      location: "Hargeisa, Somalia",
      image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1000",
    },
    {
      id: 4,
      title: "Luxury Villa in Kismayo",
      price: 2800,
      location: "Kismayo, Somalia",
      image: "https://i.pinimg.com/736x/96/9e/29/969e29466c4040aa181f7d80e6cac331.jpg",
    },
    {
      id: 5,
      title: "Beach House in Bosaso",
      price: 1600,
      location: "Bosaso, Somalia",
      image: "https://i.pinimg.com/474x/06/41/31/0641318031d3bc8bf0bc3f25e699d9a3.jpg",
    },
    {
      id: 6,
      title: "Simple Apartment in Baidoa",
      price: 850,
      location: "Baidoa, Somalia",
      image: "https://i.pinimg.com/736x/da/09/66/da0966c629589e99965675c85c564fe8.jpg",
    },
  ];

  
  const [search, setSearch] = useState("");

  
  const filteredHouses = housesData.filter((house) =>
    house.title.toLowerCase().includes(search.toLowerCase()) ||
    house.location.toLowerCase().includes(search.toLowerCase())
  );

  return ( <>
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">
        Available Houses for Rent 🏘️
      </h1>

      {/* 🔍 Search Bar */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search by city or title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-l-md px-4 py-2 w-72 focus:outline-none"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700">
          Search
        </button>
      </div>

      {/* 🏠 Guryaha la helay */}
      {filteredHouses.length > 0 ? (
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
          {filteredHouses.map((house) => (
            <div
              key={house.id}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <img
                src={house.image}
                alt={house.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold">{house.title}</h2>
                <p className="text-gray-600">{house.location}</p>
                <p className="text-blue-600 font-bold mt-2">
                  ${house.price} / month
                </p>

                <Link to={`/house/${house.id}`}>
                  <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-10">
          No houses found matching “{search}”
        </p>
      )}
    </div>

    <Footer/>
    </>
  );
};

export default Houses;
