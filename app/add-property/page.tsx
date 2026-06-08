"use client";

import { ChangeEvent, useState } from "react";

export default function AddProperty() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    type: "house",
    status: "sale",
    bedrooms: "",
    bathrooms: "",
    area: "",
    address: "",
    city: "",
    state: "",
    country: "",
    images: "",
    amenities: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e : React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/property", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        images: formData.images.split(","),
        amenities: formData.amenities.split(","),
        location: {
          address: formData.address,
          city: formData.city,
          state: formData.state,
          country: formData.country,
        },
      }),
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Add Property</h1>

      <form onSubmit={handleSubmit} className="space-y-3">

        <input name="title" placeholder="Title" onChange={handleChange} className="input" />
        <textarea name="description" placeholder="Description" onChange={handleChange} className="input" />

        <input name="price" placeholder="Price" type="number" onChange={handleChange} className="input" />

        <select name="type" onChange={handleChange} className="input">
          <option value="house">House</option>
          <option value="apartment">Apartment</option>
          <option value="villa">Villa</option>
          <option value="plot">Plot</option>
        </select>

        <select name="status" onChange={handleChange} className="input">
          <option value="sale">Sale</option>
          <option value="rent">Rent</option>
        </select>

        <input name="bedrooms" placeholder="Bedrooms" type="number" onChange={handleChange} className="input" />
        <input name="bathrooms" placeholder="Bathrooms" type="number" onChange={handleChange} className="input" />
        <input name="area" placeholder="Area (sqft)" type="number" onChange={handleChange} className="input" />

        {/* Location */}
        <input name="address" placeholder="Address" onChange={handleChange} className="input" />
        <input name="city" placeholder="City" onChange={handleChange} className="input" />
        <input name="state" placeholder="State" onChange={handleChange} className="input" />
        <input name="country" placeholder="Country" onChange={handleChange} className="input" />

        {/* Arrays */}
        <input name="images" placeholder="Image URLs (comma separated)" onChange={handleChange} className="input" />
        <input name="amenities" placeholder="Amenities (comma separated)" onChange={handleChange} className="input" />

        <button className="bg-yellow-500 text-white px-4 py-2 rounded">
          Add Property
        </button>
      </form>
    </div>
  );
}