import React from 'react'
  import { ToastContainer,toast  } from 'react-toastify';
   import "react-toastify/dist/ReactToastify.css" ;
  import {BrowserRouter as Router} from "react-router-dom"
  import "./App.css";
  import Navbar from './componentes/Navbar';
  import Hero from './componentes/Hero';
  import WorkoutSessions from './componentes/WorkoutSessions';
  import Pricing from './componentes/Pricing';
  import Contact from './componentes/Contact';
  import BMICalculator from './componentes/BMICalculator';
  import Footer  from './componentes/Footer';
  import Gallery from './componentes/Gallery';
function App() {
  return (
    <Router>
          <Navbar />
          <Hero />
          <WorkoutSessions />
          <Gallery />
          <Pricing />
          <Contact />
          <BMICalculator />

       <Footer />   
     <ToastContainer  theme='dark' position='top-center'/>
      
    </Router>
  )
}

export default App
