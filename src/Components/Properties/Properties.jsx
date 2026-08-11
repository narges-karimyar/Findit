import React from "react";
import Products from "../../Data/Homeprodacts";
import { LuMapPin, LuBedDouble, LuBath, LuLandPlot } from "react-icons/lu";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "How do I start the process of buying a home?",
    answer:
      "Simply reach out to us for a consultation. We'll discuss your goals, budget, and preferences, then guide you step by step.",
  },
  {
    question: "Do I need to get pre-approved for a mortgage first?",
    answer:
      "It's not required to start, but pre-approval helps you know your budget and makes offers stronger.",
  },
  {
    question: "What types of properties do you specialize in?",
    answer:
      "We work with apartments, condos, houses, and villas across a range of budgets and locations.",
  },
  {
    question: "How long does the buying process usually take?",
    answer:
      "It varies, but most clients close within 30–60 days once an offer is accepted.",
  },
  {
    question: "Do you assist with selling properties as well?",
    answer:
      "Yes, we handle both buying and selling, including listing, marketing, and negotiations.",
  },
];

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
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  {
    return (
      <>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 px-9 py-1 mt-50">
          <div>
            <p>Latest Properties</p>
            <h1 className="text-2xl lg:text-6xl w-150 ">Fresh on the market</h1>
          </div>
          <div className="mt-4 w-80  lg:ml-60">
            <p>
              Stay ahead of the curve with our newest listings — handpicked
              homes and investments recently added to the market.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] mt-10 md:mt-20">
          <div className="border-1  mx-5 h-120 w-100  mt-15  rounded-2xl sm:mb-20">
            <aside className="py-5 px-5">
              <h1 className="text-2xl">Explore : All</h1>
              <p className="mt-5">
                Browse our latest properties — from cozy family homes to luxury
                estates. Each listing is carefully selected to match different
                lifestyles and budgets.
              </p>

              <h3 className="text-2xl  mt-5">Type</h3>
              <div className="mt-4">
                <button className=" bg-black text-white px-2 py-2 pt-1 pb-1 rounded m-2 ">
                  All
                </button>
                <button className="bg-gray-200 text-black px-2 py-2 pt-1 pb-1 rounded m-2 ">
                  Sell
                </button>
                <button className="bg-gray-200 text-black px-2 py-2 pt-1 pb-1 rounded m-2">
                  Rent
                </button>
              </div>

              <h3 className="text-2xl  mt-5">Category</h3>

              <div className="mt-4">
                <button className="bg-gray-200 text-black px-2 py-2 pt-1 pb-1 rounded m-2">
                  Apartments
                </button>
                <button className="bg-gray-200 text-black px-2 py-2 pt-1 pb-1 rounded m-2">
                  Condos
                </button>
                <button className="bg-gray-200 text-black px-2 py-2 pt-1 pb-1 rounded m-2">
                  Houses
                </button>
                <button className="bg-gray-200 text-black px-2 py-2 pt-1 pb-1 rounded m-2">
                  Villas
                </button>
                <button className="bg-gray-200 text-black px-2 py-2 pt-1 pb-1 rounded m-2">
                  Villas
                </button>
              </div>
            </aside>
          </div>

          <section className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-8 px-9 py-1 mt-15">
            {/* 1 */}
            <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden w-full ">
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
                      Beds: 4
                      <span className="text-black font-medium">{beds}</span>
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
            <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden w-full">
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
                      Beds: 4
                      <span className="text-black font-medium">{beds}</span>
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
                  <span className="text-xl font-semibold">
                    {" "}
                    $550,000{price}
                  </span>
                </div>
              </div>
            </div>
            {/* 3 */}
            <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden w-full">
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
                      Beds: 4
                      <span className="text-black font-medium">{beds}</span>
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
            <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden w-full">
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
                      Beds: 4
                      <span className="text-black font-medium">{beds}</span>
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
            <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden w-full">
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
                      Beds: 4
                      <span className="text-black font-medium">{beds}</span>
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
            <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden w-full">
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
                      Beds: 4
                      <span className="text-black font-medium">{beds}</span>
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
            </div>{" "}
            {/* 1 */}
            <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden w-full">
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
                      Beds: 4
                      <span className="text-black font-medium">{beds}</span>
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
            <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden w-full">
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
                      Beds: 4
                      <span className="text-black font-medium">{beds}</span>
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
                  <span className="text-xl font-semibold">
                    {" "}
                    $550,000{price}
                  </span>
                </div>
              </div>
            </div>
            {/* 3 */}
            <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden w-full">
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
                      Beds: 4
                      <span className="text-black font-medium">{beds}</span>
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
            <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden w-full">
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
                      Beds: 4
                      <span className="text-black font-medium">{beds}</span>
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
            <div className="rounded-3xl bg-gray-50 shadow-sm overflow-hidden w-full">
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
                      Beds: 4
                      <span className="text-black font-medium">{beds}</span>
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
          </section>
          {/* 11111 */}
        </div>
        <div className=" px-20 mt-60">
          <div>
            <p>FAQ</p>
            <h1 className="text-2xl lg:text-4xl w-150 ">
              Frequently Asked Questions
            </h1>
          </div>
          <div className="mt-4 w-150">
            <p>
              Got questions? We’ve answered some of the most common ones to
              guide you through your real estate journey.
            </p>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row justify-start items-start gap-6  py-20 px-20">
          <img
            src={Products[33].image}
            alt={Products[33].name}
            className="h-150 w-110 rounded-2xl shrink-0"
          />

          <div className="divide-y divide-[#3a3a30] w-fit ">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={index} className="py-5">
                  <button
                    onClick={() => toggle(index)}
                    className="flex w-full items-center justify-between text-left"
                  >
                    <span className="text-base md:text-lg text-black font-medium">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="ml-4 flex h-8 w-8 shrink-0 items-center justify-center text-black"
                    >
                      <Plus size={20} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-10 text-sm md:text-base text-[#030303] leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </>
    );
  }
}

export default About;
