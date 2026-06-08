// components/PropertyCard.jsx
interface Property {
    _id : string;
  images?: string[];
  title: string;
  location?: {
    city: string;
    state: string;
  };
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  type: string;
  status: string;
}
import Link from "next/link";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link href={`/property/${property._id}`}>
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition">
      <img
        src={property.images?.[0]}
        className="h-48 w-full object-cover rounded-t-xl"
      />

      <div className="p-4">
        <h2 className="font-bold text-lg">{property.title}</h2>

        <p className="text-sm text-gray-500">
          {property.location?.city}, {property.location?.state}
        </p>

        <p className="text-yellow-600 font-semibold mt-2">
          ₹ {property.price}
        </p>

        <div className="flex gap-3 text-sm mt-2">
          <span>🛏 {property.bedrooms}</span>
          <span>🛁 {property.bathrooms}</span>
          <span>📐 {property.area}</span>
        </div>

        <p className="text-xs text-gray-400 mt-2">
          {property.type} • {property.status}
        </p>
      </div>
    </div>
    </Link>
  );
}