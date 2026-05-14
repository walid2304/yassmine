'use client';

interface BookingCardProps {
  bookingId: string;
  origin: string;
  destination: string;
  date: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  price: number;
  onCancel?: () => void;
}

export default function BookingCard({
  bookingId,
  origin,
  destination,
  date,
  status,
  price,
  onCancel,
}: BookingCardProps) {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold text-lg">Booking #{bookingId}</h3>
          <p className="text-gray-600 text-sm">{date}</p>
        </div>
        <span className={`px-3 py-1 rounded text-sm font-semibold ${statusColors[status]}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>
      <div className="mb-4 space-y-2">
        <p>📍 From: <span className="font-semibold">{origin}</span></p>
        <p>🎯 To: <span className="font-semibold">{destination}</span></p>
        <p>💰 Total: <span className="font-bold text-blue-600">${price.toFixed(2)}</span></p>
      </div>
      {status !== 'completed' && status !== 'cancelled' && onCancel && (
        <button
          onClick={onCancel}
          className="w-full py-2 border border-red-600 text-red-600 rounded hover:bg-red-50 transition"
        >
          Cancel Booking
        </button>
      )}
    </div>
  );
}
