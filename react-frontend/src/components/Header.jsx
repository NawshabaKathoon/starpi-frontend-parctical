import { useState } from "react";
import { navLinks, socialLinks } from "../data";

function Header() {
  // remembers which menu link is active (orange)
  const [active, setActive] = useState("#home");

  return (
    <header>
      <div className="navbar">
        <a href="#home" className="logo" onClick={() => setActive("#home")}>
          EasyFolio
        </a>

        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={active === link.href ? "active" : ""}
                onClick={() => setActive(link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="social">
          {socialLinks.map((s) => (
            <a key={s.label} href={s.href} aria-label={s.label}>
              <i className={s.icon}></i>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Header;
