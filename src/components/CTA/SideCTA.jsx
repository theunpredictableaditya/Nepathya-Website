import { Link } from "react-router-dom"
import { MessageSquareText, GraduationCap } from "lucide-react"
import "./SideCTA.scss"

const SideCTA = ({
  contactUrl = "/contact",
  admissionUrl = "/admission",
}) => {
  return (
    <aside className="side-cta" aria-label="Quick links">
      <Link
        to={contactUrl}
        className="side-cta__tab side-cta__tab--contact"
        aria-label="Contact"
      >
        <MessageSquareText
          className="side-cta__icon"
          aria-hidden="true"
        />
        <span className="side-cta__label">Contact</span>
      </Link>

      <Link
        to={admissionUrl}
        className="side-cta__tab side-cta__tab--admission"
        aria-label="Admission"
      >
        <GraduationCap
          className="side-cta__icon"
          aria-hidden="true"
        />
        <span className="side-cta__label">Admission</span>
      </Link>
    </aside>
  )
}

export default SideCTA