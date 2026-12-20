import { use, useState, useEffect } from 'react'
import getProducts, { getProductsByCategory } from '../Api/products.js';

import './Shop.css'

const categoryByFilter = {
  men: "men's clothing",
  women: "women's clothing",
  jewelery: "jewelery",
  electronics: "electronics"
};

const sortedProducts = [...product]

function Shop() {
    const [activeFilter, setFilter] = useState('all');
    const [product, setProducts] = useState([]);


    useEffect(() => {
    async function loadProducts() {
      try {
        const data = activeFilter === 'all'
        ? await getProducts()
        : await getProductsByCategory(categoryByFilter[activeFilter]);
        setProducts(data);
      } catch (error) {
        console.error('No se pudieron cargar los productos:', error);
      }
    }

    loadProducts();
    }, [activeFilter]);

    return (
        <>
            <div className='shopContainer'>
                <div className='filtersSection filterPill'>
                    <div className='clotheTypeSection'>
                        <button type='button' 
                            className={activeFilter === 'all' ? 'active' : ''}
                            onClick={() => setFilter('all')}
                        >All ({product.length})
                        </button>
                        <button type='button'
                            className={activeFilter === 'men' ? 'active' : ''}
                            onClick={() => setFilter('men')}
                            >Men's Clothing()
                        </button>
                        <button type='button' 
                            className={activeFilter === 'women' ? 'active' : ''}
                            onClick={() => setFilter('women')}
                        >Women's Clothing()
                        </button>
                        <button type='button' 
                            className={activeFilter === 'jewelery' ? 'active' : ''}
                            onClick={() => setFilter('jewelery')}
                        >Jewlery()
                        </button>
                        <button type='button' 
                            className={activeFilter === 'electronics' ? 'active' : ''}
                            onClick={() => setFilter('electronics')}
                        >Electronics()
                        </button>                                                
                    </div>
                    <div className='sortBySection'>
                        <p>Sort By</p>
                        <select name="sortBy" id="sortBy">
                            <option value="all">Featured Collection</option>
                            <option value="high">Price: High to Low</option>
                            <option value="low">Price: Low to High</option>
                        </select>
                    </div>
                </div>

                <div className='productContainer'>
                    {product.map((item) => (
                        <div className='productCard'>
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
                                    <button type="button">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" 
                                        stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}    
                </div>
            </div>
        </>
    )
}




export default Shop
