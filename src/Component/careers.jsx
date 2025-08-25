import React from "react";

const Careers = () => {
  const jobs = [
    {
      title: "Sales Executive",
      location: "Coimbatore, TN",
      type: "Full-time",
    },
    {
      title: "Textile Designer",
      location: "Erode, TN",
      type: "Full-time",
    },
    {
      title: "Store Manager",
      location: "Salem, TN",
      type: "Full-time",
    },
  ];

  return (
    <section id="careers" className="py-16 bg-[#4b1e1e] text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#f8b500]">
          Careers @ Mona Textiles 💼
        </h2>

        {/* Job Openings */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {jobs.map((job, i) => (
            <div
              key={i}
              className="bg-white text-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-[#4b1e1e] mb-2">
                {job.title}
              </h3>
              <p className="text-gray-600">{job.location}</p>
              <p className="text-sm font-medium text-[#f8b500]">{job.type}</p>
              <button className="mt-4 px-5 py-2 bg-[#f8b500] text-[#4b1e1e] font-semibold rounded-lg hover:bg-[#e6a700] transition">
                Apply Now
              </button>
            </div>
          ))}
        </div>

        {/* Apply Form + HR Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Apply Form */}
          <div className="bg-white text-gray-800 p-6 rounded-xl shadow-lg border-t-4 border-[#f8b500]">
            <h3 className="text-xl font-semibold text-[#4b1e1e] mb-4">
              Apply Now
            </h3>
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
              <input
                type="file"
                className="w-full px-4 py-2 border rounded-lg text-sm text-gray-600 cursor-pointer focus:ring-2 focus:ring-[#f8b500] outline-none"
              />
              <textarea
                rows="4"
                placeholder="Why should we hire you?"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#f8b500] outline-none"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#f8b500] to-[#c59b08] text-[#4b1e1e] py-2 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Submit Application
              </button>
            </form>
          </div>

          {/* HR Contact */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-[#f8b500]">
              HR Contact
            </h3>
            <p>
              <strong>Email:</strong> hr@monatextiles.com
            </p>
            <p>
              <strong>Phone:</strong> +91 98765 67890
            </p>
            <p>
              <strong>Location:</strong> Coimbatore Head Office
            </p>
            <div className="p-4 bg-[#f8b500]/10 rounded-lg border border-[#f8b500]">
              <p className="text-sm italic text-gray-200">
                “We are always looking for passionate people to join our family
                at Mona Textiles. Let’s weave success together.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Careers;
