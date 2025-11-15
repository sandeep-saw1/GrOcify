import React from "react";
import TCards from "../TCards/TCards";

const tcardss = [
  {
    id: 1,
    name: "Emily Johnson",
    role: "Food Blogger",
    rating: "⭐⭐⭐⭐⭐",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "FreshBasket is my go-to store for all grocery needs. Their produce is always fresh, and the delivery is super fast. I love the user-friendly interface and variety of organic options!",
  },
  {
    id: 2,
    name: "David Smith",
    role: "Chef",
    rating: "⭐⭐⭐⭐⭐",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "As a chef, quality ingredients are everything. FreshBasket consistently delivers the best vegetables, herbs, and pantry staples. Highly recommended!",
  },
  {
    id: 3,
    name: "Alya Zahra",
    role: "Model",
    rating: "⭐⭐⭐⭐⭐",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    review:
      "Shopping online with FreshBasket has saved me so much time. I trust them for my family’s weekly groceries—always fresh, affordable, and reliable.",
  },
  {
    id: 4,
    name: "Rahul Verma",
    role: "Fitness Trainer",
    rating: "⭐⭐⭐⭐⭐",
    image: "https://randomuser.me/api/portraits/men/76.jpg",
    review:
      "FreshBasket aligns perfectly with my healthy lifestyle. Their fresh fruits, high-protein snacks, and organic items are always top quality. Delivery is always on time!",
  },
];

const alltesti = tcardss.map((item) => {
  return (
    <TCards
      key={item.id}
      image={item.image}
      name={item.name}
      role={item.role}
      rating={item.rating}
      review={item.review}
    />
  );
});

const Testimonial = () => {
  return (
    <section className="h-100 w-full px-10 md:px-20">
      <h1 className="md:text-5xl text-3xl font-bold flex justify-center gap-2 mt-15">
        <span className="text-orange-500">Customer</span> Saying
      </h1>
      <div className="h-1 w-32 bg-amber-300 mx-auto mt-4 mb-5 rounded-full"></div>
      <div className="flex md:flex-row flex-col h-70 gap-4">{alltesti}</div>
    </section>
  );
};

export default Testimonial;
