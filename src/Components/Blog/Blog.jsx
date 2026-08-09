import React from "react";
import Products from "../../Data/Homeprodacts";

function About() {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 px-9 py-1 mt-50">
        <div>
          <p>Blog</p>
          <h1 className="text-2xl lg:text-5xl w-150 ">
            Blog Insights & real estate tips
          </h1>
        </div>
        <div className="mt-4 w-80  lg:ml-60">
          <p>
            Our agents combine local knowledge, market expertise, and a passion
            for helping clients find the right property.
          </p>
        </div>
      </div>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 py-5 px-5 mt-5">
        {/* 1 */}
        <div className="bg-[#f5f5f5] overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[14].image}
              alt={Products[14].name}
              className="w-full h-75 object-cover rounded-xl transition-transform duration-300 hover:scale-110"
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
              className="w-full h-75 object-cover rounded-xl transition-transform duration-300 hover:scale-110"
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
              className="w-full h-75 object-cover transition-transform duration-300 hover:scale-110 rounded-xl"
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
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 py-5 px-5">
        {/* 1 */}
        <div className="bg-[#f5f5f5] overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[24].image}
              alt={Products[24].name}
              className="w-full h-75 object-cover rounded-xl transition-transform duration-300 hover:scale-110"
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
              src={Products[25].image}
              alt={Products[25].name}
              className="w-full h-75 object-cover rounded-xl transition-transform duration-300 hover:scale-110"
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
              src={Products[26].image}
              alt={Products[26].name}
              className="w-full h-75 object-cover transition-transform duration-300 hover:scale-110 rounded-xl"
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
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 py-5 px-5">
        {/* 1 */}
        <div className="bg-[#f5f5f5] overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[27].image}
              alt={Products[27].name}
              className="w-full h-75 object-cover rounded-xl transition-transform duration-300 hover:scale-110"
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
              src={Products[28].image}
              alt={Products[28].name}
              className="w-full h-75 object-cover rounded-xl transition-transform duration-300 hover:scale-110"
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
              src={Products[29].image}
              alt={Products[29].name}
              className="w-full h-75 object-cover transition-transform duration-300 hover:scale-110 rounded-xl"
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
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 py-5 px-5">
        {/* 1 */}
        <div className="bg-[#f5f5f5] overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[30].image}
              alt={Products[30].name}
              className="w-full h-75 object-cover rounded-xl transition-transform duration-300 hover:scale-110"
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
        <div className="bg-[#f5f5f5] overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[31].image}
              alt={Products[31].name}
              className="w-full h-75 object-cover rounded-xl transition-transform duration-300 hover:scale-110"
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
        <div className="bg-[#f5f5f5] overflow-hidden relative">
          <div className="overflow-hidden">
            <img
              src={Products[32].image}
              alt={Products[32].name}
              className="w-full h-75 object-cover rounded-xl transition-transform duration-300 hover:scale-110"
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
      </section>
    </>
  );
}

export default About;
