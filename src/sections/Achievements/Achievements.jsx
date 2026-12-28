import InteractiveBadge from "../../components/InteractiveBadge/InteractiveBadge"
import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { GraduationCap, Handshake, CodeXml, Users } from "lucide-react"
import "./Achievements.scss"

const metrics = [
  {
    label: "Academic Achievers",
    value: 75,
    title: "Students Recognized",
    description: "Celebrating academic excellence, outstanding results, and student accomplishments.",
    icon: GraduationCap,
    accent: "orange",
    featured: true,
  },
  {
    label: "Industry Partners",
    value: 35,
    title: "Industry Partners",
    description: "Building meaningful connections with organizations and professionals.",
    icon: Handshake,
    accent: "blue",
  },
  {
    label: "Student Projects",
    value: 100,
    title: "Projects & Innovations",
    description: "Encouraging practical learning, creativity, and technology-driven solutions.",
    icon: CodeXml,
    accent: "orange",
  },
  {
    label: "Successful Alumni",
    value: 50,
    title: "Alumni Network",
    description: "Graduates progressing into successful professional careers and contributing to society.",
    icon: Users,
    accent: "blue",
  },
]

const CountUp = ({ value, accent }) => {
  const reducedMotion = useReducedMotion()
  const [count, setCount] = useState(() => reducedMotion ? value : 0)

  return (
    <span className={`achievement-count achievement-count--${accent}`}>
      <span className="achievement-count__sr">{value.toLocaleString("en-US")}+</span>
      <motion.span
        aria-hidden="true"
        initial={reducedMotion ? false : { "--count": 0 }}
        whileInView={{ "--count": value }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reducedMotion ? 0 : 1.2, ease: [0.2, 0, 0, 1] }}
        onUpdate={(latest) => {
          const next = Number.parseFloat(latest["--count"])
          if (Number.isFinite(next)) setCount(Math.round(next))
        }}
      >
        {count.toLocaleString("en-US")}
      </motion.span>
      <span className="achievement-count__suffix" aria-hidden="true">+</span>
    </span>
  )
}

const Achievements = () => {
  const reducedMotion = useReducedMotion()

  return (
    <section id="achievements" className="achievements" aria-labelledby="achievements-title">
      <div className="achievements__container">
        <header className="achievements__heading">
          <InteractiveBadge>Our Achievements</InteractiveBadge>
          <h2 id="achievements-title">
            Numbers That Reflect <span>Our Impact.</span>
          </h2>
        </header>

        <div className="achievements__grid">
          {metrics.map(({ label, value, title, description, icon: Icon, accent, featured }, index) => (
            <motion.article
              key={label}
              className={`achievement-card${featured ? " achievement-card--featured" : ""}`}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reducedMotion ? 0 : 0.52, delay: reducedMotion ? 0 : index * 0.09, ease: "easeOut" }}
            >
              <div className="achievement-card__top">
                <span>{label}</span>
                <span className={`achievement-card__icon achievement-card__icon--${accent}`}>
                  <Icon aria-hidden="true" />
                </span>
              </div>
              <CountUp value={value} accent={accent} />
              <h3>{title}</h3>
              <p>{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements