
"use client";

import { useEffect, useState } from "react";
import Carousel from "./components/Carousle";
import { HandCoins, Hotel, House } from "lucide-react";
import Image from "next/image";

export default function Home() {
 



  return (

    <div>

      <div className="p-5">
        <Carousel />
      </div>

      <div className="flex justify-center mt-20">

        <h1 className="text-yellow-600 text-2xl font-serif">Let's Search</h1><br />


      </div>
      <div className="flex justify-center mt-3">

        <h1 className=" text-4xl text-black font-serif ">what are you looking for ?</h1>
      </div>
      <div className="p-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {/* Home Card */}
          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition cursor-pointer">
            <div className="text-4xl mb-4 text-black"><House /></div>
            <h2 className="text-xl text-black font-semibold mb-2">Home</h2>
            <p className="text-gray-600">
              Find your dream home with the best deals.
            </p>
          </div>

          {/* Property Card */}
          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition cursor-pointer">
            <div className="text-4xl mb-4 text-black"><Hotel /></div>
            <h2 className="text-xl font-semibold text-black mb-2">Property</h2>
            <p className="text-gray-600">
              Explore a wide range of properties available.
            </p>
          </div>

          {/* Rent Card */}
          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition cursor-pointer">
            <div className="text-4xl mb-4 text-black"><HandCoins /></div>
            <h2 className="text-xl font-semibold text-black mb-2">Rent</h2>
            <p className="text-gray-600">
              Find affordable rental homes and apartments.
            </p>
          </div>


          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition cursor-pointer">
            <div className="text-4xl mb-4 text-black"><Hotel /></div>
            <h2 className="text-xl font-semibold text-black mb-2">Office</h2>
            <p className="text-gray-600">
              Office Floors are also available in all areas
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition cursor-pointer">
            <div className="text-4xl mb-4 text-black"><Hotel /></div>
            <h2 className="text-xl font-semibold text-black mb-2">Apartment</h2>
            <p className="text-gray-600">
              Apartments are also available for living Family
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition cursor-pointer">
            <div className="text-4xl mb-4 text-black"><Hotel /></div>
            <h2 className="text-xl font-semibold text-black mb-2">Residential</h2>
            <p className="text-gray-600">
              We have commercial property, if you want just contact us
            </p>
          </div>



        </div>


      </div>
      <div className="p-10">
        <h1 className="text-yellow-500 text-2xl font-serif">Who we are</h1>
        <h1 className="font-serif text-3xl">About the Estate Private Limited </h1>
        <div className="flex">
          <div className="font-serif w-200 p-10">Estate Private Limited is one of the leading and prominent
            real estate consultants in India. The company offers
            to its clients a complete spectrum services in the field

            in India professional commercial knowledge and residential
            real estate, and experience for realisation of projects, increase of efficiency and profitability
            business in a diverse investment portfolio.

            Estate Private Limited is renowned and recognised in the Indian real
            estate industry for its specialised easing and investment
            advisory services. Bringing a gamut of strategic,
            operational and consultancy services, our focus is to
            attain of global service standards with local expertise.</div>
          <div>
            <Image src="https://www.earthumrealty.com/assets/images/about.jpg" alt="about" height={400} width={400} />
          </div>

        </div>
      </div>
      <div>
        <div className="p-10">
          <h1 className="text-yellow-600 text-2xl font-serif">Properties</h1>
          <h1 className="text-3xl font-serif">Property Type</h1>
          <div>
            <h1 className="text-2xl font-serif mt-10">Commercial Property</h1>

            <div className="flex">
              <div className="font-serif w-200 p-10">
                Estate Private Limited is a commercial real estate company specializing in the
                acquisition, leasing and management of premier commercial properties.
                We have a number of well-equipped offices, sales, manufacturing and
                production facilities to suit the diverse needs of
                your business. Our team of real estate professionals work tirelessly
                to understand your unique needs and provide the right solutions to
                maximize profitability and growth potential.

                Estate Private Limited, we pride ourselves on our deep industry knowledge,
                exceptional customer service, and commitment to building strong
                relationships with our long-term customers. Whether you're looking
                to lease new office space, buy property or invest in business development,
                we provide expertise and support at every stage of the process.
              </div>
              <div>
                <Image src="https://www.earthumrealty.com/assets/images/commercial%20(1).jpg" alt="commercial" height={400} width={400} />
              </div>

            </div>

          </div>
          <div>
            <h1 className="text-2xl font-serif mt-10">Residential Property</h1>

            <div className="flex">
              <div className="font-serif w-[800px] p-10">
                Estate Private Limited is the leading real estate company dedicated to delivering
                exceptional properties to suit all lifestyles and preferences. Our
                comprehensive portfolio includes luxury homes, contemporary apartments,
                community homes and townhomes, ensuring we have the best property for
                everyone and family.

                Focused on quality, comfort and community, our team of real
                estate professionals is committed to helping you find your dream home.
                We make it a seamless, stress-free experience by providing personalized
                service to guide you through every step of buying, selling or renting a home.
              </div>
              <div>
                <Image src="https://www.earthumrealty.com//assets/images/residential-property/residential%20.jpg" alt="commercial" height={400} width={400} />
              </div>

            </div>

          </div>
        </div>
      </div>

    </div>
  );
}