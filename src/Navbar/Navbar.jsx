import { useState } from 'react'
import './navbar.css'


export function NavBar() {
    const [selected, setSelected] = useState("");

    return (
        <>
        <header>
            <nav className='navBarSection'>
                <ul className='navBarActions'>
                    <li className={`navBarItem ${selected === "Home" ? 'selected' : ''}`} 
                        onClick={()=> setSelected("Home")}>
                        <a href="#">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" 
                                stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 9v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9"/><path d="M9 22V12h6v10M2 10.6L12 2l10 8.6"/>
                            </svg>
                        </a>
                    </li>
                    <li className={`navBarItem ${selected === "Shop"? 'selected' : ''}`} 
                        onClick={()=> setSelected("Shop")}>
                            <a href="#">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
                                    viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" 
                                    strokeLinejoin="round"><circle cx="10" cy="20.5" r="1"/><circle cx="18" cy="20.5" r="1"/>
                                    <path d="M2.5 2.5h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6l1.6-8.4H7.1"/>
                                </svg>
                            </a>
                    </li>
                    <li className={`navBarItem ${selected === "Cart"? 'selected' : ''}`} 
                        onClick={()=> setSelected("Cart")}>
                            <a href="#">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
                                    viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" 
                                    strokeLinejoin="round">
                                    <path d="M6 2L3 6v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V6l-3-4H6zM3.8 6h16.4M16 10a4 4 0 1 1-8 0"/>
                                </svg>
                            </a> 
                    </li>
                </ul>
            </nav>
        </header>
        </>
    )
}




