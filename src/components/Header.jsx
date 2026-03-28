import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const menuData = {
  Buy: {
    title: "Properties for Sale in Dubai",
    sections: [
      {
        heading: "Properties by Type",
        items: [
          "Apartments",
          "Penthouses",
          "Villas",
          "Commercial",
          "Townhouses",
          "See All Properties",
        ],
      },
      {
        heading: "Buyer Resources",
        items: [
          "Buyer's Guide",
          "Signature by Provident",
          "Mortgage",
          "Snagging & Inspection",
        ],
      },
    ],
  },

  Rent: {
    title: "Properties for Rent",
    sections: [
      {
        heading: "Popular Rentals",
        items: ["Apartments", "Villas", "Short Term", "Commercial"],
      },
      {
        heading: "Resources",
        items: ["Tenant Guide", "Rental Agreement", "FAQs"],
      },
    ],
  },

  Projects: {
    title: "New Projects",
    sections: [
      {
        heading: "Project Types",
        items: [
          "Apartments",
          "Penthouses",
          "Villas",
          "Commercial",
          "Townhouses",
        ],
      },
    ],
  },

  Developers: {
    title: "Developers",
    sections: [
      {
        heading: "Top Developers",
        items: ["Emaar", "Damac", "Nakheel"],
      },
    ],
  },

  Areas: {
    title: "Explore Areas",
    sections: [
      {
        heading: "Popular Areas",
        items: ["Downtown", "Marina", "Palm Jumeirah"],
      },
    ],
  },

  Services: {
    title: "Our Services",
    sections: [
      {
        heading: "What We Offer",
        items: ["Home Loan", "Legal Help", "Consultation"],
      },
    ],
  },

  More: {
    title: "More Options",
    sections: [
      {
        heading: "Company",
        items: ["About Us", "Contact", "Careers"],
      },
    ],
  },
};

function Header() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="h-15 w-full bg-white shadow fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold">
          GrowVista Property
        </div>

        <nav className="hidden md:flex gap-6">
          {Object.keys(menuData).map((menu) => (
            <div
              key={menu}
              className="relative"
              onMouseEnter={() => setActiveMenu(menu)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button 
                className="text-gray-700 hover:text-blue-500 text-sm"
                onClick={() => menu === "Buy" && navigate("/buy")}
              >
                {menu}
              </button>
              {activeMenu === menu && (
                <div className="absolute left-0 top-10 w-[520px] bg-white shadow-xl rounded-lg p-6">
                  <h2 className="text-lg font-semibold mb-4">
                    {menuData[menu].title}
                  </h2>

                  {menuData[menu].sections.map((section, index) => (
                    <div key={index} className="mb-4">
                      <p className="text-gray-400 text-sm mb-2">
                        {section.heading}
                      </p>
                      <div className="grid grid-cols-2 gap-3 text-gray-700">
                        {section.items.map((item) => (
                          <p
                            key={item}
                            className="hover:text-blue-500 cursor-pointer text-sm"
                          >
                            {item}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden md:block text-sm text-gray-600 hover:text-blue-500">
            USD ▾
          </button>
          <button className="hidden md:block px-4 py-1 border rounded-md text-sm hover:bg-gray-100">
            Login
          </button>
          <button className="hidden md:block px-4 py-1 border rounded-md text-sm hover:bg-gray-100">
            List Your Property
          </button>
          
          <button 
            className="md:hidden p-2 text-gray-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t px-6 py-4">
          <nav className="flex flex-col gap-4">
            {Object.keys(menuData).map((menu) => (
              <div key={menu} className="border-b pb-2">
                <button 
                  className="w-full text-left font-semibold text-gray-700 font-medium"
                  onClick={() => {
                    if (menu === "Buy") {
                      navigate("/buy");
                    } else {
                      setActiveMenu(activeMenu === menu ? null : menu);
                    }
                  }}
                >
                  {menu}
                </button>
                {activeMenu === menu && (
                  <div className="mt-2 pl-4 text-sm text-gray-600 flex flex-col gap-2">
                    {menuData[menu].sections.map((section, idx) => (
                      <div key={idx}>
                        <p className="font-semibold text-gray-400 mt-2">{section.heading}</p>
                        {section.items.map((item) => (
                          <p key={item} className="mt-1">{item}</p>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="flex flex-col gap-2 mt-4">
              <button className="text-left text-sm text-gray-600">USD ▾</button>
              <button className="w-full border py-2 rounded-md hover:bg-gray-100">Login</button>
              <button className="w-full border py-2 rounded-md hover:bg-gray-100">List Your Property</button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
