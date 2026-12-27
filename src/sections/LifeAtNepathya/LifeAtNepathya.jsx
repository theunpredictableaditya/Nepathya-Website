import InteractiveBadge from "../../components/InteractiveBadge/InteractiveBadge"
import {
  Mountain,
  GraduationCap,
  PartyPopper,
  Hand,
  PlaneTakeoff,
  Trophy
} from "lucide-react"

import "./LifeAtNepathya.scss"

import tour from "../../assets/LifeAtNepathyaImages/image_1.png"
import welcomeProgram from "../../assets/LifeAtNepathyaImages/image_2.png"
import orientationProgram from "../../assets/LifeAtNepathyaImages/image_3.png"
import internationalTour from "../../assets/LifeAtNepathyaImages/image_4.png"
import annual from "../../assets/LifeAtNepathyaImages/image_5.png"
import sports from "../../assets/LifeAtNepathyaImages/image_6.png"

const activities = [
  {
    title: "National Tour",
    icon: Mountain,
    position: "national",
    color: "blue"
  },
  {
    title: "Orientation",
    icon: GraduationCap,
    position: "orientation",
    color: "orange"
  },
  {
    title: "Annual Function",
    icon: PartyPopper,
    position: "annual",
    color: "orange"
  },
  {
    title: "Welcome Program",
    icon: Hand,
    position: "welcome",
    color: "blue"
  },
  {
    title: "International Tour",
    icon: PlaneTakeoff,
    position: "international",
    color: "blue"
  },
  {
    title: "Sports Week",
    icon: Trophy,
    position: "sports",
    color: "orange"
  }
]

const LifeAtNepathya = () => {
  return (
    <section
      id="student-life"
      className="life-nepathya"
      aria-labelledby="life-title"
    >
      <div className="life-nepathya__container">
        <div className="life-nepathya__heading">
          <InteractiveBadge>Campus Culture &amp; Community</InteractiveBadge>

          <h2 id="life-title">
            Life At <span>Nepathya</span>
          </h2>

          <p>
            Beyond classrooms and textbooks, discover the experiences,
            celebrations, friendships, and unforgettable moments that
            make life at Nepathya special.
          </p>
        </div>

        <div className="life-nepathya__collage">
          {/* Activity badges */}
          <div className="life-nepathya__badges">
            {activities.map(({ title, icon: Icon, position, color }) => (
              <div
                key={title}
                className={`
                  life-badge
                  life-badge--${position}
                  life-badge--${color}
                `}
              >
                <Icon aria-hidden="true" />
                <span>{title}</span>
              </div>
            ))}
          </div>

          {/* Photographic collage */}
          <div className="life-nepathya__gallery">
            {/* Left column */}
            <div className="life-column life-column--left">
              <figure className="life-photo life-photo--tour">
                <img
                  src={tour}
                  alt="Nepathya students exploring the outdoors on a college tour"
                  loading="lazy"
                />
              </figure>

              <figure className="life-photo life-photo--lab">
                <img
                  src={welcomeProgram}
                  alt="Students Enjoying On Their Welcome Program"
                  loading="lazy"
                />
              </figure>
            </div>

            {/* Center column */}
            <div className="life-column life-column--center">
              <figure className="life-photo life-photo--campus">
                <img
                  src={orientationProgram}
                  alt="Students Enjoying On Their Orientation Program"
                  loading="lazy"
                />
              </figure>

              <figure className="life-photo life-photo--seminar">
                <img
                  src={internationalTour}
                  alt="Students On A Vacation Of International Tour"
                  loading="lazy"
                />
              </figure>
            </div>

            {/* Right column */}
            <div className="life-column life-column--right">
              <figure className="life-photo life-photo--annual">
                <img
                  src={annual}
                  alt="Students celebrating at the annual college function"
                  loading="lazy"
                />
              </figure>

              <figure className="life-photo life-photo--sports">
                <img
                  src={sports}
                  alt="Students participating in campus sports activities"
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LifeAtNepathya