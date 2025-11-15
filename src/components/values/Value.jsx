import React from "react";
import { motion } from "motion/react";

const alldata = [
  {
    id: 1,
    title: "Trust",
    description:
      "It is a long established fact that a reader will be distracted by the readable.",
    icon: "❤️",
  },
  {
    id: 2,
    title: "Food Safety",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    icon: "🛡️",
  },
  {
    id: 3,
    title: "Always Fresh",
    description:
      "It is a long established fact that a reader will be distracted by the readable.",
    icon: "🍃",
  },
  {
    id: 4,
    title: "100% Organic",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    icon: "🌱",
  },
];

const seedata = alldata.map((cardss) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onHoverStart={() => console.log("hover started!")}
     className="flex-1 bg-amber-500/20 backdrop-blur-3xl p-4 rounded-lg overflow-hidden transition-all duration-300"

      key={cardss.id}
    >
      <h1 className="text-2xl font-bold">{cardss.title}</h1>
      <p>{cardss.description}</p>
      <div className="text-6xl">{cardss.icon}</div>
    </motion.div>
  );
});
const Value = () => {
  return (
    <div className="text-center my-10 md:px-20 px-10">
      <h1 className="md:text-5xl text-3xl font-bold flex justify-center gap-2">
        <span className="text-orange-500">Our</span> Values
      </h1>
      <div className="h-1 w-32 bg-amber-300 mx-auto mt-4 mb-5 rounded-full"></div>
      <div className="flex md:flex-row flex-col gap-5">{seedata}</div>
    </div>
  );
};

export default Value;
