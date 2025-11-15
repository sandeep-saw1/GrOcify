import React from "react";
import { motion } from "motion/react";

const TCards = ({ image, name, role, rating, review }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      onHoverStart={() => console.log("hover started!")}
      className="bg-zinc-400/20 w-70 p-4 rounded-lg"
    >
      <div className="flex gap-3 items-center">
        <div>
          <img
            className="h-13 w-13 rounded-full border-red-600 border-2 p-[2px] object-cover"
            src={image}
          />
        </div>
        <div>
          <h1 className="font-bold">{name}</h1>
          <p>{role}</p>
          <p>{rating}</p>
        </div>
      </div>
      <div className="mt-3">
        <p>{review}</p>
      </div>
    </motion.div>
  );
};

export default TCards;
