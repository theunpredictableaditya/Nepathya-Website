import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { GraduationCap } from "lucide-react";
import "./Navbar.scss";
import collegeLogo from "../../assets/nepathya-logo.png";

const navItemsList = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Academics", path: "/academics" },
  { label: "Student's Life", path: "/students-life" },
  { label: "Career", path: "/career" },
];

const Navbar = () => {
  const pathname = useLocation();
  const reduceMotion = useReducedMotion();

  return (
    <nav aria-label="Main navigation">
      <div className="logo">
        <img src={collegeLogo} alt="college-logo" />
      </div>
      <ul className="pages">
        {navItemsList.map((item) => {
          const isActive = pathname.pathname === item.path;
          return (
            <li key={item.path}>
              <Link
                to={item.path}
                className={isActive ? "nav-link is-active" : "nav-link"}
                aria-current={isActive ? "page" : undefined}
              >
                {isActive && (
                  <motion.span
                    className="active-indicator"
                    layoutId="navbar-active-indicator"
                    aria-hidden="true"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 34 }
                    }
                  />
                )}
                <span className="nav-label">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="cta">
        <button className="admission-cta">
          <GraduationCap size={22} />
          <span>Admission</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
