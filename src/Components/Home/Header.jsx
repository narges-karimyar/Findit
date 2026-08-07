import React from "react";
import Products from "../../Data/Homeprodacts";
import { LuStar } from "react-icons/lu";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="bg-[#f5f5f5] pt-40 pb-0">
      <header className="mt-5">
        <span className="flex justify-center gap-2  p-2 items-center">
          <div className="bg-black rounded-full p-1 flex items-center justify-center w-fit">
            <LuStar className="text-white fill-white" lg:size={16} size={10} />
          </div>
          <p className="text:xm lg:2xl">Your trusted partner in real estate</p>
        </span>
        <div className="flex flex-col items-center justify-center text-center gap-6">
          <h1 className="text-2xl lg:text-7xl">
            Your dream home,
            <br />
            just a step away
          </h1>

          <p className="max-w-2xl text-gray-600 text-sm lg:text-xl sm:py-5 px-5">
            Discover handpicked properties that match your lifestyle, whether
            you're buying, selling, or investing.
          </p>

          <div className="flex gap-4">
            <Link to="/properties">
              <button className="bg-black text-white px-6 py-3 rounded-full">
                Explore properties
              </button>
            </Link>

            <Link to="/contact">
              <button className="border border-black px-6 py-3 rounded-full">
                Book a visit
              </button>
            </Link>
          </div>
        </div>
      </header>

      <div className="flex justify-center">
        <video
          controls
          autoPlay
          muted
          loop
          className="w-400 py-15 px-15 rounded-xl"
        >
          <source src={Products[0].image} type="video/mp4" />
        </video>
      </div>
    </div>
  );
}

export default Header;
