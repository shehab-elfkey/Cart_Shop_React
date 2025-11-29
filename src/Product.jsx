import React from 'react'
import Cart from './cart'

function Product() {
  return (
     <div className="shop py-[5em] h-full">
   <div className="container mx-auto px-2">
        <h2 className="text-center mb-4 text-3xl uppercase">Shop Page</h2>
        <div className="shop-header relative z-1 flex justify-between gap-4 mb-4">
          <div className="shop-header-search relative">
            <div className="w-[14em] h-10 border border-black/10 bg-white rounded-3xl overflow-hidden">
              <input
                type="text"
                name=""
                id=""
                placeholder="Search...."
                className="w-full h-full px-4 outline-0"
              />
            </div>
            <div className="shop-header-search-container bg-white w-full border border-black/10 rounded-3xl min-h-40 absolute top-11 left-0 opacity-0 pointer-events-none"></div>
          </div>
          <div className="shop-header-category bg-white border border-black/10 px-4 rounded-3xl">
            <select className="shop-categories outline-0 capitalize flex items-center h-full gap-4"></select>
          </div>
        </div>
        <div className="shop-container-items grid xl:grid-cols-3 lg:grid-cols-2 grid-cols-1 gap-4 mt-8"></div>
      </div>
       <Cart />
      </div>
  )
}

export default Product

