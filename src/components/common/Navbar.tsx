import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./NavbarNavigation.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Explore", path: "/#explore" },
    { name: "Research", path: "/research" },
    { name: "Threats", path: "/explore/threats" },
    { name: "Conservation", path: "/conservation" },
  ];

  useEffect(() => {
    setMenuOpen(false);

    const frame = requestAnimationFrame(() => {
      if (location.hash) {
        document
          .getElementById(location.hash.slice(1))
          ?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo(0, 0);
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/" && !location.hash;
    }

    if (path === "/#explore") {
      return (
        location.pathname.startsWith("/explore") && location.pathname !== "/explore/threats" ||
        (location.pathname === "/" &&
          location.hash === "#explore")
      );
    }

    return (
      location.pathname === path ||
      location.pathname.startsWith(path + "/")
    );
  };

  return (
    <header className="navbar">
      <Link to="/" className="nav-logo">
        <div className="logo-icon">
          <img
            src="/oceanguard-logo.svg"
            alt=""
            style={{
              width: "42px",
              height: "46px",
              objectFit: "contain",
              display: "block"
            }}
          />
        </div>

        <div className="logo-text">
          <h2>OceanGuard</h2>
          <span>PROTECT OUR BLUE PLANET</span>
        </div>
      </Link>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={isActive(link.path) ? "og-nav-current" : ""}
            aria-current={isActive(link.path) ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </Link>
        ))}
      </nav>

      <Link
        to="/conservation/take-action"
        className="nav-cta"
        onClick={() => setMenuOpen(false)}
      >
        Report an Issue
        <ArrowUpRight size={18} />
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>
    </header>
  );
}

export default Navbar;


