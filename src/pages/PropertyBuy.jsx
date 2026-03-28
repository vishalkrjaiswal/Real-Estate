import React, { useState } from "react";

const properties = [
  {
    id: 1,
    price: "USD 245,021",
    title: "Lagoon Views | Vacant | High Floor | Investor Deal",
    location: "Azizi Mirage 1, Dubai Studio City, Dubai",
    type: "Apartment",
    sqft: 608,
    beds: 1,
    baths: 1,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    description: "Stunning apartment with lagoon views, vacant and ready for immediate occupancy. High floor unit offering breathtaking views and excellent investment potential in Dubai Studio City."
  },
  {
    id: 2,
    price: "USD 2,272,708",
    title: "Burj View | Mall Connection | Upgraded",
    location: "Zabeel 2, Zabeel, Dubai",
    type: "Apartment",
    sqft: "1,768",
    beds: 3,
    baths: 2,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    description: "Luxurious apartment with spectacular Burj Khalifa views and direct mall connection. Upgraded with premium finishes and modern amenities in the prestigious Zabeel area."
  },
  {
    id: 3,
    price: "USD 1,361,229",
    title: "Luxury 2BR | Corner Unit | Burj Views | Hilton Branded",
    location: "Mada'in Residence, Dubai Hills Estate, Dubai",
    type: "Apartment",
    sqft: "1,418",
    beds: 2,
    baths: 2,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    description: "Elegant corner unit with stunning Burj views in Hilton-branded residence. Luxury 2-bedroom apartment offering world-class amenities and premium living in Dubai Hills Estate."
  }
];

function PropertyBuy() {
  const [savedProperties, setSavedProperties] = useState([]);
  const [expandedDescriptions, setExpandedDescriptions] = useState({});
  const [activeFilter, setActiveFilter] = useState("Any");
  const [sortBy, setSortBy] = useState("Most Recent");

  const toggleSave = (propertyId) => {
    setSavedProperties(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const toggleDescription = (propertyId) => {
    setExpandedDescriptions(prev => ({
      ...prev,
      [propertyId]: !prev[propertyId]
    }));
  };

  const statusFilters = ["Any", "Ready", "Off Plan"];
  const sortOptions = ["Most Recent", "Price: Low to High", "Price: High to Low", "Most Popular"];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-wrap gap-3 items-center">
            <input
              type="text"
              placeholder="Area, project or community"
              className="flex-1 min-w-[200px] border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            
            <select className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Property Type</option>
              <option>Apartment</option>
              <option>Villa</option>
              <option>Townhouse</option>
              <option>Penthouse</option>
            </select>
            
            <select className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Price</option>
              <option>Under 1M</option>
              <option>1M - 2M</option>
              <option>2M - 3M</option>
              <option>Above 3M</option>
            </select>
            
            <select className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Beds</option>
              <option>Studio</option>
              <option>1 Bed</option>
              <option>2 Beds</option>
              <option>3 Beds</option>
              <option>4+ Beds</option>
            </select>
            
            <select className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Size</option>
              <option>Under 100 sq m</option>
              <option>100 - 200 sq m</option>
              <option>200 - 400 sq m</option>
              <option>Above 400 sq m</option>
            </select>
            
            <button className="border px-4 py-2 rounded-lg hover:bg-gray-100 transition">
              Filters
            </button>
            
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Search
            </button>
            
            <button className="border px-4 py-2 rounded-lg hover:bg-gray-100 transition">
              Save
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="hover:text-blue-600 cursor-pointer">Home</span>
          <span>›</span>
          <span className="hover:text-blue-600 cursor-pointer">Properties for sale in Dubai</span>
        </div>
      </div>

   
      <div className="max-w-7xl mx-auto px-6 pb-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Property for Sale in Dubai | Buy Dubai Properties
              </h1>
              <p className="text-gray-600 mb-4">{properties.length} listings</p>
              
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex gap-2">
                  {statusFilters.map(filter => (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`px-4 py-2 rounded-lg border transition ${
                        activeFilter === filter 
                          ? "bg-blue-600 text-white border-blue-600" 
                          : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
                
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {sortOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                
                <div className="flex gap-2 ml-auto">
                  <button className="border p-2 rounded-lg hover:bg-gray-100 transition">
                    Map
                  </button>
                  <button className="border p-2 rounded-lg bg-blue-600 text-white">
                    Grid
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {properties.map((property) => {
                const isSaved = savedProperties.includes(property.id);
                const isExpanded = expandedDescriptions[property.id];
                const shortDesc = property.description.slice(0, 100) + "...";

                return (
                  <div key={property.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                    <div className="relative h-48 bg-gray-200">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = `https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800`;
                        }}
                      />
                      <button
                        onClick={() => toggleSave(property.id)}
                        className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:shadow-lg transition"
                      >
                        <svg 
                          className={`w-5 h-5 ${isSaved ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                          fill={isSaved ? "currentColor" : "none"}
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-gray-900">{property.price}</h3>
                      </div>

                      <h4 className="text-sm font-medium text-gray-800 mb-1 line-clamp-2">
                        {property.title}
                      </h4>

                      <div className="flex items-center gap-1 text-gray-600 text-sm mb-3">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>{property.location}</span>
                      </div>

                      <div className="text-sm text-gray-600 mb-3">
                        {property.type}
                      </div>

                      <div className="text-sm text-gray-600 mb-4">
                        {isExpanded ? property.description : shortDesc}
                        <button
                          onClick={() => toggleDescription(property.id)}
                          className="text-blue-600 hover:text-blue-700 ml-1"
                        >
                          {isExpanded ? "less" : "more"}
                        </button>
                      </div>

                      <div className="flex gap-3">
                        <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition text-sm">
                          Book a Viewing
                        </button>
                        <button className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition text-sm">
                          Call
                        </button>
                        <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition">
                          <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

         
        </div>
      </div>
    </div>
  );
}

export default PropertyBuy;