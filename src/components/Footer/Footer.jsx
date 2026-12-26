import nepathyaLogo from '../../assets/Image/Nepathya.png'
import {  Mail, Phone, MapPin, ExternalLink } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaLinkedin } from "react-icons/fa";
import { Link } from 'react-router-dom'
export const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer__container">
                <div className="footer__grid">
                    <div className="footer__brand">
                        <Link className="footer__brand-heading" to="/">
                            <img
                                className="footer__logo"
                                src={nepathyaLogo}
                                alt="Nepathya College"
                            />
                            <span>Nepathya College</span>
                        </Link>
                        <p>
                            Nepathya College is the only college dedicated to IT
                            education in the region, managed by experts and
                            professionals. Affiliated to Tribhuvan University.
                        </p>
                        <div className="footer__social">
                            <a href="https://www.facebook.com/nepathyacollege/" aria-label="Facebook"><FaFacebookF /></a>
                            <a className="footer__social-instagram" href="https://www.instagram.com/nepathya.college/" aria-label="Instagram"><FaInstagram /></a>
                            <a href="https://np.linkedin.com/company/nepathyacollege" aria-label="Linkedin"><FaLinkedin /></a>
                        </div>
                    </div>
                    <div className="footer__column">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/courses">Courses</Link></li>
                            <li><Link to="/student-life">Student Life</Link></li>
                            <li><Link to="/career">Career</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                            <li><Link to="/project-hub">Project Hub</Link></li>
                        </ul>
                    </div>
                    <div className="footer__column">
                        <h3>Academic Programs</h3>
                        <ul>
                            <li><Link to="/bsc-csit">B.Sc. CSIT </Link></li>
                            <li><Link to="/bca">BCA </Link></li>
                            <li><Link to="/bit">BIT  (Proposed)</Link></li>
                        </ul>
                    </div>
                    <div className="footer__column footer__contact">
                        <h3>Contact  Information</h3>
                        <ul>
                            <li>
                                <MapPin />
                                <span>Manigram, Tilottama-5, Rupandehi,<br />Nepal</span>
                            </li>
                            <li>
                                <Phone />
                                <span>071-562537, 9857034838,<br />9857015464, 9846970252</span>
                            </li>
                            <li>
                                <Mail />
                                <a href="mailto:info@nepathyacollege.edu.np">info@nepathyacollege.edu.np</a>
                            </li>
                            <li>
                                <ExternalLink />
                                <a href="https://nepathyacollege.edu.np">nepathyacollege.edu.np</a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="footer__bottom">
                    <p>&copy; 2026 Nepathya College. All Rights Reserved.</p>
                    <nav aria-label="Footer legal links">
                        <Link to="/maps">Google Maps Location</Link>
                        <Link to="/privacy">Privacy Policy</Link>
                        <Link to="/terms">Terms and Conditions</Link>
                    </nav>
                </div>
            </div>
        </footer>
    )
}