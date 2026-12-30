import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { GraduationCap, Menu, X } from "lucide-react";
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
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useLocation();
  const reduceMotion = useReducedMotion();



  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 56.251rem)");
    const handleResize = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", handleResize);
    return () => desktop.removeEventListener("change", handleResize);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
      if (event.key !== "Tab" || !drawerRef.current) return;
      const controls = [...drawerRef.current.querySelectorAll("button, a[href]")];
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      menuButtonRef.current?.focus();
    };
  }, [menuOpen]);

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
    <>
    <nav aria-label="Main navigation" ref={navRef}>


      <div className="logo">
        <img src={collegeLogo} alt="college-logo" />
      </div>


      <button
        ref={menuButtonRef}
        className="navbar-menu-toggle"
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen(true)}
      >
        <Menu size={26} aria-hidden="true" />
      </button>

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
    {createPortal(
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="navbar-mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              id="mobile-navigation"
              ref={drawerRef}
              className="navbar-mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="navbar-drawer-header">
                <img src={collegeLogo} alt="Nepathya College" />
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="navbar-drawer-close"
                  aria-label="Close navigation menu"
                  onClick={() => setMenuOpen(false)}
                >
                  <X size={24} aria-hidden="true" />
                </button>
              </div>
              <ul className="navbar-drawer-pages">
                {navItemsList.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={pathname.pathname === item.path ? "is-active" : undefined}
                      aria-current={pathname.pathname === item.path ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                className="navbar-drawer-admission"
                to="/admission"
                onClick={() => setMenuOpen(false)}
              >
                <GraduationCap size={22} aria-hidden="true" />
                Admission
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body,
    )}
    </>
  );
};

export default Navbar;
