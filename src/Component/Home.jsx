

import React, { useState } from "react";
import logo from "../assets/logofin.png";
import { useNavigate } from "react-router-dom";
import Contact from "../Component/contact"
import Collections from "./Collections";
import About from "./about";
import Careers from "./careers";
import Wishlist from "./wishlist";
import Pdp from "./pdp";
import img1 from "../assets/abc.webp"
import image1 from "../assets/premium-quality-cotton-kurti-manufacturers-in-chennai-2025-06-10_09_57_44 (1).jpeg"
import a1 from "../assets/a1.jpg"
import r from "../assets/R.png"
import k from "../assets/kid.jpg"
const Home = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  // Categories


  // Offers
  const offers = [
    {
      title: "Festive Sarees",
      discount: "40% OFF",
      img: img1,
    },
    {
      title: "Designer Kurtis",
      discount: "30% OFF",
      img: image1,
    },
    {
      title: "Men’s Ethnic Wear",
      discount: "50% OFF",
      img: r,
    },
  ];

  // Products
  const products = [
    {
      name: "Elegant Silk Saree",
      price: "₹2,499",
      img: img1,
    },
    {
      name: "Designer Kurti",
      price: "₹1,299",
      img: a1,
    },
    {
      name: "Men’s Ethnic Jacket",
      price: "₹1,999",
      img: r,
    },
    {
      name: "Kids Festive Wear",
      price: "₹1,199",
      img: k,
    },
  ];

  // Testimonials
  const testimonials = [
    {
      name: "Lakshmi",
      role: "Customer",
      feedback:
        "The silk saree I bought from Mona Textiles was so beautiful. Perfect for festival season, with excellent quality and design!",
      img: "https://randomuser.me/api/portraits/women/75.jpg",
    },
    {
      name: "Arjun",
      role: "Customer",
      feedback:
        "I ordered a traditional men's jacket for a wedding. Everyone loved it! Great quality, fair price, and on-time delivery.",
      img: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      name: "Meena",
      role: "Customer",
      feedback:
        "The kurti collection was really nice. Colors were vibrant and the fit was very comfortable. Will definitely shop again!",
      img: "https://randomuser.me/api/portraits/women/65.jpg",
    },
  ];

  return (
    <div>
      {/* Navbar */}
      <header className="fixed w-full top-0 left-0 z-50 bg-[#4b1e1e] shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 md:py-4">
          <a href="#home" className="flex items-center gap-2">
            <img src={logo} alt="Mona Textiles" className="h-12 w-auto" />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {["Home", "Categories", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "")}`}
                  className="text-[#f5deb3] hover:text-white font-medium"
                >
                  {item}
                </a>
              )
            )}
          </nav>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-[#f5deb3] hover:text-white focus:outline-none"
          >
            {open ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Nav */}
        {open && (
          <div className="md:hidden bg-[#4b1e1e] shadow-md">
            <nav className="flex flex-col items-center gap-4 py-4">
              {["Home", "Categories", "New Arrivals", "Top Offers", "Testimonials", "Contact"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase().replace(" ", "")}`}
                    className="text-[#f5deb3] hover:text-white font-medium"
                  >
                    {item}
                  </a>
                )
              )}
            </nav>
          </div>
        )}
      </header>

     
   
<section
  id="home"
  className="relative min-h-[90vh] flex items-center justify-center text-center px-6 overflow-hidden"
>
  {/* Background Gradient */}
  <div className="absolute inset-0 bg-gradient-to-br from-[#4b1e1e] via-[#806200] to-[#0d5e36]"></div>
  {/* Overlay */}
  <div className="absolute inset-0 bg-black/40"></div>

  {/* Floating Glow Orbs */}
  <div className="absolute top-12 left-12 w-32 h-32 bg-[#f5deb3]/20 rounded-full blur-3xl animate-pulse"></div>
  <div className="absolute bottom-16 right-16 w-48 h-48 bg-[#f5deb3]/10 rounded-full blur-2xl animate-bounce"></div>

  {/* Content */}
  <div className="relative z-10 max-w-4xl mx-auto text-white">
    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 drop-shadow-xl">
      <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#f5deb3] via-yellow-200 to-[#f5deb3] animate-pulse">
        VANNANGALIN
      </span>
      <span className="block text-[#f5deb3] tracking-widest">
        VARNAJALAM
      </span>
    </h1>

    <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 text-gray-200 leading-relaxed">
      ✨ Celebrate Tamil Nadu’s rich tradition with a modern touch —  
      explore sarees, kurtis & men’s wear, crafted to make every festive moment timeless. ✨
    </p>

    {/* CTA Buttons */}
    <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
      <a
        href="#categories"
        className="px-8 py-3 rounded-full bg-[#f5deb3] text-[#4b1e1e] font-bold shadow-lg hover:scale-105 hover:bg-white transition-transform"
      >
        🛍️ Shop Now
      </a>
      <a
        href="#offers"
        className="px-8 py-3 rounded-full border-2 border-[#f5deb3] text-[#f5deb3] font-bold shadow-lg hover:bg-[#f5deb3] hover:text-[#4b1e1e] hover:scale-105 transition-transform"
      >
        🎉 View Offers
      </a>
    </div>
  </div>
</section>


      {/* Featured Categories */}
      <Collections/>
      {/* New Arrivals */}
      <section id="new" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-[#4b1e1e]">
            New Arrivals
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {products.map((product, i) => (
              <div
                key={i}
                className="group relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
              >
                <div className="overflow-hidden">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
                  <p className="text-[#4b1e1e] font-bold mt-1">{product.price}</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition">
                  <button className="px-5 py-2 bg-[#f5deb3] text-[#4b1e1e] font-semibold rounded-full shadow hover:bg-white transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Offers */}
      <section
        id="offers"
        className="py-16 bg-gradient-to-br from-[#4b1e1e] via-[#806200] to-[#0d5e36]"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white drop-shadow-lg">
            Top Offers 🎉
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offers.map((offer, i) => (
              <div
                key={i}
                className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
              >
                <img
                  src={offer.img}
                  alt={offer.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                  <h3 className="text-2xl font-bold mb-2">{offer.title}</h3>
                  <p className="text-3xl font-extrabold text-[#f5deb3]">
                    {offer.discount}
                  </p>
                  <button className="mt-4 px-5 py-2 bg-[#f5deb3] text-[#4b1e1e] rounded-full font-semibold hover:bg-white transition">
                    Shop Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#4b1e1e]">
            Our Happy Customers ✨
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition relative"
              >
                <div className="flex justify-center -mt-14 mb-4">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-20 h-20 rounded-full border-4 border-[#f5deb3] object-cover"
                  />
                </div>
                <p className="text-gray-600 italic mb-4 text-center">“{t.feedback}”</p>
                <h3 className="text-center text-lg font-semibold text-[#4b1e1e]">
                  {t.name}
                </h3>
                <p className="text-center text-sm text-gray-500">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* <Pdp/> */}
      <Wishlist/>
      <Careers/>
      <About/>
      <Contact/>


      
    </div>
  );
};

export default Home;
