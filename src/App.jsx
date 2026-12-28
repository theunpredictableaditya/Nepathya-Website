import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import SideCTA from './components/CTA/SideCTA'

const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <SideCTA />
      <Footer />
    </>
  )
}

export default App