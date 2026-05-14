"use client";

import React, { type ChangeEvent, useState } from "react";
import Link from "next/link";

export default function Catalog() {
  const [filters, setFilters] = useState({
    category: "",
    minPrice: 0,
    maxPrice: 1000,
    minRating: 0,
    sortBy: "rating",
  });

  const [locations] = useState([
    {
      id: 1,
      name: "Médina de Fès",
      category: "Site Historique",
      price: 50,
      rating: 4.5,
      imageUrl:
        "https://images.unsplash.com/photo-1526481280690-3a8c4c7bbf86?auto=format&fit=crop&w=900&q=80",
      description:
        "Explorez la médina historique de Fès avec son architecture traditionnelle",
      duration: "2-3 heures",
      bestTime: "Matin",
    },
    {
      id: 2,
      name: "Jemaa el-Fnaa",
      category: "Marché",
      price: 0,
      rating: 4.8,
      imageUrl:
        "https://images.unsplash.com/photo-1558769136-6b8b8d8bbd19?auto=format&fit=crop&w=900&q=80",
      description:
        "Marché célèbre de Marrakech avec des artistes de rue et des étals",
      duration: "Toute la journée",
      bestTime: "Soir",
    },
    {
      id: 3,
      name: "Visite de la Ville Bleue",
      category: "Visite Guidée",
      price: 75,
      rating: 4.6,
      imageUrl:
        "https://images.unsplash.com/photo-1509515282170-7195d0ddf65d?auto=format&fit=crop&w=900&q=80",
      description: "Découvrez la magnifique ville bleue de Chefchaouen",
      duration: "4-5 heures",
      bestTime: "Après-midi",
    },
    {
      id: 4,
      name: "Désert du Sahara",
      category: "Aventure",
      price: 150,
      rating: 4.9,
      imageUrl:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
      description:
        "Expérience unique dans les dunes du Sahara avec nuit sous tente",
      duration: "2 jours",
      bestTime: "Toute saison",
    },
    {
      id: 5,
      name: "Atlas Mountains Trek",
      category: "Randonnée",
      price: 120,
      rating: 4.7,
      imageUrl:
        "https://images.unsplash.com/photo-1518684079-6d6d3f0e1c0b?auto=format&fit=crop&w=900&q=80",
      description: "Randonnée dans les montagnes de l'Atlas avec guides locaux",
      duration: "3-4 heures",
      bestTime: "Printemps/Automne",
    },
    {
      id: 6,
      name: "Plages d'Agadir",
      category: "Détente",
      price: 0,
      rating: 4.4,
      imageUrl:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
      description: "Profitez des belles plages et du soleil d'Agadir",
      duration: "Journée entière",
      bestTime: "Été",
    },
  ]);

  const handleFilterChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddToFavorites = (locationId: number) => {
    alert(`Lieu ${locationId} ajouté aux favoris !`);
  };

  const filteredLocations = locations
    .filter((location) => {
      return (
        (filters.category === "" ||
          location.category
            .toLowerCase()
            .includes(filters.category.toLowerCase())) &&
        location.price <= filters.maxPrice &&
        location.rating >= filters.minRating
      );
    })
    .sort((a, b) => {
      if (filters.sortBy === "rating") return b.rating - a.rating;
      if (filters.sortBy === "price-asc") return a.price - b.price;
      if (filters.sortBy === "price-desc") return b.price - a.price;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Découvrez les Merveilles du Maroc
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Explorez notre catalogue de destinations uniques, d'expériences
              culturelles et d'aventures inoubliables
            </p>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white p-8 rounded-2xl shadow-xl mb-12 border border-gray-100">
          <div className="flex items-center mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              Filtres & Recherche
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Catégorie
              </label>
              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Toutes les catégories</option>
                <option value="historique">Site Historique</option>
                <option value="marché">Marché</option>
                <option value="visite">Visite Guidée</option>
                <option value="aventure">Aventure</option>
                <option value="randonnée">Randonnée</option>
                <option value="détente">Détente</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prix Max: {filters.maxPrice} MAD
              </label>
              <input
                type="range"
                name="maxPrice"
                min="0"
                max="1000"
                value={filters.maxPrice}
                onChange={handleFilterChange}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Note Min: {filters.minRating} ⭐
              </label>
              <input
                type="range"
                name="minRating"
                min="0"
                max="5"
                step="0.5"
                value={filters.minRating}
                onChange={handleFilterChange}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Trier par
              </label>
              <select
                name="sortBy"
                value={filters.sortBy}
                onChange={handleFilterChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="rating">Note (Meilleure)</option>
                <option value="price-asc">Prix (Croissant)</option>
                <option value="price-desc">Prix (Décroissant)</option>
              </select>
            </div>

            <div className="flex items-end">
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-semibold shadow-lg hover:shadow-xl">
                Appliquer les Filtres
              </button>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <p className="text-gray-600">
            {filteredLocations.length} destination
            {filteredLocations.length > 1 ? "s" : ""} trouvée
            {filteredLocations.length > 1 ? "s" : ""}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredLocations.map((location) => (
            <div
              key={location.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
            >
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={location.imageUrl}
                  alt={location.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                  <span className="text-yellow-500">★</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {location.rating}
                  </span>
                </div>
                <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {location.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {location.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {location.description}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>⏱️ {location.duration}</span>
                  <span>🕐 {location.bestTime}</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-baseline space-x-1">
                    {location.price === 0 ? (
                      <span className="text-2xl font-bold text-green-600">
                        Gratuit
                      </span>
                    ) : (
                      <>
                        <span className="text-2xl font-bold text-gray-900">
                          {location.price}
                        </span>
                        <span className="text-lg text-gray-600">MAD</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-500">★★★★★</span>
                    <span className="text-sm text-gray-600 ml-1">
                      ({location.rating})
                    </span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => handleAddToFavorites(location.id)}
                    className="flex-1 bg-gradient-to-r from-pink-500 to-red-500 text-white py-3 px-4 rounded-lg hover:from-pink-600 hover:to-red-600 transition-all font-semibold shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
                  >
                    <span>❤️</span>
                    <span>Favoris</span>
                  </button>
                  <Link
                    href={`/places/${location.id}`}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-semibold shadow-md hover:shadow-lg text-center"
                  >
                    Voir Détails
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredLocations.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Aucun résultat trouvé
            </h3>
            <p className="text-gray-600">
              Essayez de modifier vos filtres pour voir plus de destinations.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
