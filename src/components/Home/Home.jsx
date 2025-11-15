import React from "react";

import Hero from "../hero/Hero";
import Category from "../category/Category";
import Value from "../values/Value";
import Product from "../products/Product";
import Discounts from "../discount/Discounts";
import Process from "../Process/Process";
import Testimonial from "../Testimonial.jsx/Testimonial";
import Footer from "../Footer/Footer";

const Home = () => {
  return (
    <div>
      <Hero />
      <Category />
      <Value />
      <Product />
      <Discounts />
      <Process />
      <Testimonial />
      <Footer/>
    </div>
  );
};

export default Home;
