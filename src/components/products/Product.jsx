import React from "react";
import { useState } from "react";
import Cards from "../cards/Cards";
import { Link } from "react-router-dom";

const Product = () => {
  const list = ["All", "Fruits", "Vagitable", "Dairy", "SeaFood"];
  const [selectTab, setselectTab] = useState("All");
  const filterData = productsdata.filter((item) => {
    if (selectTab === "All") return true;

    if (selectTab === "Fruits")
      return [
        "Fresh Apple",
        "Banana",
        "Mango",
        "Orange",
        "Strawberry",
        "Pineapple",
        "Grapes",
        "Dates",
      ].includes(item.name);

    if (selectTab === "Vagitable")
      return [
        "Tomato",
        "Potato",
        "Carrot",
        "Broccoli",
        "Green Capsi..",
        "Onion",
      ].includes(item.name);

    if (selectTab === "Dairy")
      return [
        "Fresh Milk",
        "Cheddar Ch..",
        "Butter",
        "Fresh Curd",
        "Paneer",
        "Cream",
      ].includes(item.name);

    if (selectTab === "SeaFood")
      return [
        "Fresh Salm..",
        "Prawns",
        "Crab",
        "Tuna Fish",
        "Lobster",
        "Sardines",
      ].includes(item.name);

    return true;
  });

  const allproducts = filterData.map((cardss) => {
    return (
      <Cards
        img={cardss.img}
        name={cardss.name}
        price={cardss.price}
        button={cardss.button}
      />
    );
  });

  return (
    <div className="md:px-20 px-10">
      <div className="text-center my-10 px-10">
        <h1 className="md:text-5xl text-3xl font-bold flex justify-center gap-2">
          <span className="text-orange-500">Our</span> Products
        </h1>

        <div className="h-1 w-32 bg-amber-300 mx-auto mt-4 mb-5 rounded-full"></div>

        <div className="flex gap-3 justify-center">
          {list.map((elem) => {
            return (
              <button
                key={elem}
                onClick={() => setselectTab(elem)}
                className={`md:px-3 md:py-2 px-2 py-1 hover:scale-95 transition-all duration-100 cursor-pointer rounded-lg text-white  ${
                  selectTab === elem
                    ? "bg-gradient-to-b from-orange-400 to-orange-500"
                    : "bg-gray-400"
                }`}
              >
                {elem}
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex gap-5 flex-wrap">{allproducts}</div>
      <button className="mb-8 ">
        <Link
          to="/all"
          className="py-2 ml-25 md:ml-126 px-5 text-lg md:text-xl text-white bg-gradient-to-b from-orange-400 to-orange-500 mt-6 hover:scale-95 transition-all duration-150 cursor-pointer rounded-lg"
        >
          View All
        </Link>
      </button>
    </div>
  );
};

export default Product;

const productsdata = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1598611081854-e3c6e2297efc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGZyZWFzaCUyMGFwcGxlc3xlbnwwfHwwfHx8MA%3D%3D",
    name: "Fresh Apple",
    price: 120,
    button: "Shop Now",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmFuYW5hfGVufDB8fDB8fHww",
    name: "Banana",
    price: 60,
    button: "Shop Now",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TWFuZ298ZW58MHx8MHx8fDA%3D",
    name: "Mango",
    price: 150,
    button: "Shop Now",
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8b3JhbmdlfGVufDB8fDB8fHww",
    name: "Orange",
    price: 80,
    button: "Shop Now",
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1587393855524-087f83d95bc9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8U3RyYXdiZXJyeXxlbnwwfHwwfHx8MA%3D%3D",
    name: "Strawberry",
    price: 200,
    button: "Shop Now",
  },
  {
    id: 6,
    img: "https://images.unsplash.com/photo-1582284540020-8acbe03f4924?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dG9tYXRvfGVufDB8fDB8fHww",
    name: "Tomato",
    price: 40,
    button: "Shop Now",
  },
  {
    id: 7,
    img: "https://images.unsplash.com/photo-1635774855536-9728f2610245?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHBvdGF0b3xlbnwwfHwwfHx8MA%3D%3D",
    name: "Potato",
    price: 30,
    button: "Shop Now",
  },
  {
    id: 8,
    img: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2Fycm90fGVufDB8fDB8fHww",
    name: "Carrot",
    price: 50,
    button: "Shop Now",
  },
  {
    id: 9,
    img: "https://images.unsplash.com/photo-1583663848850-46af132dc08e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YnJvY2NvbGl8ZW58MHx8MHx8fDA%3D",
    name: "Broccoli",
    price: 90,
    button: "Shop Now",
  },
  {
    id: 10,
    img: "https://images.unsplash.com/photo-1663500004095-a7482241694c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Z3JlZW4lMjBDYXBzaWN1bXxlbnwwfHwwfHx8MA%3D%3D",
    name: "Green Capsi..",
    price: 70,
    button: "Shop Now",
  },

  {
    id: 11,
    img: "https://plus.unsplash.com/premium_photo-1694481100261-ab16523c4093?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZnJlc2glMjBtaWxrfGVufDB8fDB8fHww",
    name: "Fresh Milk",
    price: 60,
    button: "Shop Now",
  },
  {
    id: 12,
    img: "https://plus.unsplash.com/premium_photo-1700612685460-c2c14754ac5f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Q2hlZGRhciUyMENoZWVzZXxlbnwwfHwwfHx8MA%3D%3D",
    name: "Cheddar Ch..",
    price: 250,
    button: "Shop Now",
  },
  {
    id: 13,
    img: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnV0dGVyfGVufDB8fDB8fHww",
    name: "Butter",
    price: 180,
    button: "Shop Now",
  },
  {
    id: 14,
    img: "https://plus.unsplash.com/premium_photo-1723636803731-c0298a8469cd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZnJlc2glMjBjdXJkfGVufDB8fDB8fHww",
    name: "Fresh Curd",
    price: 90,
    button: "Shop Now",
  },
  {
    id: 15,
    img: "https://images.unsplash.com/photo-1628462626251-dc8abf27ece0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHBhbmVlcnxlbnwwfHwwfHx8MA%3D%3D",
    name: "Paneer",
    price: 220,
    button: "Shop Now",
  },

  {
    id: 16,
    img: "https://images.unsplash.com/photo-1634932515818-7f9292c4e149?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZnJlc2glMjBTYWxtb258ZW58MHx8MHx8fDA%3D",
    name: "Fresh Salm..",
    price: 650,
    button: "Shop Now",
  },
  {
    id: 17,
    img: "https://images.unsplash.com/photo-1578069744397-2f3942a02a7b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8UHJhd25zfGVufDB8fDB8fHww",
    name: "Prawns",
    price: 500,
    button: "Shop Now",
  },
  {
    id: 18,
    img: "https://images.unsplash.com/photo-1553659971-f01207815844?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y3JhYnxlbnwwfHwwfHx8MA%3D%3D",
    name: "Crab",
    price: 700,
    button: "Shop Now",
  },
  {
    id: 19,
    img: "https://images.unsplash.com/photo-1608502712357-b84a5084c6b2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHR1bmElMjBmaXNofGVufDB8fDB8fHww",
    name: "Tuna Fish",
    price: 550,
    button: "Shop Now",
  },
  {
    id: 20,
    img: "https://images.unsplash.com/photo-1707995546451-26652656d51c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bG9ic3RlcnxlbnwwfHwwfHx8MA%3D%3D",
    name: "Lobster",
    price: 900,
    button: "Shop Now",
  },

  {
    id: 21,
    img: "https://images.unsplash.com/photo-1562522513-a22a63a0e21e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fFBpbmVhcHBsZXxlbnwwfHwwfHx8MA%3D%3D",
    name: "Pineapple",
    price: 110,
    button: "Shop Now",
  },
  {
    id: 22,
    img: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b25pb258ZW58MHx8MHx8fDA%3D",
    name: "Onion",
    price: 45,
    button: "Shop Now",
  },
  {
    id: 23,
    img: "https://images.unsplash.com/flagged/photo-1557234985-425e10c9d7f1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fENyZWFtfGVufDB8fDB8fHww",
    name: "Cream",
    price: 120,
    button: "Shop Now",
  },
  {
    id: 24,
    img: "https://images.unsplash.com/photo-1600699899970-b1c9fadd8f9e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8U2FyZGluZXN8ZW58MHx8MHx8fDA%3D",
    name: "Sardines",
    price: 380,
    button: "Shop Now",
  },
  {
    id: 25,
    img: "https://plus.unsplash.com/premium_photo-1692809723059-a70874355d1a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGdyYXBlc3xlbnwwfHwwfHx8MA%3D%3D",
    name: "Grapes",
    price: 140,
    button: "Shop Now",
  },
  {
    id: 27,
    img: "https://images.unsplash.com/photo-1642073537056-20608544f111?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZGF0ZXN8ZW58MHx8MHx8fDA%3D",
    name: "Dates",
    price: 180,
    button: "Shop Now",
  },
];
