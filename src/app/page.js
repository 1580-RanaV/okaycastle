import React from 'react'
import Navbar from './components/Navbar'
import PhotoGrid from './components/PhotoGrid'
import CookieBanner from './components/CookieBanner'
import Footer from './components/Footer'

const page = () => {
  return (
    <div>
      <Navbar />
      <PhotoGrid />
      <CookieBanner />
      <Footer />
    </div>
  )
}

export default page
