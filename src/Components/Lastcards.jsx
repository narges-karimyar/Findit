import React from "react";
import Products from "../Data/Homeprodacts";
function Last() {
  return (
    <>
      <div className="bg-black text-white grid grid-cols-1 md:grid-cols-3 gap-5 py-5 mt-20 ">
        {/* 1 */}
        <div className="p-10  ">
          <h1 className="text-6xl pb-3">$150M+</h1>
          <p>
            <b>Properties sold</b>
          </p>
          <p>
            Over $150M in sales, helping clients find homes and investments with
            ease and confidence.
          </p>
        </div>
        {/* 2 */}
        <div className="p-10  border-l border-gray-400 ">
          <h1 className="text-6xl pb-3">500+</h1>
          <p>
            <b>Happy clients</b>
          </p>
          <p>
            More than 500 satisfied clients trust us to make their real estate
            journey smooth and successful.
          </p>
        </div>
        {/* 3 */}
        <div className="p-10 border-l border-gray-400  ">
          <h1 className="text-6xl pb-3">20+</h1>
          <p>
            <b>Years of expertise</b>
          </p>
          <p>
            Over 20 years of experience guiding clients with market insight and
            professional advice.
          </p>
        </div>
      </div>

      <section className="mt-15">
        <div className="flex flex-col lg:flex-row py-12 px-12 gap-12 lg:gap-20">
          <div className="w-full lg:w-1/3">
            <p>Latest New</p>
            <h1 className="text-4xl ">Insights & Updates</h1>
          </div>
          <div className="w-full lg:w-1/2  ml-30">
            <p>
              Stay informed with expert tips, market trends, and property advice
              to guide your real estate journey.
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 py-5 px-5">
        {/* 1 */}
        <div className="bg-[#f5f5f5] overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[14].image}
              alt={Products[14].name}
              className="w-full h-64 object-cover rounded-xl transition-transform duration-300 hover:scale-110"
            />
          </div>

          <div className="p-4">
            <h1 className="text-xl font-semibold">
              The Power of Natural Light in Architectural Design
            </h1>
            <p className="text-gray-600">
              Natural light plays a crucial role in shaping architectural
              design, offering both aesthetic and func
            </p>
          </div>
        </div>
        {/* 2 */}
        <div className="bg-[#f5f5f5] overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[15].image}
              alt={Products[15].name}
              className="w-full h-64 object-cover rounded-xl transition-transform duration-300 hover:scale-110"
            />
          </div>

          <div className="p-4">
            <h1 className="text-xl font-semibold">
              Photography: Capturing the Essence of Buildings
            </h1>
            <p className="text-gray-600">
              Architectural photography goes beyond simply documenting
              structures; it captures the soul of a build
            </p>
          </div>
        </div>
        {/* 3 */}
        <div className="bg-[#f5f5f5]  overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[16].image}
              alt={Products[16].name}
              className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110 rounded-xl"
            />
          </div>

          <div className="p-4">
            <h1 className="text-xl font-semibold">
              The Future of Smart Homes: Innovative Interior Design
            </h1>
            <p className="text-gray-600">
              The rise of smart homes is transforming the way we live, blending
              cutting-edge technology with innov
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
export default Last;
