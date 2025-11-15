  import { motion } from "motion/react";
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

  const Fruits = () => {
    return (
      <div className="h-95 md:h-screen w-full">
        <div
          style={{
            backgroundImage:
              "url('https://cdn.pixabay.com/photo/2023/02/06/18/33/mixed-fruits-7772552_1280.jpg')",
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

  export default Fruits;
