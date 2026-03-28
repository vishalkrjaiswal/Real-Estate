import React, { useState } from "react";
import realState from "../assets/Real State.jpg";

const properties = [
  {
    id: 1,
    price: "USD 245,021",
    title: "Lagoon Views | Vacant | High Floor | Investor Deal",
    location: "Azizi Mirage 1, Dubai Studio City, Dubai",
    type: "Apartment",
    sqft: 608,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
  },
  {
    id: 2,
    price: "USD 2,272,708",
    title: "Burj View | Mall Connection | Upgraded",
    location: "Zabeel 2, Zabeel, Dubai",
    type: "Apartment",
    sqft: "1,768",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
  },
  {
    id: 3,
    price: "USD 1,361,229",
    title: "Luxury 2BR | Corner Unit | Burj Views | Hilton Branded",
    location: "Mada'in Residence, Dubai Hills Estate, Dubai",
    type: "Apartment",
    sqft: "1,418",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
  }
];

const services = [
  {
    title: "Connect with a Specialist",
    description: "Access our team of expert agents ready to assist you.",
  },
  {
    title: "List Your Property",
    description: "Get the best value with expert marketing strategies.",
  },
  {
    title: "Download Report",
    description: "Get latest Dubai real estate market report.",
  },
  {
    title: "Explore Projects",
    description: "Find your ideal property from our portfolio.",
  },
];

const testimonials = [
  {
    name: "Bashar Maslaha",
    time: "3 months ago",
    title: "An Honest Approach to Real Estate",
    desc: "I worked with Zeinab Haidar, it was an exceptional experience. She combines deep market knowledge with genuine care for her clients. She guided me through every step and made the process smooth and stress-free.",
  },
  {
    name: "Anadia Mishra",
    time: "3 months ago",
    title: "Expert Guidance and Value-Driven Solutions",
    desc: "I have worked with Mr Khaled Redha for buying a property in UAE. He is an exceptional individual and highly astute property professional. His dedication and insights made a huge difference.",
  },
  {
    name: "Violin Lee",
    time: "5 months ago",
    title: "A Supportive and Professional Experience",
    desc: "Working with Nasreldin was a great experience. Finding the right apartment wasn't always easy, but he stayed patient and professional. He ensured I got the best deal possible.",
  },
];

function HomePage() {
  const [activeFilter, setActiveFilter] = useState("For Sale");
  const [expandedIndex, setExpandedIndex] = useState(null);

  const filters = ["For Sale", "For Rent", "Off Plan"];

  const toggleText = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div>
      {/* Hero Section */}
      <section
        className="h-screen w-full bg-cover bg-center flex items-center justify-center relative"
        style={{ backgroundImage: `url(${realState})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="relative text-white text-4xl font-bold z-10 text-center px-4">
          Welcome to GrowVista Property
        </h1>
      </section>

      {/* Services Section */}
      <div className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <h1 className="text-4xl font-bold text-blue-900 mb-10 max-w-3xl">
            Dubai real estate solutions focused around excellent customer service.
          </h1>
          <div className="grid md:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="border p-6 rounded-lg hover:shadow-md transition-shadow">
                <h3 className="font-semibold mb-2">{service.title}</h3>
                <p className="text-sm text-gray-500">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Explore Properties Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-[#1a2b4c] mb-6">Explore Property in Dubai.</h2>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex gap-3">
                {filters.map(filter => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-6 py-2 border rounded text-sm font-medium transition-colors ${
                      activeFilter === filter 
                        ? "border-[#1a2b4c] text-[#1a2b4c] bg-gray-50" 
                        : "border-gray-200 text-gray-500 hover:border-gray-300"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
              <button className="bg-[#e4642c] hover:bg-[#d05724] text-white px-8 py-2.5 rounded text-sm font-semibold transition-colors">
                View more
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map(property => (
              <div key={property.id} className="border border-gray-100 rounded-lg overflow-hidden hover:shadow-xl transition-shadow bg-white flex flex-col">
                <div className="relative h-64 group cursor-pointer">
                  <img 
                    src={property.image} 
                    alt={property.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80"></div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-[17px] font-bold text-[#1a2b4c]">{property.price}</h3>
                  </div>
                  
                  <p className="text-[13px] text-gray-600 mb-1 line-clamp-1">{property.title}</p>
                  
                  <div className="flex items-center gap-1 mb-4">
                    <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    <p className="text-[12px] text-gray-400 truncate">{property.location}</p>
                  </div>

                  <div className="flex items-center gap-3 text-[13px] font-medium text-[#1a2b4c] mb-6 pt-2 justify-between">
                    <span>{property.type}</span>
                    <div className="h-3 w-px bg-gray-300"></div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
                      <span>{property.sqft} sq ft</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-auto">
                    <button className="flex items-center justify-center gap-1.5 py-2 rounded bg-gray-50 hover:bg-gray-100 text-[12px] font-semibold text-[#1a2b4c] transition-colors">
                      Email
                    </button>
                    <button className="flex items-center justify-center gap-1.5 py-2 rounded bg-gray-50 hover:bg-gray-100 text-[12px] font-semibold text-[#1a2b4c] transition-colors">
                      Call
                    </button>
                    <button className="flex items-center justify-center gap-1.5 py-2 rounded bg-green-50 hover:bg-green-100 text-[12px] font-semibold text-green-700 transition-colors">
                      WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-blue-900 mb-10">
            Why Our Clients Trust Us
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((item, index) => {
              const isExpanded = expandedIndex === index;
              const shortText = item.desc.slice(0, 100) + "...";

              return (
                <div
                  key={index}
                  className="border rounded-lg p-6 bg-white hover:shadow-md transition"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      👤
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{item.name}</p>
                      <p className="text-gray-400 text-xs">{item.time}</p>
                    </div>
                  </div>

                  <div className="text-orange-400 mb-2">★★★★★</div>

                  <h3 className="font-semibold mb-2 text-sm">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {isExpanded ? item.desc : shortText}
                    <span
                      onClick={() => toggleText(index)}
                      className="text-blue-500 cursor-pointer ml-1"
                    >
                      {isExpanded ? "less" : "more"}
                    </span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-blue-900 mb-4">
              Speak with our Real Estate specialists today
            </h2>

            <p className="text-gray-600 mb-8">
              Get in touch for tailored guidance from our expert team. We're
              committed to assisting you through each phase of your journey.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div>
                  <p className="font-semibold">WhatsApp</p>
                  <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="text-orange-500 cursor-pointer">
                    Click to WhatsApp
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-orange-500">+91 99XXXXXXXX</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-orange-500">
                    info@growvista.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="text-sm text-gray-600">Name</label>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full border p-2 rounded mt-1"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600">Email</label>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full border p-2 rounded mt-1"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600">Phone</label>
                <input
                  type="text"
                  placeholder="+91"
                  className="w-full border p-2 rounded mt-1"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600">
                  Preferred Language
                </label>
                <select className="w-full border p-2 rounded mt-1">
                  <option>English</option>
                  <option>Hindi</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-gray-600">Message</label>
                <textarea
                  rows="4"
                  placeholder="Share any additional information"
                  className="w-full border p-2 rounded mt-1"
                ></textarea>
              </div>
              <button className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition">
                Submit Details
              </button>
              <p className="text-xs text-gray-400">
                By clicking Submit, you agree to our Terms & Conditions and Privacy Policy.
              </p>
            </form>
          </div>
        </div>
      </div>
      {/* Features Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-10">
            Dubai's Premier Property Marketplace
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border rounded-lg p-6 hover:shadow-md transition">
              <h3 className="font-semibold mb-2">
                Exclusive Access to Prime Properties
              </h3>
              <p className="text-gray-500 text-sm">
                Gain priority access to exclusive listings and off-plan developments in Dubai's top markets.
              </p>
            </div>
            <div className="border rounded-lg p-6 hover:shadow-md transition">
              <h3 className="font-semibold mb-2">
                Proven Track Record of Success
              </h3>
              <p className="text-gray-500 text-sm">
                Achieve your goals with our trusted expertise, delivering results for investors, buyers, and sellers.
              </p>
            </div>
            <div className="border rounded-lg p-6 hover:shadow-md transition">
              <h3 className="font-semibold mb-2">
                Expert Guidance in Dubai's Market
              </h3>
              <p className="text-gray-500 text-sm">
                Make informed, profitable decisions with our strategic insights into Dubai's real estate market.
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default HomePage;