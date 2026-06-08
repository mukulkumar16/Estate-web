//@ts-nocheck
'use client';

import { useEffect, useState } from "react";
import PropertyCard from "../components/PropertyCard";

export default function PropertiesPage() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    const fetchProperties = async () => {
      const res = await fetch("/api/property");
      const data = await res.json();
      setProperties(data.properties);
    };

    fetchProperties();
  }, []);

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {properties.map((property) => (
        <PropertyCard key={property._id} property={property} />
      ))}
    </div>
  );
}