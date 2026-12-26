import React from 'react'
import { Menu, X } from "lucide-react";
import {useState} from 'react'
import { navbarStyles as s } from '../assets/dummyStyles';
import Brand from './Brand'


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const jumpTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header className={s.header}>
      <Brand onClick={() => setMenuOpen(false)} />

      <nav className={s.desktopNav}>
        <button onClick={() => jumpTo("how-it-works")} className={s.navButton}>
          How it works
        </button>
        <button onClick={() => jumpTo("features")} className={s.navButton}>
          Features
        </button>
      </nav>

      <div className={s.desktopCta}>
        <button onClick={() => jumpTo("analyser")} className={s.ctaButton}>
          Analyse my resume
        </button>
      </div>

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className={s.menuToggle}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {menuOpen && (
        <div className={s.mobileMenu}>
          {["How it works", "Features"].map((item) => (
            <button
              key={item}
              onClick={() => jumpTo(item.toLowerCase().replaceAll(" ", "-"))}
              className={s.mobileMenuItem}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
export default Navbar
