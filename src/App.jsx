import './App.css'
import Hero from './Components/Hero/Hero'
import Navbar from './Components/Navbar/Navbar'
import About from './Components/About/About'
import Service from './Components/Services/Service'
import MyWork from './Components/MyWork/MyWork'
import Contact from "./Components/Contact/Contact"
import Footer from './Components/Footer/Footer'

function App() {

  return (
    <div className='app'>
      <Navbar />
      <Hero />
      <About />
      <Service />
      <MyWork />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
