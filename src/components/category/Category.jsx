import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    title: "Fruits & Veggies",
    description:
      "Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.",
    image: "/banner1.png",
    buttonText: "See All",
    path: "/fruits",
  },
  {
    id: 2,
    title: "Dairy & Eggs",
    description:
      "Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses and milk or eggs.",
    image: "/ban2.png",
    buttonText: "See All",
    path: "/dairy",
  },
  {
    id: 3,
    title: "Meat & Seafood",
    description:
      "High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and fish or meat.",
    image: "/ban3.png",
    buttonText: "See All",
    path: "/meat",
  },
];

const Category = () => {
  const allProducts = products.map((cards) => {
    return (
      <motion.div
        key={cards.id}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onHoverStart={() => console.log("hover started!")}
        className="flex-1 rounded-lg overflow-hidden transition-all duration-300"
      >
        <img className="h-50 w-full object-cover" src={cards.image} alt="img" />
        <div className="bg-gray-200 px-4 py-3">
          <h1 className="font-bold text-2xl">{cards.title}</h1>
          <p className="text-sm mt-1">{cards.description}</p>
          <button className="mt-4">
            <Link
              to={cards.path}
              className="py-2  px-5 text-xl text-white bg-gradient-to-b from-orange-400 to-orange-500 mb-2 hover:scale-95 transition-all duration-150 cursor-pointer rounded-lg"
            >
              {cards.buttonText}
            </Link>
          </button>
        </div>
      </motion.div>
    );
  });

  return (
    <div className="text-center my-10 md:px-20 px-10">
      <h1 className="md:text-5xl text-3xl font-bold flex justify-center gap-2">
        <span className="text-orange-500">Shop</span> by Category
      </h1>
      <div className="h-1 w-32 bg-amber-300 mx-auto mt-4 mb-5 rounded-full"></div>
      <div className="flex flex-col md:flex-row gap-5 justify-center mt-15">
        {allProducts}
      </div>
    </div>
  );
};

export default Category;
