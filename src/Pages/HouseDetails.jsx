import React from "react";
import { useParams } from "react-router-dom";
import Footer from "./Footer";

const houses = [
  {
    id: 1,
    title: "Modern Apartment in Hamar Weyne",
    price: 1200,
    location: "Mogadishu, Somalia",
    image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1000",
    description: "A beautiful modern apartment located in the heart of Hamar Weyne. Close to shops and beach.",
  },
  {
    id: 2,
    title: "Family Villa in Garowe",
    price: 2000,
    location: "Garowe, Somalia",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000",
    description: "Spacious villa perfect for families, includes 4 bedrooms and a private garden.",
  },
  {
    id: 3,
    title: "Cozy House in Hargeisa",
    price: 950,
    location: "Hargeisa, Somalia",
    image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1000",
    description: "Cozy and comfortable home in a peaceful neighborhood. Ideal for small families.",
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

const HouseDetails = () => {
  const { id } = useParams();
  const house = houses.find((h) => h.id === parseInt(id));

  if (!house) {
    return <p className="text-center mt-10">House not found </p>;
  }

  return ( <>
    <div className="max-w-4xl mx-auto p-6">
      <img
        src={house.image}
        alt={house.title}
        className="w-full h-80 object-cover rounded-2xl shadow-md"
      />
      <h1 className="text-3xl font-bold mt-4">{house.title}</h1>
      <p className="text-gray-600">{house.location}</p>
      <p className="text-blue-600 font-bold mt-2">${house.price} / month</p>
      <p className="mt-4 text-gray-700">{house.description}</p>
    </div>


    <Footer/>
    </>
  );
};

export default HouseDetails;
