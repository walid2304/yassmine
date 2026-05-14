'use client';

import React, { type ChangeEvent, useState } from 'react';
import Link from 'next/link';

type TransportEstimate = {
  distance: number;
  duration: number;
  estimatedPrice: number;
};

export default function TransportBooking() {
  const [formData, setFormData] = useState({
    pickupLocation: '',
    dropoffLocation: '',
    pickupTime: '',
    vehicleType: 'standard',
    luggageCount: 0,
  });

  const [estimate, setEstimate] = useState<TransportEstimate | null>(null);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGetEstimate = async () => {
    try {
      const response = await fetch(
        `/api/transport/estimate?origin=${formData.pickupLocation}&destination=${formData.dropoffLocation}&vehicleType=${formData.vehicleType}&pickupTime=${formData.pickupTime}&luggageCount=${formData.luggageCount}`,
        { headers: { 'Accept': 'application/json' } }
      );
      const data = await response.json() as TransportEstimate;
      setEstimate(data);
    } catch (error) {
      console.error('Error fetching estimate:', error);
    }
  };

  const handleBooking = async () => {
    if (!estimate) {
      alert('Please get an estimate first');
      return;
    }

    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('/api/transport/booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          estimatedPrice: estimate.estimatedPrice,
        }),
      });
      const data = await response.json();
      alert('Booking successful! Booking ID: ' + data.id);
    } catch (error) {
      console.error('Error creating booking:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="text-blue-600 font-semibold">Back to Home</Link>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white p-8 rounded-lg shadow">
          <h1 className="text-3xl font-bold mb-8">Book Transport</h1>

          <div className="space-y-6">
            {/* Pickup Location */}
            <div>
              <label className="block text-sm font-semibold mb-2">Pickup Location</label>
              <input
                type="text"
                name="pickupLocation"
                placeholder="e.g., Airport, Hotel"
                value={formData.pickupLocation}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* Dropoff Location */}
            <div>
              <label className="block text-sm font-semibold mb-2">Drop-off Location</label>
              <input
                type="text"
                name="dropoffLocation"
                placeholder="e.g., Hotel, Destination"
                value={formData.dropoffLocation}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* Pickup Time */}
            <div>
              <label className="block text-sm font-semibold mb-2">Pickup Time</label>
              <input
                type="datetime-local"
                name="pickupTime"
                value={formData.pickupTime}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* Vehicle Type */}
            <div>
              <label className="block text-sm font-semibold mb-2">Vehicle Type</label>
              <select
                name="vehicleType"
                value={formData.vehicleType}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="standard">Standard (50 MAD/km)</option>
                <option value="comfort">Comfort (75 MAD/km)</option>
                <option value="premium">Premium (100 MAD/km)</option>
              </select>
            </div>

            {/* Luggage Count */}
            <div>
              <label className="block text-sm font-semibold mb-2">Number of Luggage</label>
              <input
                type="number"
                name="luggageCount"
                min="0"
                value={formData.luggageCount}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* Get Estimate Button */}
            <button
              onClick={handleGetEstimate}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
              Get Estimate
            </button>

            {/* Estimate Display */}
            {estimate && (
              <div className="bg-blue-50 p-6 rounded-lg">
                <h2 className="text-xl font-semibold mb-4">Price Estimate</h2>
                <div className="space-y-2 mb-4">
                  <p><strong>Distance:</strong> {estimate.distance} km</p>
                  <p><strong>Duration:</strong> {estimate.duration} minutes</p>
                  <p className="text-2xl font-bold text-blue-600">
                    Total: {estimate.estimatedPrice} MAD
                  </p>
                </div>
                <button
                  onClick={handleBooking}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
                >
                  Confirm Booking
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
