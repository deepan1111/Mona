import React from 'react'
import About from './Component/about'
import Careers from './Component/careers'
import Collections from './Component/Collections'
import Contact from './Component/contact'
import Home from './Component/Home'
import Offers from './Component/offers'
import Pdp from './Component/pdp'
import search from './Component/search'
import Wishlist from './Component/wishlist'

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

const App = () => {
  return (
     <Router>
      
     

      <Routes>
        <Route path="/" element={<Home />} />
        
        
      </Routes>
    </Router>
  )
}

export default App