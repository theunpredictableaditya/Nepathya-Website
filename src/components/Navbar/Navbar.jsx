import { useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { GraduationCap } from "lucide-react";
import "./Navbar.scss";
import collegeLogo from "../../assets/Image/nepathya-logo.png";

//GSAP
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const navItemsList = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Academics", path: "/academics" },
  { label: "Student's Life", path: "/students-life" },
  { label: "Career", path: "/career" },
];

const Navbar = () => {
  const navRef = useRef(null);
  const pathname = useLocation();
  const reduceMotion = useReducedMotion();



  //Initial Animation Part Of NavBar
  useGSAP(
    () => {
      gsap.from(navRef.current, {
        yPercent: -120,
        scale: 0.9,
        duration: 1.5,
        ease: "power2.inOut",
        delay: 0.5,
      });
    },
    {
      scope: navRef,
    },
  );



  return (
    <nav aria-label="Main navigation" ref={navRef}>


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


      <motion.div className="cta" initial="initial" whileHover="hover">

        <button className="admission-cta">

          <span className="cta-content">
            <motion.span
              className="cta-front"
              variants={{
                initial: { rotateX: 0, y: 0, opacity: 1 },
                hover: { rotateX: -90, y: -10, opacity: 0 },
              }}
            >
              <GraduationCap size={22} />
              <span>Admission</span>
            </motion.span>

            <motion.span
              className="cta-back"
              variants={{
                initial: { rotateX: 90, y: 10, opacity: 0 },
                hover: { rotateX: 0, y: 0, opacity: 1 },
              }}
            >
              <GraduationCap size={22} />
              <span>Apply Now</span>
            </motion.span>
          </span>
          
        </button>

      </motion.div>


    </nav>
  );
};

export default Navbar;
