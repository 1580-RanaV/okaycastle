import React from 'react'
import Navbar from './components/Navbar'
import PhotoGrid from './components/PhotoGrid'
import CookieBanner from './components/CookieBanner'

const page = () => {
  return (
    <div>
      <Navbar />
      <PhotoGrid />
      <CookieBanner />
    </div>
  )
}

export default page
