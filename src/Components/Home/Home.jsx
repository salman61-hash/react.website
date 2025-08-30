import React from 'react'

import Hero from '../Hero/Hero'
import Navbar from '../Navbar/Navbar'
import About from '../About/About';
import Product from '../Product/Product';
import Product2 from '../Product2/Product2';
import Footer from '../Footer/Footer';
import Product3 from '../Product3/Product3';






const Home = () => {
  return (
    <div className='min-h-screen bg-[#0c0514] font-sans relative'>
       <Navbar/>
        <Hero/>
        <About/>
        <Product/>
        <Product2/>
        <Product3/>
        <Footer/>
        
       
    </div>
  )
}

export default Home