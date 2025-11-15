import React from "react";
import { motion } from "framer-motion";
import { FaShoppingCart, FaMapMarkerAlt, FaTruck, FaHome, FaClock, FaShieldAlt } from "react-icons/fa";
import { GiReceiveMoney } from "react-icons/gi";
import Footer from "../Footer/Footer";

const deliverySteps = [
  {
    id: 1,
    icon: <FaShoppingCart className="w-8 h-8" />,
    title: "Place Your Order",
    description: "Browse our fresh selection and add items to your cart. Choose your preferred delivery time slot.",
    details: [
      "Select from 100+ fresh products",
      "Real-time inventory updates",
      "Choose delivery date & time",
      "Secure payment options"
    ],
    duration: "2-5 mins",
    color: "bg-orange-500"
  },
  {
    id: 2,
    icon: <FaMapMarkerAlt className="w-8 h-8" />,
    title: "Order Confirmation",
    description: "We verify your order and confirm availability with our partner farms. You'll receive instant confirmation.",
    details: [
      "Instant order confirmation",
      "Farm availability check",
      "SMS & email updates",
      "Order tracking enabled"
    ],
    duration: "15-30 mins",
    color: "bg-orange-500"
  },
  {
    id: 3,
    icon: <FaTruck className="w-8 h-8" />,
    title: "Farm to Hub",
    description: "Fresh produce is carefully harvested and transported to our temperature-controlled processing hubs.",
    details: [
      "Direct from farm collection",
      "Temperature monitoring",
      "Quality inspection",
      "Hygienic packaging"
    ],
    duration: "2-4 hours",
    color: "bg-orange-500"
  },
  {
    id: 4,
    icon: <FaHome className="w-8 h-8" />,
    title: "Out for Delivery",
    description: "Your order is loaded into our refrigerated vehicles and dispatched for delivery to your doorstep.",
    details: [
      "Live tracking available",
      "Refrigerated transport",
      "Contactless delivery",
      "Driver updates"
    ],
    duration: "1-3 hours",
    color: "bg-orange-500"
  },
  {
    id: 5,
    icon: <GiReceiveMoney className="w-8 h-8" />,
    title: "Delivery & Satisfaction",
    description: "Receive your fresh order at your preferred time. Quality guaranteed or your money back.",
    details: [
      "Contactless handover",
      "Quality verification",
      "Easy returns policy",
      "Feedback collection"
    ],
    duration: "5-10 mins",
    color: "bg-orange-500"
  }
];

const serviceFeatures = [
  {
    icon: <FaClock className="w-6 h-6" />,
    title: "Same Day Delivery",
    description: "Order by 12 PM, get delivery by 8 PM"
  },
  {
    icon: <FaShieldAlt className="w-6 h-6" />,
    title: "Quality Guarantee",
    description: "100% fresh or your money back"
  },
  {
    icon: <FaTruck className="w-6 h-6" />,
    title: "Free Delivery",
    description: "On all orders above ₹499"
  }
];

const deliveryZones = [
  { area: "City Center", delivery: "2-4 hours", fee: "Free" },
  { area: "Suburban Areas", delivery: "4-6 hours", fee: "₹49" },
  { area: "Outskirts", delivery: "6-8 hours", fee: "₹99" }
];

const stepVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: (i) => ({ 
    opacity: 1, 
    x: 0, 
    transition: { 
      delay: i * 0.2,
      duration: 0.6 
    } 
  })
};

const featureVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5 }
  }
};

export default function DeliveryProcess() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br py-25 from-orange-50 to-orange-100 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Our Delivery Process
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto mb-8"
          >
            From farm to your doorstep in hours, not days. Discover how we maintain freshness throughout our delivery journey.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {serviceFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={featureVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-orange-500 mb-4 flex justify-center">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Delivery Steps */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A seamless 5-step process ensuring you get the freshest produce possible
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-orange-200 transform -translate-x-1/2 hidden md:block"></div>
            
            {/* Steps */}
            <div className="space-y-12">
              {deliverySteps.map((step, index) => (
                <motion.div
                  key={step.id}
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={stepVariants}
                  className={`relative flex flex-col md:flex-row items-center ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Step Content */}
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'} mb-8 md:mb-0`}>
                    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                      <div className="flex items-start mb-4">
                        <div className={`${step.color} text-white rounded-lg p-3 mr-4`}>
                          {step.icon}
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            {step.title}
                          </h3>
                          <div className="flex items-center text-orange-500 text-sm mb-2">
                            <FaClock className="w-4 h-4 mr-1" />
                            <span>{step.duration}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-4">
                        {step.description}
                      </p>
                      <ul className="space-y-2">
                        {step.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-600">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Step Number */}
                  <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10">
                    <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-lg">
                      {step.id}
                    </div>
                  </div>

                  {/* Spacer for mobile */}
                  <div className="md:w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Zones & Pricing */}
      <section className="bg-orange-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Delivery Zones & Pricing
            </h2>
            <p className="text-lg text-gray-600">
              We deliver across the city with different time slots and pricing
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              {deliveryZones.map((zone, index) => (
                <div key={index} className="p-8 text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {zone.area}
                  </h3>
                  <div className="text-orange-500 text-2xl font-bold mb-2">
                    {zone.delivery}
                  </div>
                  <div className="text-gray-600 mb-4">
                    Average delivery time
                  </div>
                  <div className="text-lg font-semibold text-gray-900">
                    Delivery: {zone.fee}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <p className="text-gray-600">
              <span className="font-semibold">Minimum order:</span> ₹199 | 
              <span className="font-semibold"> Free delivery:</span> On orders above ₹499 | 
              <span className="font-semibold"> Delivery hours:</span> 7 AM - 10 PM
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-8 text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Experience Freshness?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Place your first order today and get fresh produce delivered to your doorstep
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-orange-500 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Start Shopping
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-500 transition-colors"
              >
                Download App
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}