  import { motion } from "motion/react";
  const productsdata = [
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

  const Meats = () => {
    return (
      <div className="h-95 md:h-screen w-full">
        <div
          style={{
            backgroundImage:
              "url('https://cdn.pixabay.com/photo/2025/10/30/09/34/ai-generated-9926609_1280.png')",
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

  export default Meats;
