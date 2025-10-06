import React from 'react'
import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import ServicesSection from '../components/ServicesSection'
import CommitmentSection from '../components/CommitmentSection'
import SolutionsSection from '../components/SolutionsSection'
import CertificationsSection from '../components/CertificationsSection'
import ContactFormComponent from '../components/ContactFormComponent'
import Footer from '../components/Footer'



const HomePage = () => {
  return (
    <div>
      <Header/>
      <HeroSection/>
      <CommitmentSection/>
      <SolutionsSection/>
      <CertificationsSection/>
      <ContactFormComponent/>
      <Footer/>
    </div>
  )
}

export default HomePage
