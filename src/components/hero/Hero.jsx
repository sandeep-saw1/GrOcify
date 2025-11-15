import React from "react";

const Hero = () => {
  return (
    <div className="min-h-screen py-30 md:px-20 px-5 flex flex-col md:flex-row items-center justify-between gap-10 py-10">
      {/* left section */}
      <div className="w-full md:w-1/2 text-center md:text-left">
        <p className="bg-orange-100 rounded-full w-fit mx-auto md:mx-0 px-4 py-1 text-orange-400 font-medium">
          Export Best Quality…
        </p>

        <h1 className="mt-4 font-bold text-4xl sm:text-5xl md:text-6xl leading-tight">
          Tasty Organic{" "}
          <span className="text-orange-400">Fruits</span> &{" "}
          <span className="text-orange-400">Veggies</span> In Your City
        </h1>

        <p className="mt-4 md:text-base text-sm leading-relaxed">
          Bred for a high content of beneficial substances. Our products are all
          fresh and healthy.
        </p>

        <button className="py-3 px-6 text-lg md:text-xl text-white bg-gradient-to-b from-orange-400 to-orange-500 mt-6 hover:scale-95 transition-all duration-150 cursor-pointer rounded-lg">
          Shop Now
        </button>
      </div>

      {/* right image section */}
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          className="rounded-2xl w-full max-w-md md:max-w-lg object-cover"
          src="https://cdn.pixabay.com/photo/2023/10/27/19/53/fruit-8346152_1280.jpg"
          alt="Fresh Fruits and Veggies"
        />
      </div>
    </div>
  );
};

export default Hero;
