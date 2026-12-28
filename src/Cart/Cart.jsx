import { useState } from 'react'
import { Link } from 'react-router-dom'

import './Cart.css'

function Cart() {

  return (
    <>
        <div className='emptyCart-Container'>
          <div className='icon-Section'>
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24"
              fill="none" stroke="#657990" strokeWidth="2" strokeLinecap="round"
              strokeLinejoin="round"><circle cx="10" cy="20.5" r="1" />
              <circle cx="18" cy="20.5" r="1" />
              <path d="M2.5 2.5h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6l1.6-8.4H7.1" />
            </svg>
          </div>
          <div className='lower-Section'>
            <h3>Tu carrito está vacio</h3>
            <p>Parece que aún no has agregado ningún producto. 
              ¡Explora nuestro catálogo para empezar!</p>
            <Link to="/shop" className='btnBackToShop'>
              Explorar productos
            </Link>
          </div>

        </div>
    </>
  )
}

export default Cart