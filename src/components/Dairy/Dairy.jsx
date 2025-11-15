  import { motion } from "motion/react";
  const productsdata = [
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
  ];

  const frutss = productsdata.map((elem) => {
    return (
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onHoverStart={() => console.log("hover started!")}
        key={elem.id}
        className="bg-zinc-400/20 rounded-lg md:p-2 p-1 w-35 md:w-52 flex-wrap mt-4"
      >
        <img src={elem.img} className="md:h-30 h-30 w-35 md:w-50 object-cover" />
        <h1 className="font-bold">{elem.name}</h1>
        <h1>{elem.price}</h1>
        <button className="px-3 bg-orange-400 text-white py-2 rounded-lg hover:scale-95 cursor-pointer">
          {elem.button}
        </button>
      </motion.div>
    );
  });

  const Dairy = () => {
    return (
      <div className="h-95 md:h-screen w-full">
        <div
          style={{
            backgroundImage:
              "url('https://cdn.pixabay.com/photo/2025/10/30/09/36/ai-generated-9926611_1280.png')",
            backgroundPosition: "center",
            backgroundSize: "cover",
            width:'100%'
          }}
          className="h-90 bg-zinc-400/20 w-full"
        ></div>
        <div className="flex md:flex-row flex-wrap gap-3 px-10 md:px-20">{frutss}</div>
      </div>
    );
  };

  export default Dairy;
