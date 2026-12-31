import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, Award, BadgeCheck, Building2, GraduationCap, Medal } from "lucide-react";
import { motion, useAnimate, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import "./About.scss";
import shivasir from "../../assets/Image/shiva.png"
const impactStats = [
  { value: "1,000+", label: "Graduates", detail: "Alumni leading worldwide" },
  { value: "30+", label: "Industry Partners", detail: "Active collaboration" },
  { value: "100+", label: "Experienced Faculty", detail: "Scholars and practitioners" },
  { value: "99%", label: "Student Satisfaction", detail: "Annual campus survey" },
  { value: "20+", label: "Years of Excellence", detail: "A legacy of learning" },
];
const partners = [
  { name: "Partner Logo 01", type: "University Affiliation", icon: Building2 },
  { name: "Partner Logo 02", type: "University Affiliation", icon: BadgeCheck },
  { name: "Partner Logo 03", type: "Industry Partner", icon: Award },
  { name: "Partner Logo 04", type: "Industry Partner", icon: GraduationCap },
  { name: "Partner Logo 05", type: "Academic Association", icon: Medal },
];
const qualityStandards = [
  {
    title: "Tribhuvan University Affiliated",
    organization: "Tribhuvan University (TU)",
    description: "Nepathya College is affiliated with Tribhuvan University, one of Nepal's oldest and most prestigious universities. This affiliation reflects our commitment to delivering recognized academic programs, maintaining educational standards, and providing students with quality education that builds a strong foundation for their future careers.",
    category: "University Affiliation",
    icon: GraduationCap,
  },
  {
    title: "[Programmatic Certification Placeholder]",
    organization: "[National Academic Council]",
    description: "Editable placeholder for engineering, technology, or business degree-level accreditation and curriculum audit recognition.",
    category: "Programmatic Review",
    icon: GraduationCap,
  },
  {
    title: "ISO 9001:2015 Certified Institution",
    organization: "International Quality Board",
    description: "Nepathya College is an ISO 9001:2015 certified institution, committed to maintaining high standards of educational quality, effective management, and continuous improvement. This certification reflects our dedication to providing quality education, fostering innovation, and ensuring an excellent learning environment for every student..",
    category: "Quality Management System",
    icon: Award,
  },
];

const leaders = [
  {
    role: "Leadership",
    name: "Dr. Eleanor Vance",
    title: "Principal & Director",
    department: "Institutional Strategy & Higher Education Policy",
    image: "photo-1580894732444-8ecded7900cd",
    alt: "Educator standing in a bright university hallway",
  },
  {
    role: "Department Head",
    name: "Prof. Marcus Sterling",
    title: "Dean of Engineering",
    department: "Computer Science, Robotics & Applied Systems",
    image: "photo-1560250097-0b93528c311a",
    alt: "Faculty member in a university building",
  },
  {
    role: "Department Head",
    name: "Dr. Amara Okafor",
    title: "Chair of Applied Sciences",
    department: "Biotechnology & Sustainable Materials Research",
    image: "photo-1551836022-d5d88e9218df",
    alt: "Educator seated at a desk in a library",
  },
  {
    role: "Faculty Member",
    name: "Prof. Julian Chen",
    title: "Senior Faculty Lead",
    department: "Human-Centered Design & Venture Studio",
    image: "photo-1500648767791-00dcc994a43e",
    alt: "Faculty member working in a bright office",
  },
];

const imageUrl = (image, width = 900) =>
  `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`;

const AutoMarquee = ({ items, className, duration, label, renderItem, reduceMotion }) => {
  const [scope, animate] = useAnimate();
  const controls = useRef(null);
  useEffect(() => {
    if (reduceMotion) return undefined;
    controls.current = animate(
      scope.current,
      { x: ["0%", "-50%"] },
      { duration, ease: "linear", repeat: Infinity },
    );
    return () => controls.current?.stop();
  }, [animate, duration, reduceMotion, scope]);
  const pause = () => controls.current?.pause();
  const resume = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      controls.current?.play();
    }
  };

  return (
    <div
      className={className}
      role="region"
      aria-label={label}
      aria-roledescription="carousel"
      tabIndex={0}
      onPointerEnter={pause}
      onPointerLeave={resume}
      onFocusCapture={pause}
      onBlurCapture={resume}
    >
      <motion.div className={`${className}__track`} ref={scope}>
        {[0, 1].map((copyIndex) => (
          <div
            className={`${className}__group`}
            aria-hidden={copyIndex === 1 ? "true" : undefined}
            key={copyIndex}
          >
            {items.map((item, index) => renderItem(item, index, copyIndex))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const About = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="About">
      <section className="About__intro" aria-labelledby="about-heading">
        <div className="About__intro-copy">
          <p className="About__eyebrow"><span /> About our institution</p>
          <h1 id="about-heading">Empowering Minds,<br />Shaping Tomorrow.</h1>
          <blockquote className="About__quote">
            <figure className="About__quote-portrait">
              <img src={shivasir} alt="Shiva Bhattrai, Vice principal" />
              <figcaption>
                <strong>Shiva Bhattrai</strong>
                <span>Vice principal</span>
              </figcaption>
            </figure>
            <p>
              "At Nepathya College, education goes beyond textbooks and traditional classroom learning—we believe in nurturing curious minds, developing innovative thinkers, and empowering students to become confident problem-solvers and future leaders. Our learning environment is designed to inspire creativity, encourage critical thinking, and transform ideas into meaningful solutions through practical experiences.”
            </p>
            <footer>
              <p>
              -Shiva Bhattrai 
              </p>
              <span>
              Vice principal 
              </span>
            </footer>
            
          </blockquote>
        </div>
        <div className="About__visual">
          <img
            className="About__classroom"
            src = {shivasir}
            alt="Vice principal"
          />        
        </div>
      </section>

      <section className="About__impact" aria-labelledby="impact-heading">
        <div className="About__impact-heading">
          <div>
            <p className="About__eyebrow About__eyebrow--orange">Institutional reach</p>
            <h2 id="impact-heading">Our Impact in Numbers</h2>
          </div>
          <p>Measurable outcomes reflecting decades of student achievement, academic rigor, and industry collaboration.</p>
        </div>
        <div className="About__stats">
          {impactStats.map((stat) => (
            <div className="About__stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
              <small>{stat.detail}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="About__partners" aria-labelledby="partners-heading">
        <div className="About__section-heading About__section-heading--center">
          <p className="About__eyebrow">Global network</p>
          <h2 id="partners-heading">Connected With Excellence</h2>
          <p>Building meaningful relationships with leading institutions and industry partners.</p>
        </div>
        <AutoMarquee
          className="About__partner-list"
          items={partners}
          label="Partner institutions"
          duration={Math.max(18, partners.length * 4.5)}
          reduceMotion={reduceMotion}
          renderItem={({ name, type, icon: Icon }, index, copyIndex) => (
            <div className="About__partner" key={`${copyIndex}-${name}-${index}`}>
              <Icon size={20} aria-hidden="true" />
              <span>{name}</span>
              <small>{type}</small>
            </div>
          )}
        />
      </section>

      <section className="About__quality" aria-labelledby="quality-heading">
        <div className="About__section-heading">
          <p className="About__eyebrow">Quality assurance</p>
          <h2 id="quality-heading">Recognized for Quality.<br />Committed to Excellence.</h2>
        </div>
        <div className="About__quality-grid">
          {qualityStandards.map(({ title, organization, description, category, icon: Icon }) => (
            <article className="About__quality-card" key={title}>
              <div className="About__quality-card-top">
                <span className="About__icon-box"><Icon size={19} /></span>
              
              </div>
              <h3>{title}</h3>
              <p className="About__organization">{organization}</p>
              <p className="About__quality-description">{description}</p>
              <div className="About__quality-category"><span>{category}</span><i /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="About__leadership" aria-labelledby="leadership-heading">
        <div className="About__leadership-heading">
          <div className="About__section-heading">
            <p className="About__eyebrow">Academic leadership</p>
            <h2 id="leadership-heading">Meet the People Behind Our Vision</h2>
          </div>
        </div>
        <AutoMarquee
          className="About__leader-grid"
          items={leaders}
          label="Academic leadership profiles"
          duration={Math.max(18, leaders.length * 4.5)}
          reduceMotion={reduceMotion}
          renderItem={(leader, index, copyIndex) => (
            <article className="About__leader-card" key={`${copyIndex}-${leader.name}-${index}`}>
              <div className="About__leader-image">
                <img src={imageUrl(leader.image, 600)} alt={leader.alt} loading="lazy" />
                <span>{leader.role}</span>
              </div>
              <div className="About__leader-info">
                <h3>{leader.name}</h3>
                <p>{leader.title}</p>
                <small>{leader.department}</small>
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" tabIndex={copyIndex ? -1 : undefined}>
                  LinkedIn Profile <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          )}
        />
      </section>

      <section className="About__cta" aria-labelledby="cta-heading"> 
        <h2 id="cta-heading">Your Future Starts Here.</h2>
        <p>Discover opportunities, develop your potential, and become part of a<br className="About__desktop-break" /> community that inspires excellence.</p>
        <div className="About__cta-actions">
          <Link to="/academics" className="About__button About__button--primary">
            Explore Our Programs <ArrowRight size={17} />
          </Link>
          <a href="mailto:info@nepathyacollege.edu.np" className="About__button About__button--secondary">
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
