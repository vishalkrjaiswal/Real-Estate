import React, { useState } from "react";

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

  return (
    <header className="w-full bg-white shadow relative z-50">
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
              <button className="text-gray-700 hover:text-blue-500 text-sm">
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
          <button className="text-sm text-gray-600 hover:text-blue-500">
            USD ▾
          </button>
          <button className="px-4 py-1 border rounded-md text-sm hover:bg-gray-100">
            Login
          </button>
          <button className="px-4 py-1 border rounded-md text-sm hover:bg-gray-100">
            List Your Property
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
