import React from "react";
import Products from "../Data/Homeprodacts";

export default function Footer() {
  return (
    <footer className="bg-black text-white  mt-90 ">
      <div className="relative px-5 pt-10">
        <div className="relative rounded-2xl overflow-hidden max-w-6xl mx-auto mt-[-200px]">
          <img
            src={Products[20].image}
            alt={Products[20].name}
            className="w-full h-[420px] object-cover "
          />
          <div className="absolute bottom-0 left-0 right-0 h-100 bg-gradient-to-t from-[#000] to-transparent"></div>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-white text-xl md:text-3xl font-medium max-w-2xl">
              Ready to find your dream home?
            </h1>
            <p className="text-white/80 max-w-lg mt-5">
              Whether you're buying, selling, or investing, our team is here to
              guide you every step of the way. Let's make your next move simple
              and successful.
            </p>
            <button className="mt-6 px-8 py-3 bg-white text-black rounded-3xl hover:bg-gray-100 transition-colors">
              Schedule a consultation
            </button>
          </div>
        </div>
      </div>

      {/* Link columns */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 max-w-6xl mx-auto py-16 px-5">
        {/* Contact */}
        <div>
          <h6 className="font-semibold mb-4">Contact Us</h6>
          <ul className="space-y-3 text-white/70 text-sm">
            <li>123 Main Street, Suite 456, Cityville, ST 78901</li>
            <li>
              <a href="tel:1234567890" className="hover:text-white">
                (123) 456-7890
              </a>
            </li>
            <li>
              <a href="tel:9876543210" className="hover:text-white">
                (987) 654-3210
              </a>
            </li>
            <li>
              <a href="mailto:info@findit.com" className="hover:text-white">
                info@findit.com
              </a>
            </li>
          </ul>
        </div>

        {/* Our Company */}
        <div>
          <h6 className="font-semibold mb-4">Our Company</h6>
          <ul className="space-y-3 text-white/70 text-sm">
            <li>
              <a href="#" className="hover:text-white">
                All Properties
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Property for Buy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Property for Rent
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Our Agents
              </a>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h6 className="font-semibold mb-4">Quick Links</h6>
          <ul className="space-y-3 text-white/70 text-sm">
            <li>
              <a href="#" className="hover:text-white">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Latest News
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                404
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h6 className="font-semibold mb-4">Join Our Newsletter</h6>
          <p className="text-white/70 text-sm mb-4">
            Sign up for updates on our latest news.
          </p>
          <div className="flex items-center bg-white rounded-full pl-4 pr-1 py-1">
            <input
              type="email"
              placeholder="Enter your e-mail"
              className="bg-transparent outline-none text-black text-sm flex-1 placeholder:text-gray-400"
            />
            <button
              type="button"
              className="bg-black text-white rounded-full w-8 h-8 flex items-center justify-center shrink-0"
            >
              →
            </button>
          </div>
          <p className="text-white/50 text-xs mt-4">
            By clicking subscribe, you agree to the{" "}
            <a href="/legal/terms-of-service" className="underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="/legal/privacy-policy" className="underline">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-6xl mx-auto px-5 py-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/60 text-sm">
        <p>
          Copyright © 2025 - Findit by{" "}
          <span className="text-white font-medium">Marcframe</span>. All rights
          reserved.
        </p>
        <div className="flex items-center gap-4">
          <span>Follow us :</span>
          <a href="https://instagram.com" className="hover:text-white">
            Instagram
          </a>
          <a href="https://facebook.com" className="hover:text-white">
            Facebook
          </a>
          <a href="https://youtube.com" className="hover:text-white">
            Youtube
          </a>
        </div>
      </div>
    </footer>
  );
}
