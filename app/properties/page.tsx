"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import PropertyCard from "../components/PropertyCard";

export default function PropertyPage() {
  const searchParams = useSearchParams();
  const location = searchParams.get("location");

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);

        let url = "/api/property";

        if (location) {
          url += `?serach=${location}`; 
        }

        const res = await fetch(url);
        const data = await res.json();

        setProperties(data.properties || []);
      } catch (error) {
        console.error("Error fetching properties:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [location]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Properties in {location || "All Locations"}
      </h1>

      {loading && <p>Loading...</p>}

      {!loading && properties.length === 0 && (
        <p>No properties found</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {properties.map((property: any) => (
          <PropertyCard property={property} key={property._id}/>
        ))}
      </div>
    </div>
  );
}