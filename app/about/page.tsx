export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-6">
        About Us
      </h1>

      {/* Intro */}
      <p className="text-gray-600 text-center max-w-2xl mx-auto mb-10">
        We are a trusted real estate platform helping people find their dream homes.
        Our mission is to make property buying, selling, and renting simple,
        transparent, and affordable.
      </p>

      {/* Sections */}
      <div className="grid md:grid-cols-3 gap-6">
        
        <div className="p-5 shadow rounded-xl text-center">
          <h2 className="text-xl font-semibold mb-2">Our Mission</h2>
          <p className="text-gray-600">
            To simplify real estate for everyone by providing reliable listings
            and seamless experience.
          </p>
        </div>

        <div className="p-5 shadow rounded-xl text-center">
          <h2 className="text-xl font-semibold mb-2">Our Vision</h2>
          <p className="text-gray-600">
            To become the most trusted real estate platform in the country.
          </p>
        </div>

        <div className="p-5 shadow rounded-xl text-center">
          <h2 className="text-xl font-semibold mb-2">Our Values</h2>
          <p className="text-gray-600">
            Transparency, trust, and customer satisfaction are our core values.
          </p>
        </div>

      </div>

      {/* Team Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-center mb-6">
          Our Team
        </h2>

        <div className="grid sm:grid-cols-2  md:grid-cols-2 gap-6">
          
          <div className="text-center">
            <img
              src="https://tse3.mm.bing.net/th/id/OIP.quyRR-QjgUYHllU6XPH22AAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"
              className="mx-auto rounded-full mb-3"
            />
            <h3 className="font-semibold"> MUKUL SINGH</h3>
            <p className="text-gray-500 text-sm">Partner</p>
          </div>

          

          <div className="text-center">
            <img
              src="https://tse3.mm.bing.net/th/id/OIP.quyRR-QjgUYHllU6XPH22AAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"
              className="mx-auto rounded-full mb-3"
            />
            <h3 className="font-semibold">XYZ</h3>
            <p className="text-gray-500 text-sm">Partner</p>
          </div>

        </div>
      </div>
    </div>
  );
}