import { useState, useEffect, useRef } from 'react'
import getProducts from '../Api/products.js';
import { useCart } from '../Cart/CartContext.jsx'; 

import './Shop.css'

const categoryByFilter = {
  men: "men's clothing",
  women: "women's clothing",
  jewelery: "jewelery",
  electronics: "electronics"
};


function Shop() {
    const [activeFilter, setFilter] = useState('all');
    const [sortBy, setSortBy] = useState('all');
    const [allProducts, setAllProducts] = useState([]);

    const counts = allProducts.reduce(
    (acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + 1;
        return acc;
    },
    {}
    );

    const visibleProducts = allProducts
    .filter((item) =>
        activeFilter === 'all' ? true : item.category === categoryByFilter[activeFilter]
    )
    .sort((a, b) => {
        if (sortBy === 'high') return b.price - a.price;
        if (sortBy === 'low') return a.price - b.price;
        return 0;
    });
    
    useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setAllProducts(data);
      } catch (error) {
        console.error('No se pudieron cargar los productos:', error);
      }
    }

    loadProducts();
    }, []);

    return (
        <>
            <div className='shopContainer'>
                <div className='filtersSection filterPill'>
                    <div className='clotheTypeSection'>
                        <button type='button' 
                            className={activeFilter === 'all' ? 'active' : ''}
                            onClick={() => setFilter('all')}
                        >All ({allProducts.length})
                        </button>
                        <button type='button'
                            className={activeFilter === 'men' ? 'active' : ''}
                            onClick={() => setFilter('men')}
                        >Men's Clothing ({counts[categoryByFilter.men] || 0})
                        </button>
                        <button type='button' 
                            className={activeFilter === 'women' ? 'active' : ''}
                            onClick={() => setFilter('women')}
                        >Women's Clothing ({counts[categoryByFilter.women] || 0})
                        </button>
                        <button type='button' 
                            className={activeFilter === 'jewelery' ? 'active' : ''}
                            onClick={() => setFilter('jewelery')}
                        >Jewelry ({counts[categoryByFilter.jewelery] || 0})
                        </button>
                        <button type='button' 
                            className={activeFilter === 'electronics' ? 'active' : ''}
                            onClick={() => setFilter('electronics')}
                        >Electronics ({counts[categoryByFilter.electronics] || 0})
                        </button>                                                
                    </div>
                    <div className='sortBySection'>
                        <p>Sort By</p>
                        <select name="sortBy" 
                        id="sortBy"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}>
                            <option value="all">Featured Collection</option>
                            <option value="high">Price: High to Low</option>
                            <option value="low">Price: Low to High</option>
                        </select>
                    </div>
                </div>

                <div className='productContainer'>
                    {visibleProducts.map((item) => (
                        <ProductCard key={item.id} item={item}/>
                    ))}    
                </div>
            </div>
        </>
    )
}

function ProductCard({ item }){
    const [quantity, setQuantity] = useState(1);
    const [isAdded, setIsAdded] = useState(false);
    const resetAddedTimeout = useRef(null);
    const incrementar = () => setQuantity(q => q + 1);
    const disminuir = () => setQuantity(q =>  Math.max(1,q - 1));
    const { addToCart } = useCart();

    useEffect(() => () => {
        if (resetAddedTimeout.current !== null) {
            clearTimeout(resetAddedTimeout.current);
        }
    }, []);

    const handleAddToCart = () => {
        addToCart(item, quantity);
        setIsAdded(true);

        if (resetAddedTimeout.current !== null) {
            clearTimeout(resetAddedTimeout.current);
        }

        resetAddedTimeout.current = setTimeout(() => {
            setIsAdded(false);
            resetAddedTimeout.current = null;
        }, 2000);
    };

    return(
        <div className='productCard' key={item.id}>
            <div className='imgSection'>
                <div className='typeClothe'>
                    <p>{item.category}</p>
                </div>
                <img src={item.image} alt={item.title} />
            </div>
            <div className='titleSection'>
                <h4>{item.title}</h4>
            </div>
            <div className='lowerSection'>
                <div className='price'>
                    <h4>{item.price} €</h4>
                </div>
                <div className='addToCart'>
                    <div className='quantity-selector'>
                        <button type="button" aria-label="Disminuir"
                            onClick={disminuir}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </button>
                        <input type="number" value={quantity} />
                        <button type="button" aria-label="Aumentar"
                            onClick={incrementar}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </button>
                    </div>
                    <button
                        type="button"
                        aria-label={isAdded ? 'Añadido al carrito' : 'Añadir al carrito'}
                        className={isAdded ? 'btnAdded' : 'btnShop'}
                        onClick={handleAddToCart}
                    >
                        {isAdded ? (
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
                                stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
                                stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="10" cy="20.5" r="1" />
                                <circle cx="18" cy="20.5" r="1" />
                                <path d="M2.5 2.5h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6l1.6-8.4H7.1" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
    
}




export default Shop
