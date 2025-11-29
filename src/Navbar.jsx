import React from 'react'
import Product from './Product'

function Navbar() {
  return (
    <div className="bg-gray-100">
             <header className="flex items-center min-h-15 bg-white px-6 shadow-md">
        <div className="container mx-auto flex items-center justify-between ">
  <h1>Cart Shop</h1>
        <ul className="menu xl:flex lg:flex hidden items-center gap-10">
            <li>
                <a className="text-blue-600 hover:text-blue-900" href="#">Home</a>
            </li>
             <li>
                <a className="text-gray-900 hover:text-blue-600 transition duration-300" href="#">Shop</a>
            </li>
             <li>
                <a className="text-gray-900 hover:text-blue-600 transition duration-300" href="#">Products</a>
            </li>
             <li>
                <a className="text-gray-900 hover:text-blue-600 transition duration-300" href="#">Contact Us</a>
            </li>
        </ul>
        <div className="header-items xl:flex lg:flex hidden items-center gap-10">
            <div className="header-items-cart relative cursor-pointer">
                <span className="absolute -top-3 -right-3 bg-blue-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">0</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-shopping-cart"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M17 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M17 17h-11v-14h-2" /><path d="M6 5l14 1l-1 7h-13" /></svg>
            </div>
             <div className="header-items-cart-wishlist relative cursor-pointer" id="wishlistIcon">
                <span className="wishlist-count absolute -top-3 -right-3 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">0</span>
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-heart"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" /></svg>
            </div>
            <button className="py-1.5 px-4 border-2 border-blue-500 text-blue-500 rounded-3xl cursor-pointer hover:bg-blue-500 hover:text-white transition duration-300">Register</button>
             <button className="py-1.5 px-4 bg-blue-500 text-white rounded-3xl cursor-pointer hover:bg-blue-600 transition duration-300">Login</button>
        </div>
        </div>
      
    </header>
    <Product />
        </div>
  )
}



export default Navbar
