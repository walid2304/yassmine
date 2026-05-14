'use client';

import { useState } from 'react';

export default function RentalsPage() {
  const [searchData, setSearchData] = useState({
    startDate: '',
    endDate: '',
    location: 'Paris',
    vehicleType: 'sedan',
  });

  const [availableVehicles, setAvailableVehicles] = useState([
    { id: 1, type: 'Sedan', seats: 4, dailyRate: 30, features: ['AC', 'GPS', 'USB'], image: '🚗' },
    { id: 2, type: 'SUV', seats: 5, dailyRate: 50, features: ['AC', 'GPS', 'Sunroof'], image: '🚙' },
    { id: 3, type: 'Van', seats: 8, dailyRate: 70, features: ['AC', 'GPS', 'Sliding Doors'], image: '🚐' },
    { id: 4, type: 'Luxury', seats: 4, dailyRate: 100, features: ['AC', 'GPS', 'Leather Seats'], image: '🏎️' },
  ]);

  const [rentalOptions, setRentalOptions] = useState({
    insurance: false,
    driver: false,
  });

  const handleSearch = () => {
    // Filter vehicles based on search
    setAvailableVehicles(availableVehicles);
  };

  const calculateTotalCost = (dailyRate: number) => {
    if (!searchData.startDate || !searchData.endDate) return 0;
    const start = new Date(searchData.startDate);
    const end = new Date(searchData.endDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    let cost = days * dailyRate;
    if (rentalOptions.insurance) cost += days * 15;
    if (rentalOptions.driver) cost += days * 50;
    return cost;
  };

  const handleBooking = (vehicleId: number) => {
    const vehicle = availableVehicles.find(v => v.id === vehicleId);
    if (!vehicle) return;

    const bookingData = {
      vehicleId,
      vehicleType: vehicle.type,
      startDate: searchData.startDate,
      endDate: searchData.endDate,
      pickupLocation: searchData.location,
      insurance: rentalOptions.insurance,
      driver: rentalOptions.driver,
      totalCost: calculateTotalCost(vehicle.dailyRate),
    };

    console.log('Booking:', bookingData);
    alert(`Booking confirmed for ${vehicle.type}! Total: €${bookingData.totalCost}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white py-8">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold">Car Rentals</h1>
          <p className="text-blue-100">Book your perfect ride</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold mb-6">Search & Filter</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Pickup Date</label>
              <input
                type="date"
                value={searchData.startDate}
                onChange={(e) => setSearchData({ ...searchData, startDate: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Return Date</label>
              <input
                type="date"
                value={searchData.endDate}
                onChange={(e) => setSearchData({ ...searchData, endDate: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Location</label>
              <input
                type="text"
                value={searchData.location}
                onChange={(e) => setSearchData({ ...searchData, location: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={handleSearch}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold"
              >
                Search
              </button>
            </div>
          </div>

          {/* Rental Options */}
          <div className="border-t pt-6">
            <h3 className="font-semibold mb-4">Rental Options</h3>
            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={rentalOptions.insurance}
                  onChange={(e) => setRentalOptions({ ...rentalOptions, insurance: e.target.checked })}
                  className="mr-3"
                />
                <span>Add Insurance (€15/day)</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={rentalOptions.driver}
                  onChange={(e) => setRentalOptions({ ...rentalOptions, driver: e.target.checked })}
                  className="mr-3"
                />
                <span>Include Driver (€50/day)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {availableVehicles.map((vehicle) => (
            <div key={vehicle.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
              <div className="bg-gradient-to-b from-blue-100 to-blue-50 h-32 flex items-center justify-center">
                <div className="text-6xl">{vehicle.image}</div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">{vehicle.type}</h3>
                <p className="text-sm text-gray-600 mb-3">👥 {vehicle.seats} Seats</p>
                
                <div className="mb-3">
                  <p className="text-xs text-gray-600 mb-2">Features:</p>
                  <div className="flex flex-wrap gap-1">
                    {vehicle.features.map((feature, i) => (
                      <span key={i} className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-3 mb-3">
                  <p className="text-lg font-bold text-blue-600">€{vehicle.dailyRate}/day</p>
                  {searchData.startDate && searchData.endDate && (
                    <p className="text-sm text-gray-600">
                      Total: €{calculateTotalCost(vehicle.dailyRate)}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => handleBooking(vehicle.id)}
                  className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition font-semibold"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
