import React from 'react'
import Navbar from './components/Navbar'
import PhotoGrid from './components/PhotoGrid'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'

const page = () => {
  return (
    <div>
      <Navbar />
      <PhotoGrid />
      <Footer />
      <CookieBanner />
    </div>
  )
}

export default page
 