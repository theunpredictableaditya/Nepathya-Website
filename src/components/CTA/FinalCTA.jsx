import { Link } from "react-router-dom"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import "./FinalCTA.scss"

const FlipText = ({ text }) => (
  <span className="flip-text" aria-hidden="true">
    {Array.from(text).map((char, index) => (
      <span
        className="flip-char"
        key={index}
        style={{ "--i": index }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ))}
  </span>
)

const FinalCTA = () => {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <div className="final-cta__content">

        <div className="final-cta__badge">
          <span className="final-cta__dot" aria-hidden="true" />
          Admissions & Counseling
        </div>

        <h2 id="final-cta-title">
          Your Future Starts
          <br />
          With <span>a Single Step.</span>
        </h2>

        <p>
          Be part of a learning environment that inspires innovation,
          nurtures talent, and prepares you for a world of opportunities.
          Your journey at Nepathya begins here.
        </p>

        <div className="final-cta__actions">
          <Link
            href="/admission"
            className="final-cta__button final-cta__button--admission"
            aria-label="Admission Open"
          >
            <FlipText text="Admission Open" />
            <ArrowRight aria-hidden="true" />
          </Link>

          <Link
            href="/contact"
            className="final-cta__button final-cta__button--contact"
            aria-label="Contact Us"
          >
            <FlipText text="Contact Us" />
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default FinalCTA