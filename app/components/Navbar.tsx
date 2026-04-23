"use client";

import { useState, useEffect } from "react";

const Navbar = () => {
  const [isMenuShown, setIsMenuShown] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm"
          : "bg-white"
        }`}
    >
      <nav className="py-2.5">
        <div className="flex flex-wrap items-center justify-between max-w-screen-xl px-4 mx-auto">
          <a href="#" className="flex items-center">
            <img src="/LogoLinkAja.png" className="h-6 mr-3 sm:h-9" alt="LinkAja" />
            <span className="text-xl font-semibold">LinkAja</span>
          </a>
          <div
            className={`lg:flex items-center justify-between w-full lg:w-auto lg:order-1 ${isMenuShown ? "" : "hidden"
              }`}
          >
            <ul className="flex flex-col lg:flex-row lg:space-x-8 mt-4 lg:mt-0 font-medium">
              <li>
                <a href="#" className="text-white bg-brand rounded block px-3 py-2">
                  Home
                </a>
              </li>
              {["About Us", "Company", "Features", "Team", "Contact"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-brand text-gray-700 rounded block px-3 py-2 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
