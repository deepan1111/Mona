import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-16 bg-[#4b1e1e] text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#f8b500]">
          Get in Touch 📞
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-[#f8b500]">
              Mona Textiles
            </h3>
            <div className="space-y-2 text-gray-200">
              <p>
                <strong>Address:</strong> 45, Bazaar Street, Coimbatore, Tamil Nadu
              </p>
              <p>
                <strong>Phone:</strong> +91 98765 43210
              </p>
              <p>
                <strong>Email:</strong> monatextiles@gmail.com
              </p>
              <p>
                <strong>Working Hours:</strong> Mon – Sat, 10:00 AM – 8:00 PM
              </p>
            </div>
            <div className="pt-4 border-t border-gray-600">
              <p className="italic text-[#f8b500] font-medium">
                “Vannangalin Varnajalam – Save Farmers! Save Farming!!”
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white text-gray-800 p-6 rounded-xl shadow-lg border-t-4 border-[#f8b500]">
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#f8b500] outline-none"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#f8b500] outline-none"
              />
              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#f8b500] outline-none"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#f8b500] to-[#c59b08] text-[#4b1e1e] py-2 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
