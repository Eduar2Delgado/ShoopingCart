import { useState } from 'react'

import './App.css'
import { NavBar } from './Navbar/Navbar.jsx'

function App() {

  return (
    <>
      <NavBar />
      <section className='heroSection'>
        <div className='heroContainer'>
          <div className='heroText'>
            <h1>Men's Essentials never should be taken for granted.</h1>
            <p>A lightweight practice mock store built with React & React Router. Browse through mock products fetched via API</p>
          </div>

          <div className='actionButtons'>
            <button type="button">Explore Men's Clothing</button>
            <button type="button">View Source Code</button>
          </div>
        </div>
      </section>
    </>
  )
}

export default App
