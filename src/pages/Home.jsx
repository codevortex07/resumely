import React from 'react'
import Navbar from '../components/Navbar'
import Banner from '../components/Banner'
import ScoreGuide from '../components/ScoreGuide'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div className ="min-h-screen bg-[#fcfbff]">
      <Navbar />
      <Banner />
      <ScoreGuide />
      <Footer />
    </div>
  )
}

export default Home
