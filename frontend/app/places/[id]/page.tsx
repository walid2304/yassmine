'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';

type Place = {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  reviewCount: number;
  latitude: number;
  longitude: number;
  operatingHours: string;
  address: string;
  phone: string;
  accessibility: string;
  images: string[];
};

type Review = {
  id: number;
  author: string;
  rating: number;
  content: string;
  date: string;
};

const createMockPlace = (id: string): Place => ({
  id,
  name: 'Louvre Museum',
  description: 'The world\'s largest art museum and a historic monument in Paris',
  category: 'museums',
  price: 15.50,
  rating: 4.8,
  reviewCount: 250,
  latitude: 48.8606,
  longitude: 2.3352,
  operatingHours: '09:00 - 18:00',
  address: 'Rue de Rivoli, 75001 Paris',
  phone: '+33 1 40 20 50 50',
  accessibility: 'Wheelchair accessible',
  images: ['louvre1.jpg', 'louvre2.jpg', 'louvre3.jpg'],
});

const initialReviews: Review[] = [
  { id: 1, author: 'John Doe', rating: 5, content: 'Amazing experience!', date: '2024-01-10' },
  { id: 2, author: 'Jane Smith', rating: 4, content: 'Great museum, very crowded', date: '2024-01-08' },
];

export default function PlaceDetailsPage() {
  const params = useParams();
  const rawPlaceId = params?.id;
  const placeId = Array.isArray(rawPlaceId) ? rawPlaceId[0] : rawPlaceId;
  const place = placeId ? createMockPlace(placeId) : null;
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [isFavorite, setIsFavorite] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, content: '' });

  const handleAddToFavorites = () => {
    setIsFavorite(!isFavorite);
  };

  const handleSubmitReview = () => {
    const review = {
      id: reviews.length + 1,
      author: 'Current User',
      rating: newReview.rating,
      content: newReview.content,
      date: new Date().toISOString().split('T')[0],
    };
    setReviews([...reviews, review]);
    setNewReview({ rating: 5, content: '' });
  };

  if (!place) return <div className="p-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">{place.name}</h1>
          <p className="text-blue-100">{place.address}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="col-span-2">
            {/* Images */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="bg-gray-300 h-96 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-600">Gallery Images</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {place.images.map((img, i) => (
                  <div key={i} className="bg-gray-200 h-24 rounded-lg flex items-center justify-center">
                    <span className="text-gray-600 text-sm">Thumb {i + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-2xl font-bold mb-4">About</h2>
              <p className="text-gray-700 mb-6">{place.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <h3 className="font-semibold mb-2">Operating Hours</h3>
                  <p className="text-gray-700">{place.operatingHours}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Accessibility</h3>
                  <p className="text-gray-700">{place.accessibility}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Contact</h3>
                <p className="text-gray-700">{place.phone}</p>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-6">Reviews ({reviews.length})</h2>

              {/* Write Review */}
              <div className="border-b pb-6 mb-6">
                <h3 className="font-semibold mb-4">Write a Review</h3>
                <div className="mb-4">
                  <label className="block mb-2">Rating</label>
                  <select
                    value={newReview.rating}
                    onChange={(e) => setNewReview({ ...newReview, rating: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>{r} Stars</option>
                    ))}
                  </select>
                </div>
                <textarea
                  placeholder="Share your experience..."
                  value={newReview.content}
                  onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4"
                  rows={4}
                />
                <button
                  onClick={handleSubmitReview}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  Submit Review
                </button>
              </div>

              {/* Display Reviews */}
              {reviews.map((review) => (
                <div key={review.id} className="mb-6 pb-6 border-b last:border-b-0">
                  <div className="flex justify-between mb-2">
                    <h4 className="font-semibold">{review.author}</h4>
                    <span className="text-yellow-500">{'★'.repeat(review.rating)}</span>
                  </div>
                  <p className="text-gray-700 mb-2">{review.content}</p>
                  <p className="text-sm text-gray-500">{review.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Price Card */}
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4 mb-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">€{place.price}</div>
              <div className="flex items-center mb-6">
                <span className="text-yellow-500">⭐ {place.rating}</span>
                <span className="text-gray-600 ml-2">({place.reviewCount} reviews)</span>
              </div>
              <button
                onClick={handleAddToFavorites}
                className={`w-full py-2 rounded-lg mb-3 transition ${
                  isFavorite
                    ? 'bg-red-100 text-red-600 border border-red-600'
                    : 'bg-gray-100 text-gray-700 border border-gray-300'
                }`}
              >
                {isFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
              </button>
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold">
                Book Now
              </button>
            </div>

            {/* Map */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-semibold mb-4">Location</h3>
              <div className="bg-gray-200 h-48 rounded-lg flex items-center justify-center">
                <span className="text-gray-600">Map View (lat: {place.latitude}, lng: {place.longitude})</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
