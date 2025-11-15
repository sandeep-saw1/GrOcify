import Home from "./components/Home/Home";
import { Route, Routes } from "react-router-dom";
import Fruits from "./components/Fruits/Fruits";
import Dairy from "./components/Dairy/Dairy";
import Meats from "./components/Meat/Meats";
import AllProducts from "./components/AllProducts/AllProducts";
import Navbar from "./components/Navbar/Navbar";

import AboutUs from "./components/About/AboutUs";
import DeliveryProcess from "./components/ProcessSteps/DeliveryProcess";
import ContactPage from "./components/Contact/Contact";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fruits" element={<Fruits />} />
        <Route path="/dairy" element={<Dairy />} />
        <Route path="/meat" element={<Meats />} />
        <Route path="/all" element={<AllProducts />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/process" element={<DeliveryProcess />} />
         <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </>
  );
};

export default App;
