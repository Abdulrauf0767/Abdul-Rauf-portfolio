import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const Header = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    "Home",
    "Education",
    "Services",
    "Website",
    "Testimonials",
    "Contact",
  ];

  return (
    <div  className="w-full bg-black fixed top-0 left-0 z-50">
      <header id="home" className="w-[90%] mx-auto h-20 flex items-center justify-between relative">
        <h1 className="flex items-center gap-x-2 text-white text-2xl font-title cursor-pointer">
          Abdul
          <p className="text-[#7cc1b7] font-title text-2xl">Rauf</p>
        </h1>

        <nav className="hidden md:block w-[35%] h-20">
          <ul className="w-full h-full flex items-center justify-between">
            {navItems.map((item, index) => (
              <li
                key={item}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`${
                  hoveredIndex === index ? "text-[#7cc1b7]" : "text-white"
                } font-title relative cursor-pointer`}
              >
                <a href={`#${item.toLowerCase()}`} className="block px-2">
                  {item}
                  {hoveredIndex === index && (
                    <motion.div
                      className="h-[2px] bg-[#7cc1b7] absolute left-0 bottom-0"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      exit={{ width: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className="md:hidden text-white cursor-pointer z-50"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon fontSize="large" /> : <MenuIcon fontSize="large" />}
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute top-20 left-0 w-full bg-black border-t border-[#7cc1b7] overflow-hidden md:hidden"
            >
              <ul className="flex flex-col items-end gap-6 py-6 text-white font-title">
                {navItems.map((item) => (
                  <li
                    key={item}
                    onClick={() => setMenuOpen(false)}
                    className="cursor-pointer hover:text-[#7cc1b7] text-lg"
                  >
                    <a href={`#${item.toLowerCase()}`} className="block px-2">{item}</a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
};

export default Header;
