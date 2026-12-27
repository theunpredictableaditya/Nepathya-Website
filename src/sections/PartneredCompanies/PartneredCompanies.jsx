import { useEffect, useRef, useState } from "react"
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react"
import { Pause, Play } from "lucide-react"
import "./PartneredCompanies.scss"
import InteractiveBadge from "../../components/InteractiveBadge/InteractiveBadge"

// Replace these demo paths with your actual logo image URLs.
const partners = [
  { name: "Bootwal R & D", src: "https://media.licdn.com/dms/image/v2/C4E0BAQEnHm4A1B-46Q/company-logo_100_100/company-logo_100_100/0/1660701908018?e=1799884800&v=beta&t=OQtOLH24aLEuZV7ycoscJLvUWqN4Zft3tkZvdJdVQss" },
  { name: "Brain Digit", src: "https://www.braindigit.com/MediaThumb/medium/Media/Companies%20Logos/artboard_18@4x.png" },
  { name: "Genese Cloud Academy", src: "https://www.genesecloudacademy.com/wp-content/uploads/2019/09/genese-cloud-academy.svg" },
  { name: "NepaTronix", src: "https://media.licdn.com/dms/image/v2/D560BAQGZb3Etxplsww/company-logo_200_200/B56ZfLx6qSGoAI-/0/1751470550311?e=2147483647&v=beta&t=KctS0ox8nLKf5yzaikYMRP4jXaXABlCWMXmwPfmFe3k" },
  { name: "NepSky Technologies", src: "https://nepsky.tech/Nepsky-logo-new.svg" },
  { name: "BerryBytes", src: "https://cdn-ilbgijl.nitrocdn.com/cXYHapILUudPKLeRKZOiWgmEQnvFFRDH/assets/images/optimized/rev-9777e32/berrybytes.com/wp-content/uploads/2026/01/bb_logo.svg" },
  { name: "Basiyo", src: "https://basiyo.com/basiyo-logo.svg" },
  { name: "KU School of Engineering", src: "https://cdn.ku.edu.np/500_1552026882.cat/3/110/110" },
  { name: "NYEF Rupandehi", src: "https://www.nyef.org.np/application/files/1517/6352/5287/Years.png" },
]
const PartneredCompanies = () => {
  const groupRef = useRef(null)
  const animationRef = useRef(null)
  const x = useMotionValue(0)
  const reducedMotion = useReducedMotion()
  const [distance, setDistance] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const group = groupRef.current
    if (!group) return
    const measure = () => setDistance(group.getBoundingClientRect().width)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(group)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reducedMotion || !distance) {
      x.set(0)
      return
    }
    x.set(0)
    const animation = animate(x, -distance, {
      duration: distance / 35,
      ease: "linear",
      repeat: Infinity,
      repeatType: "loop",
    })
    animationRef.current = animation
    return () => {
      animation.stop()
      animationRef.current = null
    }
  }, [distance, reducedMotion, x])

  useEffect(() => {
    if (paused || hovered) animationRef.current?.pause()
    else animationRef.current?.play()
  }, [paused, hovered, distance, reducedMotion])

  return (
    <section id="partners" className="partnered-companies" aria-labelledby="partners-title">
      <header className="partnered-companies__heading">
        <InteractiveBadge>

          Our Industry Connections
        </InteractiveBadge>
        <h2 id="partners-title">
          Building Connections <span>Beyond Classrooms.</span>
        </h2>
        <p>
          Collaborating with industry leaders and organizations to connect
          education with real-world opportunities.
        </p>
      </header>

      <div
        className="partnered-companies__band"
        onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true) }}
        onPointerLeave={() => setHovered(false)}
      >
        <div className="partnered-companies__viewport">
          <motion.div className="partnered-companies__track" style={{ x: reducedMotion ? 0 : x }}>
            <ul ref={groupRef} className="partnered-companies__group">
              {partners.map(({ name, src }) => (
                <li className="partnered-companies__logo" key={name}>
                  <img src={src} alt={name} />
                </li>
              ))}
            </ul>
            {!reducedMotion && (
              <ul className="partnered-companies__group partnered-companies__duplicate" aria-hidden="true">
                {partners.map(({ name, src }) => (
                  <li className="partnered-companies__logo" key={name}><img src={src} alt="" /></li>
                ))}
              </ul>
            )}
          </motion.div>
        </div>
        {!reducedMotion && (
          <button
            type="button"
            className="partnered-companies__control"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play partner carousel" : "Pause partner carousel"}
            title={paused ? "Play carousel" : "Pause carousel"}
          >
            {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </button>
        )}
      </div>
    </section>
  )
}

export default PartneredCompanies