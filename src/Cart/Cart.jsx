import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from './CartContext.jsx'

import './Cart.css'

function Cart() {
  const { cartItems, removeFromCart } = useCart()

  return cartItems.length === 0
      ? <EmptyCart />
      : <CartWithItems items={cartItems} onRemove={removeFromCart} />

}

function EmptyCart()
{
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
            <h2>Tu carrito está vacio</h2>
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

function CartWithItems({ items, onRemove })
{
    return (
    <>  
        <div className='cart-Container'>
          <div className='cart-Header'>
            <h1>Shopping Bag </h1> <p>({items.length} items)</p>
          </div>
          {items.map((item) => (
            <div className='cart-Items' key={item.id}>
              <div className="imgCart">
                <img alt={item.title} src={item.image}/> 
              </div>
              <div className='cart-ItemDetails'>
                <div className="typeClotheCart">
                  <p>{item.category}</p>
                </div>
                <div className='item-Title'>
                  <h2>{item.title}</h2>
                </div>
              </div>
              <div className="cart-PriceDetails">
                  <div className='cart-PriceAmount'>
                    <h2>{(Number(item.price) * item.quantity).toFixed(2)} €</h2>
                    <p>{item.quantity} x {item.price} €</p>
                  </div>
                  <div className='cart-DeleteItem'>
                    <button
                      type="button"
                      className='cart-DeleteBtn'
                      onClick={() => onRemove(item.id)}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" 
                      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                      </svg>
                      Remove
                    </button>
                  </div>
              </div>
            </div>
          ))} 
        </div>
    </>
  )
}

export default Cart