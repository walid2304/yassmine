"use client";

import { useState } from "react";

export default function RentalsPage() {
  const [searchData, setSearchData] = useState({
    startDate: "",
    endDate: "",
    location: "Paris",
    vehicleType: "sedan",
  });

  const [availableVehicles, setAvailableVehicles] = useState([
    {
      id: 1,
      type: "Sedan",
      seats: 4,
      dailyRate: 30,
      features: ["AC", "GPS", "USB"],
      imageUrl:
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 2,
      type: "SUV",
      seats: 5,
      dailyRate: 50,
      features: ["AC", "GPS", "Sunroof"],
      imageUrl:
        "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 3,
      type: "Van",
      seats: 8,
      dailyRate: 70,
      features: ["AC", "GPS", "Sliding Doors"],
      imageUrl:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 4,
      type: "Luxury",
      seats: 4,
      dailyRate: 100,
      features: ["AC", "GPS", "Leather Seats"],
      imageUrl:
        "https://images.unsplash.com/photo-1549921296-3f1a5d6871e9?auto=format&fit=crop&w=900&q=80",
    },
  ]);

  const [rentalOptions, setRentalOptions] = useState({
    insurance: false,
    driver: false,
  });

  const handleSearch = () => {
    setAvailableVehicles(availableVehicles);
  };

  const calculateTotalCost = (dailyRate: number) => {
    if (!searchData.startDate || !searchData.endDate) return 0;
    const start = new Date(searchData.startDate);
    const end = new Date(searchData.endDate);
    const days = Math.ceil(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24),
    );
    let cost = days * dailyRate;
    if (rentalOptions.insurance) cost += days * 15;
    if (rentalOptions.driver) cost += days * 50;
    return cost;
  };

  const handleBooking = (vehicleId: number) => {
    const vehicle = availableVehicles.find((v) => v.id === vehicleId);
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

    console.log("Booking:", bookingData);
    alert(
      `Booking confirmed for ${vehicle.type}! Total: €${bookingData.totalCost}`,
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="rounded-[2rem] bg-white/90 ring-1 ring-slate-200 shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-700 to-indigo-600 px-8 py-12 text-white sm:px-12">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Locations de voiture
            </h1>
            <p className="mt-4 max-w-2xl text-blue-100 sm:text-lg">
              Trouvez le véhicule idéal, ajoutez des options et réservez en
              toute simplicité.
            </p>
          </div>

          <div className="px-6 py-10 sm:px-10 sm:py-12">
            <div className="grid gap-10">
              <div className="rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-200">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900">
                      Recherche & filtre
                    </h2>
                    <p className="mt-2 text-slate-600">
                      Sélectionnez vos dates, lieu et options pour afficher les
                      meilleures offres.
                    </p>
                  </div>
                  <button
                    onClick={handleSearch}
                    className="rounded-2xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700"
                  >
                    Rechercher
                  </button>
                </div>

                <div className="mt-8 grid gap-6 xl:grid-cols-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Pickup Date
                    </label>
                    <input
                      type="date"
                      value={searchData.startDate}
                      onChange={(e) =>
                        setSearchData({
                          ...searchData,
                          startDate: e.target.value,
                        })
                      }
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Return Date
                    </label>
                    <input
                      type="date"
                      value={searchData.endDate}
                      onChange={(e) =>
                        setSearchData({
                          ...searchData,
                          endDate: e.target.value,
                        })
                      }
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={searchData.location}
                      onChange={(e) =>
                        setSearchData({
                          ...searchData,
                          location: e.target.value,
                        })
                      }
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      onClick={handleSearch}
                      className="w-full rounded-2xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700"
                    >
                      Afficher les véhicules
                    </button>
                  </div>
                </div>

                <div className="mt-8 border-t pt-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">
                    Options supplémentaires
                  </h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                      <input
                        type="checkbox"
                        checked={rentalOptions.insurance}
                        onChange={(e) =>
                          setRentalOptions({
                            ...rentalOptions,
                            insurance: e.target.checked,
                          })
                        }
                        className="h-5 w-5 rounded border-slate-300"
                      />
                      <span className="text-slate-700">
                        Assurance (+15 €/jour)
                      </span>
                    </label>
                    <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                      <input
                        type="checkbox"
                        checked={rentalOptions.driver}
                        onChange={(e) =>
                          setRentalOptions({
                            ...rentalOptions,
                            driver: e.target.checked,
                          })
                        }
                        className="h-5 w-5 rounded border-slate-300"
                      />
                      <span className="text-slate-700">
                        Chauffeur (+50 €/jour)
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {availableVehicles.map((vehicle) => (
                  <div
                    key={vehicle.id}
                    className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-2xl"
                  >
                    <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 to-slate-50 mb-6">
                      <img
                        src={vehicle.imageUrl}
                        alt={vehicle.type}
                        className="h-28 w-full object-cover"
                      />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      {vehicle.type}
                    </h3>
                    <p className="text-sm text-slate-600 mb-4">
                      👥 {vehicle.seats} places
                    </p>
                    <div className="mb-4 space-y-2">
                      <p className="text-sm text-slate-500">Options :</p>
                      <div className="flex flex-wrap gap-2">
                        {vehicle.features.map((feature, i) => (
                          <span
                            key={i}
                            className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mb-4 border-t pt-4">
                      <p className="text-lg font-bold text-slate-900">
                        €{vehicle.dailyRate}/jour
                      </p>
                      {searchData.startDate && searchData.endDate && (
                        <p className="text-sm text-slate-600">
                          Total: €{calculateTotalCost(vehicle.dailyRate)}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => handleBooking(vehicle.id)}
                      className="w-full rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700"
                    >
                      Réserver
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
