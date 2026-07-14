import { LuMapPin, LuBedDouble, LuBath, LuLandPlot } from "react-icons/lu";
import Products from "../../Data/Homeprodacts";

function PropertyCard({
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
          <p>Latest Properties</p>
          <h1 className="text-5xl">Fresh on the market</h1>
        </div>
        <div className=" w-100 ">
          <p>
            Stay ahead of the curve with our newest listings — handpicked homes
            and investments recently added to the market.
          </p>
        </div>
      </div>

      <div className="m-10">
        <button className="text-center mt-6 px-4 py-1.5 m-2 bg-black text-white rounded-3xl hover:bg-gray-800 transition-colors">
          View All
        </button>
        <button className="text-center mt-6 px-4 py-1.5 m-2 bg-gray-200 text-black rounded-3xl hover:bg-gray-800 transition-colors">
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

      <section className="pt-5 pb-10 text-center bg-[#f5f5f5]">
        <p>Testimonials</p>
        <h1 className="text-5xl">What our clients say</h1>
        <p className="mt-5">Real stories from homeowners and investors</p>
        <p>who trusted us to guide their real estate journey.</p>
      </section>
    </>
  );
}

export default PropertyCard;
