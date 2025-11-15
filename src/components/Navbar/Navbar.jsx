import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { IoHeart } from "react-icons/io5";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { IoMenu } from "react-icons/io5";
import { RiMenu4Line } from "react-icons/ri";
import { Link } from "react-router-dom";
const Navbar = () => {
  const [menu, setmenu] = useState(false);

  const togglemenu = () => {
    setmenu(!menu);
  };

  return (
    <div className="flex justify-between items-center md:h-25 h-20 md:px-20 px-5 w-full fixed bg-white z-50">
      {/* logo */}
      <div>
        <h1 className="text-3xl font-bold">
          <Link to={'/'}>
            Gr<span className="font-bold text-3xl text-orange-400">O</span>cify
          </Link>
        </h1>
      </div>

      {/* menu link */}
      <div>
        <ul className="md:flex hidden items-center gap-5">
          <li className="hover:text-orange-400 tracking-wide text-orange-400">
            <Link to={'/'}>Home</Link>
          </li>
          <li className="hover:text-orange-400 tracking-wide">
            <Link to={'/about'}>About Us</Link>
          </li>
          <li className="hover:text-orange-400 tracking-wide">
            <Link to={'/process'}>Process</Link>
          </li>
          <li className="hover:text-orange-400 tracking-wide">
            <Link to={'/contact'}>Contact Us</Link>
          </li>
        </ul>
      </div>

      {/* search icons */}
      <div className="flex items-center gap-3">
        <div className="flex items-center px-2 py-1 rounded-full border-2 hidden md:flex border-orange-400">
          <input
            type="text"
            placeholder="Search..."
            className="outline-none border-none"
          />
          <div>
            <button className="bg-orange-500 h-10 w-10 rounded-full flex justify-center items-center">
              <FaSearch className="text-xl text-white" />
            </button>
          </div>
        </div>
        <a href="">
          <IoHeart className="text-2xl" />
        </a>
        <a href="">
          <RiShoppingBag4Fill className="text-2xl" />
        </a>
        <button onClick={togglemenu} className="text-3xl font-bold md:hidden">
          {menu ? <RiMenu4Line /> : <IoMenu />}
        </button>
      </div>

      {/* mobile menu with transition */}
      <ul
        className={`flex flex-col bg-orange-500/20 backdrop-blur-2xl p-10 md:hidden items-center gap-5 absolute top-20 left-5 right-5 h-[60vh] gap-y-10 z-50 rounded-2xl shadow-lg transform transition-all duration-500 ease-in-out ${
          menu
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-10 pointer-events-none"
        }`}
      >
        <li className="hover:text-orange-400 tracking-wide">
          <Link to={'/'}>Home</Link>
        </li>
        <li className="hover:text-orange-400 tracking-wide">
          <Link to={'/about'}>About Us</Link>
        </li>
        <li className="hover:text-orange-400 tracking-wide">
          <Link to={'/process'}>Process</Link>
        </li>
        <li className="hover:text-orange-400 tracking-wide">
          <Link to={'/contact'}>Contact Us</Link>
        </li>
        <li className="flex items-center px-2 py-1 rounded-full border-2 md:hidden border-orange-400">
          <input
            type="text"
            placeholder="Search..."
            className="outline-none border-none"
          />
          <div>
            <button className="bg-orange-500 h-10 w-10 rounded-full flex justify-center items-center">
              <FaSearch className="text-xl text-white" />
            </button>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
