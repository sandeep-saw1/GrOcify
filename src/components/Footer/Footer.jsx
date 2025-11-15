import React from "react";
import { LiaDirectionsSolid } from "react-icons/lia";

const Footer = () => {
  return (
    <div className="w-full bg-zinc-400/20 md:mt-5 px-6 md:px-20 py-10 mt-177">
      {/* Main Footer Container */}
      <div className="flex flex-col md:flex-row md:justify-between gap-10">

        {/* Brand */}
        <div className="md:w-1/4">
          <h1 className="font-bold text-3xl">
            Gr<span className="text-orange-400">O</span>cify
          </h1>
          <p className="mt-3 text-sm md:text-base">
            Bred for a high content of beneficial substances. Our products are all
            fresh and healthy.
          </p>
          <p className="mt-3 text-sm">2025 © All Right Reserved</p>
        </div>

        {/* Company */}
        <div className="md:w-1/5">
          <h1 className="text-xl font-bold">Company</h1>
          <p className="mt-4">About</p>
          <p className="mt-2">FAQ's</p>
        </div>

        {/* Support */}
        <div className="md:w-1/5">
          <h1 className="text-xl font-bold">Support</h1>
          <p className="mt-4">Support center</p>
          <p className="mt-2">Feedback</p>
          <p className="mt-2">Contact Us</p>
        </div>

        {/* Stay Connected */}
        <div className="md:w-1/3">
          <h1 className="text-xl font-bold">Stay Connected</h1>
          <p className="mt-3">
            Questions or Feedback? we'd love to hear from you.
          </p>
          <div className="flex items-center bg-zinc-300/40 w-full rounded-lg px-2 py-2 mt-3">
            <input
              type="text"
              placeholder="Email Address"
              className="flex-1 bg-transparent outline-none"
            />
            <div className="bg-orange-400 h-10 w-10 rounded-full text-white text-2xl flex justify-center items-center">
              <LiaDirectionsSolid />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Footer;
