import React, { useState } from "react";
import img1 from "../assets/abc.webp"
import ch from "../assets/sar1.webp"
import c from "../assets/c.webp"
import dothi from "../assets/dothi.jpg"
const Collections = () => {
  // Sample data (replace with API later)
  const products = [
    {
      id: 1,
      name: "Kanchipuram Silk Saree",
      category: "Sarees",
      price: 2500,
      color: "Red",
      fabric: "Silk",
      img: img1,
    },
    {
      id: 2,
      name: "Chennai Cotton Kurti",
      category: "Kurtis",
      price: 1200,
      color: "Blue",
      fabric: "Cotton",
      img: c,
    },
    {
      id: 3,
      name: "Madurai Sungudi Saree",
      category: "Sarees",
      price: 1800,
      color: "Green",
      fabric: "Cotton",
      img: ch,
    },
    {
      id: 4,
      name: "Trichy Men’s Dhoti",
      category: "Men’s Wear",
      price: 900,
      color: "White",
      fabric: "Cotton",
      img: dothi,
    },
  ];

  // Filters
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sort, setSort] = useState("popularity");
  const [search, setSearch] = useState("");

  const categories = ["All", "Sarees", "Kurtis", "Men’s Wear", "Kids Wear"];

  // Filtering + Sorting Logic
  let filteredProducts = products.filter((p) =>
    selectedCategory === "All" ? true : p.category === selectedCategory
  );

  // Search filter
  filteredProducts = filteredProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (sort === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "new") {
    filteredProducts = [...filteredProducts].reverse(); // mock latest first
  }

  return (
    <section id="collections" className="py-16 bg-gradient-to-br from-[#4b1e1e] via-[#7a2e2e] to-[#d4af37]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-white drop-shadow-lg">
          Collections
        </h2>

        {/* Search + Filters + Sort */}
        <div className="flex flex-col gap-4 mb-8">
          {/* Search Box */}
          <div className="relative max-w-md mx-auto md:mx-0">
            <input
              type="text"
              placeholder=" Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-2 pl-10 rounded-lg border focus:ring-2 bg-white focus:ring-yellow-400 outline-none text-[#4b1e1e]"
            />
            <span className="absolute left-3 top-2.5 text-gray-500">🔍</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Category Filter */}
            <div className="flex gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border ${
                    selectedCategory === cat
                      ? "bg-[#4b1e1e] text-white"
                      : "bg-white text-[#4b1e1e] border-[#4b1e1e]"
                  } transition`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <select
              onChange={(e) => setSort(e.target.value)}
              value={sort}
              className="px-4 py-2 border rounded-lg text-sm text-[#4b1e1e]"
            >
              <option value="popularity">Sort by Popularity</option>
              <option value="new">Newest First</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              className="bg-white rounded-xl shadow hover:shadow-xl overflow-hidden group transition"
            >
              <img
                src={prod.img}
                alt={prod.name}
                className="w-full h-52 object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-[#4b1e1e]">
                  {prod.name}
                </h3>
                <p className="text-sm text-gray-600">{prod.fabric}</p>
                <p className="text-[#4b1e1e] font-bold mt-2">
                  ₹{prod.price.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination (Static Example) */}
        <div className="flex justify-center mt-10 gap-2">
          <button className="px-4 py-2 border rounded-lg text-sm">1</button>
          <button className="px-4 py-2 border rounded-lg text-sm bg-[#4b1e1e] text-white">
            2
          </button>
          <button className="px-4 py-2 border rounded-lg text-sm">3</button>
        </div>
      </div>
    </section>
  );
};

export default Collections;
