'use client';

import React, { type ChangeEvent, useState } from 'react';
import Link from 'next/link';

export default function Catalog() {
  const [filters, setFilters] = useState({
    category: '',
    minPrice: 0,
    maxPrice: 1000,
    minRating: 0,
    sortBy: 'rating',
  });

  const [locations] = useState([
    {
      id: 1,
      name: 'Medina of Fez',
      category: 'Historical Site',
      price: 50,
      rating: 4.5,
      image: '🏛️',
      description: 'Explore the historic medina of Fez with traditional architecture',
    },
    {
      id: 2,
      name: 'Jemaa el-Fnaa',
      category: 'Market',
      price: 0,
      rating: 4.8,
      image: '🎪',
      description: 'Famous marketplace in Marrakech with street performers',
    },
    {
      id: 3,
      name: 'Blue City Tour',
      category: 'Guided Tour',
      price: 75,
      rating: 4.6,
      image: '🔵',
      description: 'Visit the beautiful blue city of Chefchaouen',
    },
  ]);

  const handleFilterChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleAddToFavorites = (locationId: number) => {
    alert(`Location ${locationId} added to favorites!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="text-blue-600 font-semibold">Back to Home</Link>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">Explore Locations</h1>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-semibold mb-4">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <select
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
              className="px-4 py-2 border rounded-lg"
            >
              <option value="">All Categories</option>
              <option value="historical">Historical Site</option>
              <option value="market">Market</option>
              <option value="tour">Guided Tour</option>
            </select>

            <div>
              <label className="text-sm">Max Price</label>
              <input
                type="range"
                name="maxPrice"
                min="0"
                max="1000"
                value={filters.maxPrice}
                onChange={handleFilterChange}
                className="w-full"
              />
              <span>{filters.maxPrice} MAD</span>
            </div>

            <div>
              <label className="text-sm">Min Rating</label>
              <input
                type="range"
                name="minRating"
                min="0"
                max="5"
                step="0.5"
                value={filters.minRating}
                onChange={handleFilterChange}
                className="w-full"
              />
              <span>{filters.minRating} ⭐</span>
            </div>

            <select
              name="sortBy"
              value={filters.sortBy}
              onChange={handleFilterChange}
              className="px-4 py-2 border rounded-lg"
            >
              <option value="rating">Sort by Rating</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
              Apply Filters
            </button>
          </div>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {locations.map(location => (
            <div key={location.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="text-6xl text-center py-8 bg-gray-100">{location.image}</div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{location.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{location.description}</p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-bold">{location.price === 0 ? 'Free' : `${location.price} MAD`}</span>
                  <span className="text-yellow-500">★ {location.rating}</span>
                </div>
                <button
                  onClick={() => handleAddToFavorites(location.id)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  ♥ Add to Favorites
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
