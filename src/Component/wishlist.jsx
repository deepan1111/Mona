import React from "react";
// import img1 from "../"
import img1 from "../assets/abc.webp"
import image1 from "../assets/premium-quality-cotton-kurti-manufacturers-in-chennai-2025-06-10_09_57_44 (1).jpeg"
import a1 from "../assets/a1.jpg"
import r from "../assets/R.png"
import k from "../assets/kid.jpg"
import s from "../assets/sar1.webp"

import dothi from "../assets/dothi.jpg"
const Wishlist = () => {
  const items = [
    {
      id: 1,
      name: "Kanchipuram Silk Saree",
      price: 2500,
      img: img1, // Replace with one of the high-quality images above
    },
    {
      id: 2,
      name: "Chennai Cotton Kurti",
      price: 1200,
      img: image1, // Replace with a suitable Kurti image
    },
    {
      id: 3,
      name: "Madurai Sungudi Saree",
      price: 1800,
      img: s, // Another textile-rich visual
    },
    {
      id: 4,
      name: "Trichy Men’s Dhoti",
      price: 900,
      img: dothi, // Use a real Dhoti visual
    },
  ];

  return (
    <section className="py-16 bg-[#4b1e1e] text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Wishlist ❤️</h2>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-lg bg-[#f8b500] text-[#4b1e1e] font-semibold hover:opacity-90 transition">
              Share Wishlist !
            </button>
            <button className="px-4 py-2 rounded-lg border border-white hover:bg-white hover:text-[#4b1e1e] transition">
              Clear All
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow hover:shadow-xl transition text-gray-800">
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-[#4b1e1e]">{item.name}</h3>
                <p className="text-sm text-gray-600">
                  ₹{item.price.toLocaleString()}
                </p>
                <button className="mt-3 px-3 py-1 rounded-lg border border-[#4b1e1e] text-[#4b1e1e] hover:bg-[#4b1e1e] hover:text-white transition">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        {items.length === 0 && (
          <p className="text-gray-200 mt-8">Your wishlist is empty. Start adding your favorites!</p>
        )}
      </div>
    </section>
  );
};

export default Wishlist;
