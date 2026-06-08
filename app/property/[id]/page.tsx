"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

interface Property {
    id: string;
    title: string;
    location: { city: string; state: string };
    price: number;
    bedrooms: number;
    bathrooms: number;
    area: number;
    type: string;
    status: string;
    description?: string;
    amenities?: string[];
    images?: string[];
}

interface Review {
    _id: string;
    user?: { name: string };
    rating: number;
    comment: string;
}

export default function PropertyDetails() {
    const params = useParams();
    const [reviews, setReviews] = useState<Review[]>([]);
    const id = params.id as string;

    const [property, setProperty] = useState<Property | null>(null);
    const [loading, setLoading] = useState(true);
    const [alreadyBooked, setAlreadyBooked] = useState(false);
    const [checkingBooking, setCheckingBooking] = useState(true);

    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [reviewLoading, setReviewLoading] = useState(false);
    const [date, setDate] = useState("");
    const [bookingLoading, setBookingLoading] = useState(false);


    useEffect(() => {
        if (!id) return;

        const fetchReviews = async () => {
            try {
                const res = await fetch(`/api/review/${id}`);
                const data = await res.json();

                if (data.success) {
                    setReviews(data.reviews);
                }
            } catch (error) {
                console.error(error);
            }
        };

        fetchReviews();
    }, [id]);

    const handleReview = async () => {
        if (!rating) return alert("Please select rating");

        try {
            setReviewLoading(true);

            const res = await fetch("/api/review", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    property: id,
                    rating,
                    comment,
                }),
            });

            const data = await res.json();

            if (data.success) {
                alert("Review added ✅");
                setComment("");
                setRating(0);

                // refresh reviews
                setReviews((prev) => [data.review, ...prev]);
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setReviewLoading(false);
        }
    };
    useEffect(() => {
        if (!id) return;

        const checkBooking = async () => {
            try {
                const res = await fetch(`/api/booking/check?propertyId=${id}`);

                const data = await res.json();

                if (data.success) {
                    setAlreadyBooked(data.booked);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setCheckingBooking(false);
            }
        };

        checkBooking();
    }, [id]);

    useEffect(() => {
        if (!id) return;

        const fetchProperty = async () => {
            try {
                const res = await fetch(`/api/property/${id}`);
                const data = await res.json();
                setProperty(data.property);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProperty();
    }, [id]);

    const handleBooking = async () => {
        if (!date) {
            alert("Please select a date");
            return;
        }

        try {
            setBookingLoading(true);

            const res = await fetch("/api/booking", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    property: id,
                    visitDate: date,
                }),
            });

            const data = await res.json();

            if (data.success) {
                alert("Booking successful ✅");
                setDate("");
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        } finally {
            setBookingLoading(false);
        }
    };

    if (loading)
        return <p className="p-6 text-center text-lg">Loading...</p>;

    if (!property)
        return <p className="p-6 text-center text-lg">Property not found</p>;

    return (
        <div className="bg-gray-50 min-h-screen py-6 sm:py-8 px-4">
            <div className="max-w-7xl mx-auto">

              
                <div className="flex flex-col lg:flex-row gap-4">

                    
                    <div className="flex flex-col gap-4 w-full">

                       
                        <img
                            src={property.images?.[0]}
                            className="w-full h-[250px] sm:h-[300px] lg:h-[400px] object-cover rounded-2xl shadow-md"
                        />

                        
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                            {property.images?.slice(1, 5).map((img, i) => (
                                <img
                                    key={i}
                                    src={img}
                                    className="h-[120px] sm:h-[140px] lg:h-[150px] w-full object-cover rounded-xl shadow-sm hover:scale-105 transition"
                                />
                            ))}
                        </div>
                    </div>

                    
                    <div className="bg-white p-6 rounded-2xl shadow-lg w-full lg:w-[320px] h-fit lg:sticky lg:top-20">
                        <h2 className="text-xl font-semibold mb-4 text-center lg:text-left">
                            Book a Visit 🏡
                        </h2>

                        <input
                            type="date"
                            className="border p-3 rounded-lg w-full focus:ring-2 focus:ring-yellow-500 outline-none"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />

                        <button
                            onClick={handleBooking}
                            disabled={bookingLoading || alreadyBooked || checkingBooking}
                            className={`mt-4 w-full py-3 rounded-lg font-semibold shadow transition 
    ${alreadyBooked
                                    ? "bg-gray-400 cursor-not-allowed"
                                    : "bg-yellow-600 hover:bg-yellow-700 text-white"
                                }`}
                        >
                            {checkingBooking
                                ? "Checking..."
                                : alreadyBooked
                                    ? "Already Booked"
                                    : bookingLoading
                                        ? "Booking..."
                                        : "Book Visit"}
                        </button>

                        <p className="text-sm text-gray-400 mt-3 text-center">
                            No payment required
                        </p>
                        {alreadyBooked && (
                            <p className="text-sm text-green-600 mt-2 text-center">
                                ✅ You already booked a visit for this property
                            </p>
                        )}
                    </div>
                </div>

                
                <div className="grid lg:grid-cols-3 gap-8 mt-8">

                    
                    <div className="lg:col-span-2">

                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
                            {property.title}
                        </h1>

                        <p className="text-gray-500 mt-2 text-sm sm:text-base">
                            📍 {property.location?.city}, {property.location?.state}
                        </p>

                        <p className="text-yellow-600 text-xl sm:text-2xl md:text-3xl font-bold mt-4">
                            ₹ {property.price}
                        </p>

                        
                        <div className="flex flex-wrap gap-4 sm:gap-6 mt-6 text-gray-700">
                            <div className="bg-white px-4 py-2 rounded-lg shadow text-sm sm:text-base">
                                🛏 {property.bedrooms} Beds
                            </div>
                            <div className="bg-white px-4 py-2 rounded-lg shadow text-sm sm:text-base">
                                🛁 {property.bathrooms} Baths
                            </div>
                            <div className="bg-white px-4 py-2 rounded-lg shadow text-sm sm:text-base">
                                📐 {property.area} sqft
                            </div>
                        </div>

                        <p className="mt-4 text-gray-500 text-sm sm:text-base">
                            {property.type} • {property.status}
                        </p>

                        
                        <div className="mt-8 bg-white p-5 sm:p-6 rounded-2xl shadow">
                            <h2 className="text-lg sm:text-xl font-semibold mb-3">
                                Description
                            </h2>
                            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                                {property.description || "No description available"}
                            </p>
                        </div>

                       
                        {property.amenities && property.amenities.length > 0 && (
                            <div className="mt-6 bg-white p-5 sm:p-6 rounded-2xl shadow">
                                <h2 className="text-lg sm:text-xl font-semibold mb-3">
                                    Amenities
                                </h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
                                    {property.amenities.map((item, i) => (
                                        <span
                                            key={i}
                                            className="bg-yellow-100 text-yellow-800 text-center px-3 py-2 rounded-lg text-xs sm:text-sm font-medium truncate"
                                            title={item}
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                </div>
               
                <div className="mt-8 bg-white p-5 sm:p-6 rounded-2xl shadow">
                    <h2 className="text-lg sm:text-xl font-semibold mb-4">
                        Reviews ⭐
                    </h2>

                   
                    <div className="mb-6">
                        <div className="flex gap-2 mb-3">
                            {[1, 2, 3, 4, 5].map((num) => (
                                <button
                                    key={num}
                                    onClick={() => setRating(num)}
                                    className={`text-xl ${rating >= num ? "text-yellow-500" : "text-gray-300"
                                        }`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>

                        <textarea
                            placeholder="Write your review..."
                            className="w-full border p-3 rounded-lg mb-3"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                        />

                        <button
                            onClick={handleReview}
                            className="bg-yellow-600 text-white px-4 py-2 rounded-lg"
                        >
                            {reviewLoading ? "Submitting..." : "Submit Review"}
                        </button>
                    </div>

                   
                    <div className="space-y-4">
                        {reviews.length === 0 && (
                            <p className="text-gray-500">No reviews yet</p>
                        )}

                        {reviews.map((rev) => (
                            <div key={rev._id} className="border-b pb-3">
                                <p className="font-semibold">{rev.user?.name || "User"}</p>
                                <p className="text-yellow-500">
                                    {"★".repeat(rev.rating)}
                                </p>
                                <p className="text-gray-600 text-sm">{rev.comment}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}