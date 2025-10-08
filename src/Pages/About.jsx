import React from "react";
import Footer from "./Footer";

const About = () => {
  return (
    <>
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
        About Us 🏡
      </h1>

      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* 🖼️ Sawir */}
        <img
          src="https://images.unsplash.com/photo-1560184897-ae75f418493e?w=1000"
          alt="About our company"
          className="rounded-2xl shadow-md"
        />

        {/* 📝 Qoraalka */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            We Help You Find Your Dream Home
          </h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            Welcome to <strong>Somali House Rental</strong> — your trusted
            platform for finding and renting beautiful homes across Somalia.
            Whether you’re looking for a modern apartment in Mogadishu or a
            peaceful villa in Hargeisa, we’ve got you covered.
          </p>

          <p className="text-gray-700 mb-4 leading-relaxed">
            Our mission is to make renting easier, faster, and more transparent
            for everyone. We connect landlords and tenants directly, helping
            both sides save time and money.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Our team works hard every day to ensure you get updated listings,
            fair prices, and trustworthy service. We believe that everyone
            deserves a comfortable place to call home.
          </p>
        </div>
      </div>

      {/* 💡 Qayb kale */}
      <div className="mt-12 bg-blue-50 rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          Why Choose Us?
        </h2>
        <p className="text-gray-700 max-w-3xl mx-auto">
          ✅ Wide selection of verified houses <br />
          ✅ Simple and user-friendly interface <br />
          ✅ Transparent pricing with no hidden fees <br />
          ✅ Local support team ready to assist you
        </p>
      </div>
    </div>

  <Footer/>
    
    </>
    
  );
};

export default About;
