import React from "react";
import { motion } from "framer-motion";
import { IoMdCheckmarkCircle } from "react-icons/io";
import { FaTruck, FaLeaf } from "react-icons/fa";
import { GiMilkCarton, GiChickenOven } from "react-icons/gi";

const features = [
  {
    id: 1,
    icon: <FaLeaf className="w-6 h-6" />,
    title: "Farm-fresh Produce",
    desc: "Directly sourced from trusted local farms — seasonal veggies & fruits at peak freshness.",
  },
  {
    id: 2,
    icon: <GiChickenOven className="w-6 h-6" />,
    title: "Quality Meat & Poultry",
    desc: "Hygienically processed and handled with a strict cold-chain to preserve quality.",
  },
  {
    id: 3,
    icon: <GiMilkCarton className="w-6 h-6" />,
    title: "Dairy & Eggs",
    desc: "Fresh dairy essentials, paneer, milk and eggs from verified farms.",
  },
  {
    id: 4,
    icon: <FaTruck className="w-6 h-6" />,
    title: "Fast & Safe Delivery",
    desc: "Temperature-controlled packaging and contact-free delivery options.",
  },
];

const heroVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: (i) => ({ opacity: 1, scale: 1, transition: { delay: i * 0.12 } }),
};

export default function AboutUs() {
  return (
    <div className="w-full bg-white text-gray-800">
      {/* HERO */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={heroVariants}
        className="relative overflow-hidden bg-gradient-to-r from-orange-50 to-orange-100 py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto text-center md:py-13">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Fresh From Farm to Your Doorstep
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            We connect you directly with local farmers, bringing you the freshest, 
            highest quality produce while supporting sustainable agriculture.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <div className="flex items-center text-orange-500">
              <IoMdCheckmarkCircle className="w-5 h-5 mr-2" />
              <span>100% Fresh Guarantee</span>
            </div>
            <div className="flex items-center text-orange-500">
              <IoMdCheckmarkCircle className="w-5 h-5 mr-2" />
              <span>Support Local Farmers</span>
            </div>
            <div className="flex items-center text-orange-500">
              <IoMdCheckmarkCircle className="w-5 h-5 mr-2" />
              <span>Eco-Friendly Packaging</span>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* FEATURES */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 py-25">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Us?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're committed to delivering the highest quality farm products with 
              transparency and care at every step.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={cardVariants}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100"
              >
                <div className="text-orange-500 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={heroVariants}
        className="bg-orange-50 py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Our Mission
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            To revolutionize the way people access fresh, healthy food by creating 
            a direct bridge between local farmers and urban consumers. We believe 
            everyone deserves access to nutritious, sustainably grown produce 
            while supporting the hardworking farmers who make it possible.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-orange-500 mb-2">1000+</div>
              <div className="text-gray-600">Happy Families</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-orange-500 mb-2">50+</div>
              <div className="text-gray-600">Local Farms</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-orange-500 mb-2">24h</div>
              <div className="text-gray-600">Fresh Delivery</div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}