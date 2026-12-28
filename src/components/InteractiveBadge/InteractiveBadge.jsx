import { motion } from "motion/react"
import "./InteractiveBadge.scss"

const InteractiveBadge = ({ children, variants, className = "" }) => {
  return (
    <motion.span
      className={`interactive-badge ${className}`}
      variants={variants}
    >
      <span className="interactive-badge__dot" aria-hidden="true" />
      <span className="interactive-badge__text">{children}</span>
    </motion.span>
  )
}

export default InteractiveBadge