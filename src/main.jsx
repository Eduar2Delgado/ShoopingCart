import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Home from './/Home/Home.jsx'
import Shop from './Shop/Shop.jsx'
import Cart from './Cart/Cart.jsx'

import { NavBar } from './Navbar/Navbar.jsx'
import { CartProvider } from './Cart/CartContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />

        </Routes>
      </BrowserRouter>
    </CartProvider>
  </StrictMode>,
)
