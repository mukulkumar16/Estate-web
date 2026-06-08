"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

 

  const handleSubmit = async (e : React.FormEvent) => {
  e.preventDefault();

  const res = await fetch("/api/inquiry", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...form,
    }),
  });

  const data = await res.json();

  if (data.success) {
    alert("Message sent!");
  } else {
    alert(data.message);
  }
};

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-6">
        Contact Us
      </h1>

      <p className="text-center text-gray-600 mb-10">
        Have questions? We'd love to hear from you.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Contact Info */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Get in Touch</h2>
          <p className="text-gray-600">
            Reach out to us anytime and we’ll happily answer your questions.
          </p>

          <p><strong>📍 Address:</strong> H 27, Block H, Noida Sec 116, Noida, Gautam Buddha
Nagar, Uttar Pradesh, 201301</p>
          {/* <p><strong>📧 Email:</strong> support@realestate.com</p> */}
          <p><strong>📞 Phone:</strong> +91 xxxxxxxxxxx</p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="shadow p-5 rounded-xl flex flex-col gap-4"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="border p-2 rounded"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Your Email"
            className="border p-2 rounded"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="phone"
            placeholder="Your phone number"
            className="border p-2 rounded"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          <textarea
            placeholder="Your Message"
            className="border p-2 rounded"
            rows={4}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />

          <button className="bg-blue-600 text-white py-2 rounded">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}