import React from 'react'
import '@/assets/styles/globals.css';
import Navbar from '@/components/Navbar.jsx';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'PropertyPulse | Find The Perfect Property',
  description: 'Discover your dream property with PropertyPulse - your ultimate real estate companion.',
  keywords: 'real estate, property listings, buy property, rent property, property search, homes for sale, apartments for rent, real estate agent, property market, housing',
};

const MainLayout = ({children}) => {
  return (
    <html lang='en'>
      <head>
        <title>Main Layout</title>
      </head>
      <body>
        <Navbar/>
        <div>{children}</div>
        <Footer/>
      </body>
    </html>
  )
}

export default MainLayout;