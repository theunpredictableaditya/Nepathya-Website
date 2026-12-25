import React from 'react'
import "./Navbar.scss"
import collegeLogo from "../../assets/nepathya-logo.png"
import {GraduationCap} from "lucide-react"

const navItemsList = ["Home", "About", "Academics", "Student's Life", "Career"]

const Navbar = () => {
  return (
    <nav>
      <div className="logo">
        <img src={collegeLogo} alt="college-logo" />
      </div>
      <ul className="pages">
        {navItemsList.map((item) => (<li>{item}</li>))}
      </ul>
      <div className="cta">
        <button className="admission-cta">
          <GraduationCap size={22}/>
          <span>
            Admission
          </span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
