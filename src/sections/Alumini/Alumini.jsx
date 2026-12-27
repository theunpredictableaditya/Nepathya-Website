import { useEffect, useRef, useState } from "react"
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react"
import { Pause, Play } from "lucide-react"
import "./Alumini.scss"
import InteractiveBadge from "../../components/InteractiveBadge/InteractiveBadge"

// Fictional demo profiles. Replace these with approved alumni details and portraits.
const alumni = [
  {
    name: "Aayush Sharma",
    role: "Software Engineer",
    company: "CloudWorks",
    program: "B.Sc. CSIT",
    year: 2021,
    image: "https://i.pravatar.cc/600?img=12",
  },
  {
    name: "Srijana Thapa",
    role: "Product Designer",
    company: "Design Studio",
    program: "BCA",
    year: 2022,
    image: "https://i.pravatar.cc/600?img=31",
  },
  {
    name: "Rohan Bista",
    role: "Data Analyst",
    company: "Insight Labs",
    program: "B.Sc. CSIT",
    year: 2020,
    image: "https://i.pravatar.cc/600?img=12",
  },
  {
    name: "Anisha Gurung",
    role: "UX Researcher",
    company: "Pixel Research",
    program: "BCA",
    year: 2023,
    image: "https://i.pravatar.cc/600?img=26",
  },
  {
    name: "Nabin Karki",
    role: "Cloud Engineer",
    company: "Nexa Systems",
    program: "B.Sc. CSIT",
    year: 2021,
    image: "https://i.pravatar.cc/600?img=12",
  },
]

const AlumniCard = ({ person }) => (
  <article className="alumni-card">
    <div className="alumni-card__portrait">
      <img src={person.image} alt="" loading="lazy" />
      <span className="alumni-card__program">{person.program} · Class of {person.year}</span>
    </div>
    <div className="alumni-card__details">
      <h3>{person.name}</h3>
      <p className="alumni-card__role">{person.role}</p>
      <p className="alumni-card__company">{person.company}</p>
    </div>
  </article>
)

const Alumini = () => {
  const groupRef = useRef(null)
  const playbackRef = useRef(null)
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
    // Start at the second copy and move right by exactly one sequence.
    x.set(-distance)
    const playback = animate(x, 0, {
      duration: distance / 26,
      ease: "linear",
      repeat: Infinity,
      repeatType: "loop",
    })
    playbackRef.current = playback
    return () => {
      playback.stop()
      playbackRef.current = null
    }
  }, [distance, reducedMotion, x])

  useEffect(() => {
    if (paused || hovered) playbackRef.current?.pause()
    else playbackRef.current?.play()
  }, [paused, hovered, distance, reducedMotion])

  return (
    <section id="alumni" className="alumini" aria-labelledby="alumni-title">
      <header className="alumini__heading">
        <InteractiveBadge>
          Our Alumni
        </InteractiveBadge>
        <h2 id="alumni-title">From Nepathya <span>to the World.</span></h2>
        <p>
          Our graduates are building careers, creating opportunities, and making
          meaningful contributions across industries. Their journeys inspire the next generation.
        </p>
      </header>

      <div
        className="alumini__carousel"
        onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true) }}
        onPointerLeave={() => setHovered(false)}
      >
        <div className="alumini__viewport">
          <motion.div className="alumini__track" style={{ x: reducedMotion ? 0 : x }}>
            <div ref={groupRef} className="alumini__group">
              {alumni.map((person) => <AlumniCard key={person.name} person={person} />)}
            </div>
            {!reducedMotion && (
              <div className="alumini__group alumini__duplicate" aria-hidden="true">
                {alumni.map((person) => <AlumniCard key={person.name} person={person} />)}
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {!reducedMotion && (
        <button
          className="alumini__control"
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play alumni carousel" : "Pause alumni carousel"}
        >
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          {paused ? "Play carousel" : "Pause carousel"}
        </button>
      )}
    </section>
  )
}

export default Alumini