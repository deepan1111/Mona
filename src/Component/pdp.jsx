import React, { useState } from "react";

const ProductDetails = () => {
  // Mock Product Data
  const product = {
    title: "Kanchipuram Silk Saree",
    brand: "Mona Textiles",
    fabric: "Pure Silk",
    weave: "Handwoven",
    work: "Zari Embroidery",
    price: 2499,
    offerPrice: 1999,
    colors: ["#b91c1c", "#1e40af", "#065f46"], // red, blue, green
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1603251584375-c2f8b1c0d4a3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1603252109303-2751441f2980?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1612336307429-8b40aa3c9e3b?auto=format&fit=crop&w=800&q=80",
    ],
  };

  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left: Image Gallery */}
        <div>
          <div className="w-full h-[450px] bg-white rounded-xl shadow flex items-center justify-center overflow-hidden">
            <img
              src={selectedImage}
              alt={product.title}
              className="object-cover w-full h-full hover:scale-105 transition duration-500"
            />
          </div>

          {/* Thumbnail Images */}
          <div className="flex gap-4 mt-4">
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt="thumb"
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 ${
                  selectedImage === img ? "border-[#4b1e1e]" : "border-gray-200"
                }`}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
        </div>

        {/* Right: Product Info */}
        <div>
          <h2 className="text-3xl font-bold text-[#4b1e1e]">{product.title}</h2>
          <p className="text-gray-600 mt-1">Brand: {product.brand}</p>
          <p className="text-gray-600">Fabric: {product.fabric}</p>
          <p className="text-gray-600">Weave: {product.weave}</p>
          <p className="text-gray-600">Work: {product.work}</p>

          {/* Price + Offers */}
          <div className="mt-4">
            <p className="text-2xl font-bold text-[#4b1e1e]">
              ₹{product.offerPrice.toLocaleString()}
            </p>
            <p className="text-gray-500 line-through">
              ₹{product.price.toLocaleString()}
            </p>
            <p className="text-green-600 font-semibold">20% OFF + Free Shipping</p>
          </div>

          {/* Color Variants */}
          <div className="mt-6">
            <h4 className="font-semibold text-gray-700 mb-2">Colors:</h4>
            <div className="flex gap-3">
              {product.colors.map((c, i) => (
                <button
                  key={i}
                  className={`w-8 h-8 rounded-full border-2 ${
                    selectedColor === c ? "border-[#4b1e1e]" : "border-gray-300"
                  }`}
                  style={{ backgroundColor: c }}
                  onClick={() => setSelectedColor(c)}
                ></button>
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mt-6">
            <h4 className="font-semibold text-gray-700 mb-2">Sizes:</h4>
            <div className="flex gap-3">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  className={`px-4 py-2 rounded-lg border ${
                    selectedSize === s
                      ? "bg-[#4b1e1e] text-white"
                      : "bg-white text-[#4b1e1e] border-[#4b1e1e]"
                  }`}
                  onClick={() => setSelectedSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex gap-4">
            <button className="px-6 py-3 bg-[#f8b500] text-[#4b1e1e] font-semibold rounded-lg hover:bg-[#e6a700] transition">
              Add to Cart
            </button>
            <button className="px-6 py-3 bg-[#4b1e1e] text-white font-semibold rounded-lg hover:opacity-90 transition">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
