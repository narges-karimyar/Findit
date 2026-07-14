import React from "react";
import Products from "../../Data/Homeprodacts";

function Second() {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 py-5 px-5 pt-30">
        <div className="w-200">
          <p className="text-xl ">Featured Properties</p>
          <h1 className="text-3xl md:text-5xl">
            Explore our featured listings
          </h1>
        </div>
        <div className=" lg:w-90 lg:ml-50 ">
          From modern city apartments to spacious family homes, find the one
          that feels just right.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-5 py-5 px-5">
        {/* First Card */}
        <div className="bg-[#f5f5f5] rounded-xl overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[1].image}
              alt={Products[1].name}
              className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
          <div className="absolute top-3 left-3 flex gap-2">
            <button className="bg-black text-white px-1.5 py-1.5 pt-0 pb-0 rounded-xl">
              Houses
            </button>
            <button className="bg-white text-black px-1.5 py-1.5 pt-0 pb-0 rounded-xl">
              Rent
            </button>
          </div>

          <div className="p-4">
            <h1 className="text-xl font-semibold">Marble House</h1>
            <p className="text-gray-600">
              161-03 84th Ave, Queens, NY 11432, USA Queens New York
            </p>
          </div>
        </div>

        {/* Second Card */}
        <div className="bg-[#f5f5f5] rounded-xl overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[2].image}
              alt={Products[2].image}
              className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
          <div className="absolute top-3 left-3 flex gap-2">
            <button className="bg-black text-white px-1.5 py-1.5 pt-0 pb-0 rounded-xl">
              Houses
            </button>
            <button className="bg-white text-black px-1.5 py-1.5 pt-0 pb-0 rounded-xl">
              Rent
            </button>
          </div>

          <div className="p-4">
            <h1 className="text-xl font-semibold">Marble House</h1>
            <p className="text-gray-600">
              161-03 84th Ave, Queens, NY 11432, USA Queens New York
            </p>
          </div>
        </div>
      </div>

      {/* part2 of img card */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-5 px-5">
        {/* 1 */}
        <div className="bg-[#f5f5f5] rounded-xl overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[7].image}
              alt={Products[7].name}
              className="w-auto h-80 object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
          <div className="absolute top-3 left-3 flex gap-2">
            <button className="bg-black text-white px-1.5 py-1.5 pt-0 pb-0 rounded-xl">
              Houses
            </button>
            <button className="bg-white text-black px-1.5 py-1.5 pt-0 pb-0 rounded-xl">
              Rent
            </button>
          </div>

          <div className="p-4">
            <h1 className="text-xl font-semibold">Marble House</h1>
            <p className="text-gray-600">
              161-03 84th Ave, Queens, NY 11432, USA Queens New York
            </p>
          </div>
        </div>
        {/* 2 */}
        <div className="bg-[#f5f5f5] rounded-xl overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[3].image}
              alt={Products[3].name}
              className="w-auto h-80 object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
          <div className="absolute top-3 left-3 flex gap-2">
            <button className="bg-black text-white px-1.5 py-1.5 pt-0 pb-0 rounded-xl">
              Houses
            </button>
            <button className="bg-white text-black px-1.5 py-1.5 pt-0 pb-0 rounded-xl">
              Rent
            </button>
          </div>

          <div className="p-4">
            <h1 className="text-xl font-semibold">Marble House</h1>
            <p className="text-gray-600">
              161-03 84th Ave, Queens, NY 11432, USA Queens New York
            </p>
          </div>
        </div>
        {/* 3 */}
        <div className="bg-[#f5f5f5] rounded-xl overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[5].image}
              alt={Products[5].name}
              className="w-auto h-80 object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
          <div className="absolute top-3 left-3 flex gap-2">
            <button className="bg-black text-white px-1.5 py-1.5 pt-0 pb-0 rounded-xl">
              Houses
            </button>
            <button className="bg-white text-black px-1.5 py-1.5 pt-0 pb-0 rounded-xl">
              Rent
            </button>
          </div>

          <div className="p-4">
            <h1 className="text-xl font-semibold">Marble House</h1>
            <p className="text-gray-600">
              161-03 84th Ave, Queens, NY 11432, USA Queens New York
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#f5f5f5] grid grid-cols-1 lg:grid-cols-2 gap-6 items-start p-6 mt-20">
        {/* Image collage */}
        <div className="relative w-full max-w-[550px] h-[750px] mx-auto mt-10">
          {/* Main tall image */}
          <div className="absolute top-[70px] left-0">
            <img
              src={Products[17].image}
              alt={Products[17].name}
              className="lg:h-[580px] w-full sm:w-[700px] sm:h-[100px] md:w-[520px] object-cover rounded-xl"
            />
          </div>

          {/* Top-right image */}
          <div className="absolute top-0 right-[70px] ">
            <img
              src={Products[19].image}
              alt={Products[19].name}
              className="h-[200px] w-[250px] object-cover rounded-xl"
            />
          </div>

          {/* Bottom-left image */}
          <div className="absolute bottom-0 left-4 ">
            <img
              src={Products[18].image}
              alt={Products[18].name}
              className="h-[200px] w-[220px] object-cover rounded-xl"
            />
          </div>

          {/* Badges */}
          <div className="hidden lg:block relative">
            <div className="absolute top-[55px] left-[170px] bg-white rounded-full shadow-lg px-4 py-2 flex items-center gap-2">
              <span className="bg-black text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                ✓
              </span>
              <span className="text-sm">Trusted Expertise</span>
            </div>

            <div className="absolute top-[225px] left-[10px] bg-white rounded-full shadow-lg px-4 py-2 flex items-center gap-2">
              <span className="bg-black text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                ✓
              </span>
              <span className="text-sm">Tailored to You</span>
            </div>

            <div className="absolute top-[350px] left-[330px] bg-white rounded-full shadow-lg px-4 py-2 flex items-center gap-2">
              <span className="bg-black text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                ✓
              </span>
              <span className="text-sm">Seamless Process</span>
            </div>

            <div className="absolute top-[450px] left-[10px] bg-white rounded-full shadow-lg px-4 py-2 flex items-center gap-2">
              <span className="bg-black text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                ✓
              </span>
              <span className="text-sm">Strong Market Insights</span>
            </div>

            <div className="absolute top-[645px] left-[160px] bg-white rounded-full shadow-lg px-4 py-2 flex items-center gap-2">
              <span className="bg-black text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                ✓
              </span>
              <span className="text-sm">After-Sales Support</span>
            </div>
          </div>
        </div>

        {/* Benefits + cards */}
        <div className="flex flex-col gap-6 mt-60">
          <div>
            <p>Our Benefits</p>
            <h1 className="text-3xl md:text-4xl font-semibold">
              Building dreams, one home at a time
            </h1>
            <p className="text-gray-600 mt-2">
              Our mission goes beyond real estate — it's about guiding you
              through one of life's biggest milestones with heart, expertise,
              and unwavering commitment.
            </p>
          </div>

          {/* cards */}
          <div className="flex flex-col gap-4 p-5">
            <div className="bg-white rounded-lg p-3 h-auto w-full">
              <span className="flex gap-3 items-center">
                <h6 className="font-bold">01.</h6>
                <h5 className="text-lg">Buy a new home</h5>
              </span>
              <p>
                Discover your dream home effortlessly. Explore diverse
                properties and expert guidance for a seamless buying experience.
              </p>
            </div>

            {/* 2 */}
            <div className="bg-white rounded-lg p-3 h-auto w-full">
              <span className="flex gap-3 items-center">
                <h6 className="font-bold">02.</h6>
                <h5 className="text-lg">Rent a home</h5>
              </span>
              <p>
                Discover your dream home effortlessly. Explore diverse
                properties and expert guidance for a seamless buying experience.
                Discover your perfect rental effortlessly. Explore a diverse
                variety of listings tailored precisely to suit your unique
                lifestyle needs.
              </p>
            </div>

            {/* 3 */}
            <div className="bg-white rounded-lg p-3 h-auto w-full">
              <span className="flex gap-3 items-center">
                <h6 className="font-bold">03.</h6>
                <h5 className="text-lg">Sell a home</h5>
              </span>
              <p>
                Sell confidently with expert guidance and effective strategies,
                showcasing your property's best features for a successful sale.
              </p>
            </div>
            <span>
              <button className="mt-6 px-6 py-3 bg-gray-900 text-white rounded-3xl hover:bg-gray-800 transition-colors">
                More about as
              </button>
            </span>
          </div>
        </div>
      </div>

      <section className="mt-20">
        <div className="flex flex-col items-center text-center">
          <p>Explore Cities</p>
          <h1 className="text-3xl font-semibold">Our location for you</h1>
          <p className="max-w-xl">
            Each neighborhood has its own story. Discover the areas that match
            your lifestyle — whether you seek vibrant city energy, peaceful
            family communities, or exclusive luxury living.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 px-9 py-1">
          <div className="py-10 px-2">
            <div className="overflow-hidden rounded-xl">
              <img
                src={Products[9].image}
                alt={Products[9].name}
                className="h-72 w-full object-cover transition-transform duration-300 hover:scale-110 "
              />
            </div>
            <h1>Brooklyn</h1>
            <p>3 Property</p>
          </div>

          <div className="py-10 px-2">
            <div className="overflow-hidden rounded-xl">
              <img
                src={Products[10].image}
                alt={Products[10].name}
                className="h-72 w-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </div>
            <h1>Manhattan</h1>
            <p>4 Property</p>
          </div>

          <div className="py-10 px-2">
            <div className="overflow-hidden rounded-xl">
              <img
                src={Products[11].image}
                alt={Products[11].name}
                className="h-72 w-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </div>
            <h1>Queens</h1>
            <p>6 Property</p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 px-9 py-1">
          <div className="py-10 px-2">
            <div className="overflow-hidden rounded-xl">
              <img
                src={Products[21].image}
                alt={Products[21].name}
                className="h-72 w-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </div>
            <h1>Queens</h1>
            <p>6 Property</p>
          </div>
          <div className="py-10 px-2">
            <div className="overflow-hidden rounded-xl">
              <img
                src={Products[22].image}
                alt={Products[22].name}
                className="h-72 w-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </div>
            <h1>Queens</h1>
            <p>6 Property</p>
          </div>
        </div>
      </section>
      <section className="mt-20">
        <div>
          <img
            src={Products[8].image}
            alt={Products[8].name}
            className="h-200 w-full absolute z-1 "
          />
        </div>

        <div className="relative z-2 px-10 pt-20">
          <div className="mt-5 pt-5">
            <div className="bg-white/90 p-8 rounded-xl max-w-xl">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                Our Process
              </p>
              <h1 className="text-3xl font-bold mt-2">
                Simple steps to your dream home
              </h1>
              <span className="block mt-3 text-gray-600">
                We make buying, selling, or investing in property effortless.
                Here's how we guide you every step of the way.
              </span>

              <div className="mt-6">
                <span className="flex items-center gap-3">
                  <h4 className="text-xl font-semibold">01.</h4>
                  <h4 className="text-xl font-semibold">Discover</h4>
                </span>
                <p className="mt-1 text-gray-600">
                  We start by understanding your goals and lifestyle, then
                  curate properties that match.
                </p>
              </div>

              <div className="mt-6">
                <span className="flex items-center gap-3">
                  <h4 className="text-xl font-semibold">02.</h4>
                  <h4 className="text-xl font-semibold">Experience</h4>
                </span>
                <p className="mt-1 text-gray-600">
                  Guided viewings and expert insights help you explore the best
                  options with confidence.
                </p>
              </div>

              <div className="mt-6">
                <span className="flex items-center gap-3">
                  <h4 className="text-xl font-semibold">03.</h4>
                  <h4 className="text-xl font-semibold">Secure</h4>
                </span>
                <p className="mt-1 text-gray-600">
                  From negotiation to closing, we ensure a seamless, stress-free
                  transaction.
                </p>
              </div>

              <button className="mt-6 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
                Start Your Journey
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Second;
