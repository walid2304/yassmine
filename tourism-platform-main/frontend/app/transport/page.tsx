"use client";

import React, { type ChangeEvent, useState } from "react";
import Link from "next/link";

type TransportEstimate = {
  distance: number;
  duration: number;
  estimatedPrice: number;
};

export default function TransportBooking() {
  const [formData, setFormData] = useState({
    pickupLocation: "",
    dropoffLocation: "",
    pickupTime: "",
    vehicleType: "standard",
    luggageCount: 0,
  });

  const [estimate, setEstimate] = useState<TransportEstimate | null>(null);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGetEstimate = async () => {
    try {
      const response = await fetch(
        `/api/transport/estimate?origin=${formData.pickupLocation}&destination=${formData.dropoffLocation}&vehicleType=${formData.vehicleType}&pickupTime=${formData.pickupTime}&luggageCount=${formData.luggageCount}`,
        { headers: { Accept: "application/json" } },
      );
      const data = (await response.json()) as TransportEstimate;
      setEstimate(data);
    } catch (error) {
      console.error("Error fetching estimate:", error);
    }
  };

  const handleBooking = async () => {
    if (!estimate) {
      alert("Please get an estimate first");
      return;
    }

    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch("/api/transport/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          estimatedPrice: estimate.estimatedPrice,
        }),
      });
      const data = await response.json();
      alert("Booking successful! Booking ID: " + data.id);
    } catch (error) {
      console.error("Error creating booking:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <main className="max-w-5xl mx-auto px-4 py-12">
        <div className="rounded-[2rem] bg-white/90 ring-1 ring-slate-200 shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-slate-900 to-blue-700 text-white px-8 py-12 sm:px-12">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-blue-200">
                  Service de transport
                </p>
                <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                  Réservez votre transport rapidement
                </h1>
                <p className="mt-4 max-w-2xl text-slate-200 sm:text-lg">
                  Entrez votre trajet, obtenez une estimation instantanée et
                  confirmez votre réservation en quelques clics.
                </p>
              </div>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Retour à l'accueil
              </Link>
            </div>
          </div>

          <div className="px-6 py-10 sm:px-10 sm:py-12">
            <div className="grid gap-10">
              <div className="rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-200">
                <h2 className="text-3xl font-bold text-slate-900 mb-6">
                  Book Transport
                </h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Pickup Location
                    </label>
                    <input
                      type="text"
                      name="pickupLocation"
                      placeholder="e.g., Airport, Hotel"
                      value={formData.pickupLocation}
                      onChange={handleInputChange}
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Drop-off Location
                    </label>
                    <input
                      type="text"
                      name="dropoffLocation"
                      placeholder="e.g., Hotel, Destination"
                      value={formData.dropoffLocation}
                      onChange={handleInputChange}
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                  </div>

                  <div className="grid gap-6 lg:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Pickup Time
                      </label>
                      <input
                        type="datetime-local"
                        name="pickupTime"
                        value={formData.pickupTime}
                        onChange={handleInputChange}
                        className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Vehicle Type
                      </label>
                      <select
                        name="vehicleType"
                        value={formData.vehicleType}
                        onChange={handleInputChange}
                        className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                      >
                        <option value="standard">Standard (50 MAD/km)</option>
                        <option value="comfort">Comfort (75 MAD/km)</option>
                        <option value="premium">Premium (100 MAD/km)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Number of Luggage
                    </label>
                    <input
                      type="number"
                      name="luggageCount"
                      min="0"
                      value={formData.luggageCount}
                      onChange={handleInputChange}
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                  </div>

                  <button
                    onClick={handleGetEstimate}
                    className="w-full rounded-2xl bg-blue-600 px-6 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-blue-700"
                  >
                    Get Estimate
                  </button>
                </div>
              </div>

              {estimate && (
                <div className="rounded-3xl bg-gradient-to-r from-sky-50 to-cyan-50 p-8 shadow-xl ring-1 ring-slate-200">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-2xl font-semibold text-slate-900">
                        Price Estimate
                      </h2>
                      <p className="mt-2 text-slate-600">
                        Vous pouvez confirmer la réservation ou ajuster vos
                        détails.
                      </p>
                    </div>
                    <div className="rounded-3xl bg-white px-5 py-4 shadow-sm">
                      <p className="text-sm text-slate-500">Distance</p>
                      <p className="text-2xl font-bold text-slate-900">
                        {estimate.distance} km
                      </p>
                    </div>
                    <div className="rounded-3xl bg-white px-5 py-4 shadow-sm">
                      <p className="text-sm text-slate-500">Duration</p>
                      <p className="text-2xl font-bold text-slate-900">
                        {estimate.duration} min
                      </p>
                    </div>
                    <div className="rounded-3xl bg-white px-5 py-4 shadow-sm">
                      <p className="text-sm text-slate-500">Total</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {estimate.estimatedPrice} MAD
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleBooking}
                    className="mt-8 w-full rounded-2xl bg-green-600 px-6 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-green-700"
                  >
                    Confirm Booking
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
