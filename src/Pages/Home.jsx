import React from "react";
import Footer from "./Footer";

const Home = () => {
  const houses = [
    { id: 1, title: "Modern Apartment in Hamar Weyne", price: 1200, location: "Mogadishu, Somalia", image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1000" },
    { id: 2, title: "Family Villa in Garowe", price: 2000, location: "Garowe, Somalia", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000" },
    { id: 3, title: "Cozy House in Hargeisa", price: 950, location: "Hargeisa, Somalia", image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1000" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-blue-600 text-white text-center py-16 pt-5">
        <h1 className="text-4xl font-bold">Find Your Dream Home 🏡</h1>
        <p className="mt-3 text-lg">Browse through our best available houses for rent in Somalia</p>
        <div className="mt-6">
          <input type="text" placeholder="Search by city or location" className="px-4 py-2 rounded-l-md text-black" />
          <button className="px-4 py-2 bg-white text-blue-600 font-semibold rounded-r-md">Search</button>
        </div>
      </section>

      {/* Featured Houses Section */}
      <section className="max-w-6xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">Featured Houses</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {houses.map((house) => (
            <div key={house.id} className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition">
              <img src={house.image} alt={house.title} className="w-full h-56 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{house.title}</h3>
                <p className="text-gray-600">{house.location}</p>
                <p className="text-blue-600 font-bold mt-2">${house.price} / month</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto p-6 mt-12 bg-gray-100 rounded-2xl">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">About Us 🏡</h2>
        <p className="text-gray-700 text-center max-w-3xl mx-auto">
          Welcome to Somali House Rental — your trusted platform for finding and renting beautiful homes across Somalia.
          We help you find apartments, villas, and cozy houses quickly and safely.
        </p>
      </section>

      {/* Contact Section */}
      <section className="max-w-6xl mx-auto p-6 mt-12 bg-blue-50 rounded-2xl">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">Contact Us 📩</h2>
        <div className="max-w-md mx-auto">
          <form className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full px-4 py-2 rounded-md border border-gray-300" />
            <input type="email" placeholder="Your Email" className="w-full px-4 py-2 rounded-md border border-gray-300" />
            <textarea placeholder="Your Message" rows="4" className="w-full px-4 py-2 rounded-md border border-gray-300"></textarea>
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">Send Message</button>
          </form>
          <p className="text-center text-gray-700 mt-4">
            📍 Mogadishu, Somalia | 📞 +252 61 234 5678 | ✉️ info@houserental.so
          </p>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
