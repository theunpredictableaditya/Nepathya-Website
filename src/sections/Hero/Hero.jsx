import { Link } from "react-router-dom"
import { motion, useReducedMotion } from "motion/react"
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Terminal
} from "lucide-react"

import campusImage from "../../assets/Image/hero-campus.png"
import labImage from "../../assets/Image/hero-lab.png"

import "./Hero.scss"
import AnimatedText from "../../components/AnimatedComponents/AnimatedText"

const Hero = () => {
  const reducedMotion = useReducedMotion()

  const reveal = {
    hidden: {
      opacity: 0,
      y: reducedMotion ? 0 : 24
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : 1.5,
        ease: "easeOut"
      }
    }
  }

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.1
      }
    }
  }

  return (
    <section id="hero">
      <div className="hero-panel" aria-hidden="true" />

      <div className="hero-container">
        <motion.div
          className="left"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="hero-badge"
            variants={reveal}
          >
            <span className="badge-dot" />
            Nepathya College · IT & Innovation
          </motion.div>

          <motion.h1 variants={reveal}>
            Nepathya For Life.
            <span>Not For Living.</span>
          </motion.h1>

          <motion.p variants={reveal}>
            Discover a learning environment where knowledge meets innovation, 
            ideas become reality, and ambitious minds prepare to make a difference, 
            bringing together a true spectrum of talents, perspectives, and possibilities.
          </motion.p>

          <motion.div
            className="hero-actions"
            variants={reveal}
          >
            <motion.Link
              to="/admission"
              className="hero-button admission"
              whileHover={reducedMotion ? undefined : "hover"}
              initial="rest"
              animate="rest"
            >
                <AnimatedText>
                    Admission Open
                </AnimatedText>

              <motion.span
                variants={{
                  rest: { x: 0 },
                  hover: { x: reducedMotion ? 0 : 4 }
                }}
              >
                <ArrowRight />
              </motion.span>
            </motion.Link>

            <motion.Link
              to="/contact"
              className="hero-button contact"
              whileHover={reducedMotion ? undefined : "hover"}
              initial="rest"
              animate="rest"
            >
                <AnimatedText>
                    Contact Us
                </AnimatedText>

              <motion.span
                variants={{
                  rest: { x: 0, y: 0 },
                  hover: {
                    x: reducedMotion ? 0 : 3,
                    y: reducedMotion ? 0 : -3
                  }
                }}
              >
                <ArrowUpRight />
              </motion.span>
            </motion.Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="right"
          initial={{
            opacity: 0,
            x: reducedMotion ? 0 : 24
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.65,
            ease: "easeOut",
            delay: reducedMotion ? 0 : 0.15
          }}
        >
          <div className="hero-visual">
            <div className="image-frame" aria-hidden="true" />

            <div className="main-image">
              <img
                src={campusImage}
                alt="Students collaborating on technology projects at college"
              />

              <div className="program-card">
                <span className="badge-dot" />

                <div>
                  <strong>B.Sc. CSIT · BCA</strong>
                  <small>TU Affiliated · ISO 9001:2015</small>
                </div>
              </div>
            </div>

            <motion.div
              className="lab-card"
              whileHover={reducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <img
                src={labImage}
                alt="Students attending a practical technology workshop"
              />

              <div className="lab-caption">
                <span>Practical Tech Labs</span>
                <Terminal />
              </div>
            </motion.div>

            <div className="location-tag">
              <MapPin />
              <span>Manigram, Tilottama-5</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero