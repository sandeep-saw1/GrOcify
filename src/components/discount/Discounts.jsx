import React from "react";

const Discounts = () => {
  return (
    <div className="md:h-75 h-90 w-full bg-zinc-400/15 md:px-20 px-10 flex md:flex-row flex-col" style={{backgroundImage:"url('https://cdn.pixabay.com/photo/2022/02/16/11/05/lemon-slices-7016546_1280.png')"}}>
      <span className="md:text-9xl text-6xl text-orange-500 font-bold md:transform md:-mr-20 md:-rotate-90">
        20%
      </span>
      <div className="md:w-110 w-full">
        <h1 className="md:text-7xl text-5xl font-bold">First Order Discount!</h1>
        <p className="mt-2">
          Enjoy an exclusive first order discount on our grocery website! Shop
          fresh essentials and save big on your first purchase. Fast delivery
          and quality guaranteed.
        </p>
        <button className="py-2 px-5 text-lg md:text-xl text-white bg-gradient-to-b from-orange-400 to-orange-500 mt-3 hover:scale-95 transition-all duration-150 cursor-pointer rounded-lg">
          Get a Discount
        </button>
      </div>
    </div>
  );
};

export default Discounts;
