import { useState } from 'react'

import './Home.css'
import { Link } from 'react-router-dom'

function Home() {

  return (
    <>
      <section className='heroSection'>
        <div className='heroContainer'>
          <div className='heroText'>
            <h1>Men's Essentials never should be taken for granted.</h1>
            <p>A lightweight practice mock store built with React & React Router. Browse through mock products fetched via API.</p>
          </div>

          <div className='actionButtons'>
            <Link to="/shop" className='btnGoToShop NavLink'>
              Explore Men's Clothing
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" 
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link to={'https://github.com/Eduar2Delgado/ShoopingCart'} className='btnGoToCode NavLink'>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9e6848" 
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
              </svg>
                View Source Code
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
