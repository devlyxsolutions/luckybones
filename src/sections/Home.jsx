import React from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import ServicesSection from '../components/ServicesSection'
import ResultsSection from '../components/ResultsSection'
import ContactSection from '../components/ContactSection'
import CallToActionSection from '../components/CallToActionSection'
import Footer from '../components/Footer'
import WhyChooseUs from '../components/WhyChooseUs'

const Home = () => {
  return (
    <div>
        <Navbar/>
        <HeroSection/>
        <ServicesSection/>
        <CallToActionSection/>
        <WhyChooseUs/>
        <ResultsSection/>
        <ContactSection/>
        <Footer/>
        
    </div>
  )
}

export default Home