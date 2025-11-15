import React from "react";
import { motion } from "motion/react";
import { IoHeart } from "react-icons/io5";
import { FaRegPlusSquare } from "react-icons/fa";

const Cards = ({ img, name, price, button }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      onHoverStart={() => console.log("hover started!")}
      className="bg-gray-200 h-63 p-2 md:w-50 rounded-lg"
    >
      <div className="flex justify-between">
        <IoHeart className="text-2xl mb-2 text-red-600" />
        <FaRegPlusSquare className="text-2xl mb-2 text-orange-400 cursor-pointer" />
      </div>
      <div>
        <img className="h-30 w-30 md:w-45 object-cover" src={img} />
      </div>
      <div>
        <h1 className="text-xl font-bold">{name}</h1>
        <h1 className="font-bold">${price.toFixed(2)}</h1>
        <button className="py-1 px-2  text-white bg-gradient-to-b from-orange-400 to-orange-500 mb-2 hover:scale-95 transition-all duration-150 cursor-pointer rounded-lg">
          {button}
        </button>
      </div>
    </motion.div>
  );
};

export default Cards;
