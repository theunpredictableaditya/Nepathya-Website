import InteractiveBadge from "../../components/InteractiveBadge/InteractiveBadge"
import React from "react"
import portrait from "../../assets/PrincipalAsset/PrincipalPortrait.png"
import signature from "../../assets/PrincipalAsset/PrincipalSignature.png"
import "./PrincipalMessage.scss"

const PrincipalMessage = ({ principalName }) => {
  return (
    <section id="principal-message" className="principal-message" aria-labelledby="principal-message-title">
      <div className="principal-message__container">
        <div className="principal-message__content">
          <InteractiveBadge className="principal-message__eyebrow">
            A Message From Our Principal
          </InteractiveBadge>

          <h2 id="principal-message-title">
            Shaping Minds.
            <span>Inspiring Futures.</span>
          </h2>

          <div className="principal-message__body">
            <p>
              Welcome to Nepathya College. We believe education should nurture
              curiosity, strengthen character, and give students the practical
              skills to turn their ideas into meaningful work.
            </p>
            <p>
              As the Principal of Nepathya College, I am honored to lead this vibrant
               and dynamic academic community. I encourage all students to make the most
                of their time at Nepathya College, embrace opportunities for personal growth,
                 and actively contribute to the community. Remember, your education is not just
                  a means to an end but a transformative journey that will shape your future.
            </p>
          </div>

          <div className="principal-message__signoff">
            <div>
              <strong>{principalName || "Principal"}</strong>
              <p>{principalName ? "Principal, Nepathya College" : "Nepathya College"}</p>
            </div>
            <img className="principal-message__signature" src={signature} alt="Principal's signature" />
          </div>
        </div>

        <div className="principal-message__visual">
          <div className="principal-message__portrait-wrap">
            <svg className="principal-message__outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <polygon points="22,0.5 99.5,0.5 99.5,99.5 0.5,99.5 0.5,22" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="principal-message__portrait">
              <img src={portrait} alt="Principal of Nepathya College" />
            </div>
            <span className="principal-message__accent" aria-hidden="true" />
            <div className="principal-message__label">
              <span aria-hidden="true" />
              Principal
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PrincipalMessage