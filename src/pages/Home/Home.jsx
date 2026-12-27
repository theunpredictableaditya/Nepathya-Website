import React from 'react'
import Hero from '../../sections/Hero/Hero'
import FinalCTA from '../../sections/FinalCTA/FinalCTA'
import LifeAtNepathya from '../../sections/LifeAtNepathya/LifeAtNepathya'
import PrincipalMessage from '../../sections/PrincipalMessage/PrincipalMessage'
import Achievements from '../../sections/Achievements/Achievements'
import PartneredCompanies from '../../sections/PartneredCompanies/PartneredCompanies'

const Home = () => {
  return (
    <div>
      <Hero />
      <Achievements />
      <PrincipalMessage principalName={"Sanjeev Bhandari"} />
      <LifeAtNepathya />
      <PartneredCompanies />
      <FinalCTA />
    </div>
  )
}

export default Home
