'use client';

interface LocationCardProps {
  name: string;
  emoji: string;
  category: string;
  price: number;
  rating: number;
  onViewDetails: () => void;
  onAddFavorite: () => void;
}

export default function LocationCard({
  name,
  emoji,
  category,
  price,
  rating,
  onViewDetails,
  onAddFavorite,
}: LocationCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
      <div className="p-6 text-center">
        <div className="text-6xl mb-4">{emoji}</div>
        <h3 className="text-xl font-bold mb-2">{name}</h3>
        <p className="text-gray-600 mb-4">{category}</p>
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-bold text-blue-600">${price}</span>
          <div className="flex items-center">
            <span className="text-yellow-500">⭐</span>
            <span className="ml-1 font-semibold">{rating.toFixed(1)}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onViewDetails}
            className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            View Details
          </button>
          <button
            onClick={onAddFavorite}
            className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50 transition"
          >
            ❤️
          </button>
        </div>
      </div>
    </div>
  );
}
