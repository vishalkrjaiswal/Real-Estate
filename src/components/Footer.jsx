import React from "react";

function Footer() {
  return (
    <footer className="bg-blue-950 text-white pt-16 pb-8">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-6 gap-8 text-sm">

          <div>
            <h3 className="font-semibold mb-3">BUY</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Properties for Sale</li>
              <li>Guide to Buying</li>
              <li>Signature Collection</li>
              <li>Mortgages</li>
              <li>Property Management</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">SELL</h3>
            <ul className="space-y-2 text-gray-300">
              <li>List your Property</li>
              <li>Guide to Selling</li>
              <li>Book a Valuation</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">OFF PLAN</h3>
            <ul className="space-y-2 text-gray-300">
              <li>New Projects</li>
              <li>Guide to Buying Off Plan</li>
              <li>Top Developers</li>
              <li>Branded Residences</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">RENT</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Properties to Rent</li>
              <li>Short Term Rentals</li>
              <li>Property Management</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">SERVICES</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Leasing</li>
              <li>Mortgages</li>
              <li>Snagging & Inspection</li>
              <li>Holiday Homes</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">ABOUT</h3>
            <ul className="space-y-2 text-gray-300">
              <li>About Us</li>
              <li>Careers</li>
              <li>Our Awards</li>
              <li>Blog</li>
            </ul>
          </div>

        </div>

        {/* ===== LINE ===== */}
        <div className="border-t border-gray-700 my-10"></div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="text-sm text-gray-300">
            <p>Privacy Policy / Terms & Conditions / Sitemap</p>
            <p className="mt-2">
              Copyright © 2026 GrowVista Property Real Estate
            </p>
          </div>
        </div>

      </div>

    </footer>
  );
}

export default Footer;