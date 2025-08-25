import React from "react";

const AboutUs = () => {
  return (
    <section id="about" className="py-16 bg-[#4b1e1e] text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#f8b500]">
          About Mona Textiles
        </h2>

        {/* Brand Story */}
        <div className="space-y-6 text-lg leading-relaxed">
          <p>
            <span className="text-[#f8b500] font-semibold">Mona Textiles</span>{" "}
            has been a trusted name in the textile industry since its humble
            beginnings in <span className="font-semibold">Kolathur, Salem</span>.
            With a legacy rooted in tradition and a passion for quality, we have
            grown into a showroom that represents{" "}
            <span className="italic">“Vannangalin Varnajalam”</span> – the true
            spectrum of colors and culture.
          </p>
          <p>
            Located on <strong>Mettur Road, Kolathur Check Post</strong>, our
            showroom is known for delivering premium sarees, fabrics, and
            garments that celebrate Tamil Nadu’s weaving heritage.
          </p>
        </div>

        {/* Values & Mission */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#632525] p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold text-[#f8b500] mb-3">
              🧵 Craftsmanship
            </h3>
            <p className="text-gray-200">
              Every product is crafted with care, showcasing the artistry of
              Tamil Nadu’s traditional weaving techniques.
            </p>
          </div>
          <div className="bg-[#632525] p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold text-[#f8b500] mb-3">
              🌱 Sustainability
            </h3>
            <p className="text-gray-200">
              Our brand stands with farmers and artisans – promoting eco-friendly
              fabrics and ethical practices.
            </p>
          </div>
          <div className="bg-[#632525] p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold text-[#f8b500] mb-3">
              🏆 Legacy & Trust
            </h3>
            <p className="text-gray-200">
              With decades of trust, Mona Textiles is more than a showroom – it’s
              a symbol of tradition, fashion, and reliability.
            </p>
          </div>
        </div>

        {/* Tagline */}
        <div className="mt-12 text-center">
          <p className="text-[#f8b500] text-xl font-semibold uppercase">
            SAVE FARMERS! SAVE FARMING!!
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
