import React from "react";
import Products from "../../Data/Homeprodacts";
import { LuMapPin, LuBedDouble, LuBath, LuLandPlot } from "react-icons/lu";

function About({
  image,
  category = "Apartments",
  type = "Rent",
  location,
  title,
  beds,
  baths,
  sqft,
  agentImage,
  agentName,
  price,
}) {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 px-9 py-1 mt-50">
        <div>
          <p>Our Agents</p>
          <h1 className="text-2xl lg:text-5xl">
            Meet the experts behind your real estate journey
          </h1>
        </div>
        <div className="mt-5">
          <p>
            Our agents combine local knowledge, market expertise, and a passion
            for helping clients find the right property.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 px-9 py-1 mt-10">
        <div className="bg-[#f5f5f5] rounded-xl overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[13].image}
              alt={Products[13].name}
              className="w-full h-120 rounded  object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>

          <div className="p-4">
            <h1 className="text-xl font-semibold">Steve Parker</h1>
            <p className="text-gray-600">steveparker@example.com</p>
          </div>
        </div>
        {/* 2 */}
        <div className="bg-[#f5f5f5] rounded-xl overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[23].image}
              alt={Products[23].name}
              className="w-full h-120  rounded  object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>

          <div className="p-4">
            <h1 className="text-xl font-semibold">Ingrid Vulk</h1>
            <p className="text-gray-600">ingridvulk@example.com</p>
          </div>
        </div>
        {/* 3 */}
        <div className="bg-[#f5f5f5] rounded-xl overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[12].image}
              alt={Products[12].name}
              className="w-full h-120 rounded object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>

          <div className="p-4">
            <h1 className="text-xl font-semibold">Rachel Gray</h1>
            <p className="text-gray-600">rachelgray@example.com</p>
          </div>
        </div>
      </div>
      {/* second part */}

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
        <div className="flex flex-col gap-6 mt-20">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 px-9 py-1 mt-50">
        <div>
          <p>Latest Properties</p>
          <h1 className="text-5xl">Fresh on the market</h1>
        </div>
        <div className=" w-100  py-4">
          <p>
            Stay ahead of the curve with our newest listings — handpicked homes
            and investments recently added to the market.
          </p>
        </div>
      </div>

      <div className="mt-5 py-8 px-3">
        <button className="text-center mt-6 px-2 py-1.5 m-2 bg-black text-white rounded-3xl hover:bg-gray-800 transition-colors">
          View All
        </button>
        <button className="text-center mt-6 px-2 py-1.5 m-2 bg-gray-200 text-black rounded-3xl hover:bg-gray-800 transition-colors">
          Apartments
        </button>
        <button className="text-center mt-6 px-4 py-1.5 m-2 bg-gray-200 text-black rounded-3xl hover:bg-gray-800 transition-colors">
          Condos
        </button>
        <button className="text-center mt-6 px-4 py-1.5 m-2 bg-gray-200 text-black rounded-3xl hover:bg-gray-800 transition-colors">
          Houses
        </button>
        <button className="text-center mt-6 px-4 py-1.5 m-2 bg-gray-200 text-black rounded-3xl hover:bg-gray-800 transition-colors">
          Villas
        </button>
      </div>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-9 py-1">
        {/* 1 */}
        <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden max-w-sm">
          {/* Image with badges */}
          <div className="relative">
            <img
              src={Products[6].image}
              alt={Products[6].name}
              className="w-full h-95 rounded-lg object-cover  transition-transform duration-300 hover:scale-110"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-black text-white text-sm px-4 py-1.5 rounded-full">
                {category}
              </span>
              <span className="bg-white text-black text-sm px-4 py-1.5 rounded-full">
                {type}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="flex items-center gap-1 text-gray-400 text-sm">
              <LuMapPin size={16} />
              <span>{location}</span>
              <p>Staten Island</p>
            </div>

            <h3 className="text-2xl font-semibold mt-2">
              {title} South Sunlight Apartment
            </h3>

            <div className="flex items-center gap-5 mt-4 text-gray-500 text-sm">
              <div className="flex items-center gap-1">
                <LuBedDouble size={18} />
                <span>
                  Beds: 4<span className="text-black font-medium">{beds}</span>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <LuBath size={18} />
                <span>
                  Baths:2{" "}
                  <span className="text-black font-medium">{baths}</span>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <LuLandPlot size={18} />
                <span>
                  Sqft: 160
                  <span className="text-black font-medium">{sqft}</span>
                </span>
              </div>
            </div>

            <hr className="my-5 border-gray-200" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={Products[12].image}
                  alt={Products[12].name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="font-medium">{agentName}</span>
              </div>
              <span className="text-xl font-semibold">$1,200{price}</span>
            </div>
          </div>
        </div>
        {/* 2 */}
        <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden max-w-sm">
          <div className="relative  overflow-hidden rounded-xl">
            <img
              src={Products[1].image}
              alt={Products[1].name}
              className="w-full h-95 rounded-lg object-cover  transition-transform duration-300 hover:scale-110 "
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-black text-white text-sm px-4 py-1.5 rounded-full">
                Houses
              </span>
              <span className="bg-white text-black text-sm px-4 py-1.5 rounded-full">
                Rent
              </span>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center gap-1 text-gray-400 text-sm">
              <LuMapPin size={16} />
              <span>{location}</span>
              <p>Staten Island</p>
            </div>

            <h3 className="text-2xl font-semibold mt-2">
              {title} South Sunlight Apartment
            </h3>

            <div className="flex items-center gap-5 mt-4 text-gray-500 text-sm">
              <div className="flex items-center gap-1">
                <LuBedDouble size={18} />
                <span>
                  Beds: 4<span className="text-black font-medium">{beds}</span>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <LuBath size={18} />
                <span>
                  Baths:2{" "}
                  <span className="text-black font-medium">{baths}</span>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <LuLandPlot size={18} />
                <span>
                  Sqft: 160
                  <span className="text-black font-medium">{sqft}</span>
                </span>
              </div>
            </div>

            <hr className="my-5 border-gray-200" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={Products[13].image}
                  alt={Products[13].name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="font-medium">{agentName}</span>
              </div>
              <span className="text-xl font-semibold"> $550,000{price}</span>
            </div>
          </div>
        </div>
        {/* 3 */}
        <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden max-w-sm">
          <div className="relative  overflow-hidden rounded-xl">
            <img
              src={Products[2].image}
              alt={Products[2].name}
              className="w-full h-95 rounded-lg object-cover   transition-transform duration-300 hover:scale-110"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-black text-white text-sm px-4 py-1.5 rounded-full">
                {category}
              </span>
              <span className="bg-white text-black text-sm px-4 py-1.5 rounded-full">
                {type}
              </span>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center gap-1 text-gray-400 text-sm">
              <LuMapPin size={16} />
              <span>{location}</span>
              <p>Staten Island</p>
            </div>

            <h3 className="text-2xl font-semibold mt-2">
              {title} South Sunlight Apartment
            </h3>

            <div className="flex items-center gap-5 mt-4 text-gray-500 text-sm">
              <div className="flex items-center gap-1">
                <LuBedDouble size={18} />
                <span>
                  Beds: 4<span className="text-black font-medium">{beds}</span>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <LuBath size={18} />
                <span>
                  Baths:2{" "}
                  <span className="text-black font-medium">{baths}</span>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <LuLandPlot size={18} />
                <span>
                  Sqft: 160
                  <span className="text-black font-medium">{sqft}</span>
                </span>
              </div>
            </div>

            <hr className="my-5 border-gray-200" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={Products[12].image}
                  alt={Products[12].name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="font-medium">{agentName}</span>
              </div>
              <span className="text-xl font-semibold">
                $2,200
                {price}
              </span>
            </div>
          </div>
        </div>
        {/* 4 */}
        <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden max-w-sm">
          <div className="relative overflow-hidden rounded-xl">
            <img
              src={Products[4].image}
              alt={Products[4].name}
              className="w-full h-95 rounded-lg object-cover transition-transform duration-300 hover:scale-110"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-black text-white text-sm px-4 py-1.5 rounded-full">
                {category}
              </span>
              <span className="bg-white text-black text-sm px-4 py-1.5 rounded-full">
                {type}
              </span>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center gap-1 text-gray-400 text-sm">
              <LuMapPin size={16} />
              <span>{location}</span>
              <p>Staten Island</p>
            </div>

            <h3 className="text-2xl font-semibold mt-2">
              {title} South Sunlight Apartment
            </h3>

            <div className="flex items-center gap-5 mt-4 text-gray-500 text-sm">
              <div className="flex items-center gap-1">
                <LuBedDouble size={18} />
                <span>
                  Beds: 4<span className="text-black font-medium">{beds}</span>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <LuBath size={18} />
                <span>
                  Baths:2{" "}
                  <span className="text-black font-medium">{baths}</span>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <LuLandPlot size={18} />
                <span>
                  Sqft: 160
                  <span className="text-black font-medium">{sqft}</span>
                </span>
              </div>
            </div>

            <hr className="my-5 border-gray-200" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={Products[13].image}
                  alt={Products[13].name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="font-medium">{agentName}</span>
              </div>
              <span className="text-xl font-semibold">$1,200{price}</span>
            </div>
          </div>
        </div>
        {/* 5 */}
        <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden max-w-sm">
          <div className="relative overflow-hidden rounded-xl">
            <img
              src={Products[7].image}
              alt={Products[7].name}
              className="w-full h-95 rounded-lg object-cover  transition-transform duration-300 hover:scale-110"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-black text-white text-sm px-4 py-1.5 rounded-full">
                Houses
              </span>
              <span className="bg-white text-black text-sm px-4 py-1.5 rounded-full">
                {type}
              </span>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center gap-1 text-gray-400 text-sm">
              <LuMapPin size={16} />
              <span>{location}</span>
              <p>Staten Island</p>
            </div>

            <h3 className="text-2xl font-semibold mt-2">
              {title} South Sunlight Apartment
            </h3>

            <div className="flex items-center gap-5 mt-4 text-gray-500 text-sm">
              <div className="flex items-center gap-1">
                <LuBedDouble size={18} />
                <span>
                  Beds: 4<span className="text-black font-medium">{beds}</span>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <LuBath size={18} />
                <span>
                  Baths:2{" "}
                  <span className="text-black font-medium">{baths}</span>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <LuLandPlot size={18} />
                <span>
                  Sqft: 160
                  <span className="text-black font-medium">{sqft}</span>
                </span>
              </div>
            </div>

            <hr className="my-5 border-gray-200" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={Products[13].image}
                  alt={Products[13].name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="font-medium">{agentName}</span>
              </div>
              <span className="text-xl font-semibold">$550,000{price}</span>
            </div>
          </div>
        </div>
        {/* 6 */}
        <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden max-w-sm">
          <div className="relative overflow-hidden rounded-xl">
            <img
              src={Products[3].image}
              alt={Products[3].name}
              className="w-full h-95 rounded-lg object-cover transition-transform duration-300 hover:scale-110"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-black text-white text-sm px-4 py-1.5 rounded-full">
                {category}
              </span>
              <span className="bg-white text-black text-sm px-4 py-1.5 rounded-full">
                {type}
              </span>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center gap-1 text-gray-400 text-sm">
              <LuMapPin size={16} />
              <span>{location}</span>
              <p>Staten Island</p>
            </div>

            <h3 className="text-2xl font-semibold mt-2">
              {title} South Sunlight Apartment
            </h3>

            <div className="flex items-center gap-5 mt-4 text-gray-500 text-sm">
              <div className="flex items-center gap-1">
                <LuBedDouble size={18} />
                <span>
                  Beds: 4<span className="text-black font-medium">{beds}</span>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <LuBath size={18} />
                <span>
                  Baths:2{" "}
                  <span className="text-black font-medium">{baths}</span>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <LuLandPlot size={18} />
                <span>
                  Sqft: 160
                  <span className="text-black font-medium">{sqft}</span>
                </span>
              </div>
            </div>

            <hr className="my-5 border-gray-200" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={Products[12].image}
                  alt={Products[12].name}
                  className="w-10 h-10 rounded-full object-cover "
                />
                <span className="font-medium">{agentName}</span>
              </div>
              <span className="text-xl font-semibold">$ $2,200{price}</span>
            </div>
          </div>
        </div>
        <span>
          <button className="mt-6 px-6 py-3 mb-20 bg-gray-900 text-white rounded-3xl hover:bg-gray-800 transition-colors">
            View All properties
          </button>
        </span>
      </section>
    </>
  );
}

export default About;
