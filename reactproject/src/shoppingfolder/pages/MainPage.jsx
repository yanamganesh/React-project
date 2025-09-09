import React from 'react'
import Banner from '../components/Banner'
import Collections from '../components/Collections'
import Footer from '../components/Footer'
import Header from '../components/Header'

import { Gents, Ladies } from '../data'
import WomanCollection from '../components/womanCollection'

const MainPage = () => {
  return (
    <div>
      <Header />
      <Banner />
      <Collections gentsFashion={Gents} />  
      <WomanCollection ladiesFashion={Ladies} />
      <Footer gentsFashion={Gents} />
    </div>
  )
}

export default MainPage
