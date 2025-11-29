import React from 'react'

const sportsProducts = [
  {
    id: 1,
    productImage: "./img/football-ball-render-with-artistic-color-scheme.jpg",
    title: "Adidas Official Soccer Ball",
    description: "High-quality FIFA-approved match ball for professional play.",
    oldPrice: 60,
    newPrice: 45,
    rate: 5,
    category: "Football"
  },
  {
    id: 2,
    productImage: "./img/close-up-futuristic-sneakers-presentation.jpg",
    title: "Nike Air Zoom Pegasus 40",
    description: "Lightweight running shoes designed for comfort and performance.",
    newPrice: 120,
    rate: 4,
    category: "Running"
  },
  {
    id: 3,
    productImage: "./img/man-holding-basket-ball-full-shot.jpg",
    title: "Spalding NBA Indoor/Outdoor Basketball",
    description: "Durable composite cover suitable for both indoor and outdoor use.",
    oldPrice: 50,
    newPrice: 39,
    rate: 5,
    category: "Basketball"
  },
  {
    id: 4,
    productImage: "./img/top-view-tennis-ball-with-racket-ground.jpg",
    title: "Wilson Pro Staff Tennis Racket",
    description: "Precision racket used by top professionals for ultimate control.",
    oldPrice: 280,
    newPrice: 220,
    rate: 5,
    category: "Tennis"
  },
  {
    id: 5,
    productImage: "./img/modern-sport-composition-with-gym-mat.jpg",
    title: "Lululemon Reversible Yoga Mat 5mm",
    description: "Non-slip yoga mat with extra cushioning for better support.",
    newPrice: 88,
    rate: 4,
    category: "Yoga"
  },
  {
    id: 6,
    productImage: "./img/view-pair-boxing-gloves.jpg",
    title: "Everlast Pro Style Training Gloves",
    description: "Durable synthetic leather gloves ideal for training and sparring.",
    oldPrice: 70,
    newPrice: 55,
    rate: 4,
    category: "Boxing"
  },
  {
    id: 7,
    productImage: "./img/9885909.jpg",
    title: "Speedo Hydrospex Swim Goggles",
    description: "Anti-fog goggles offering clear underwater vision and comfort.",
    newPrice: 25,
    rate: 5,
    category: "Swimming"
  },
  {
    id: 8,
    productImage: "./img/high-angle-man-wearing-watch.jpg",
    title: "Garmin Forerunner 265",
    description: "Smartwatch for athletes with GPS tracking and heart rate monitor.",
    oldPrice: 430,
    newPrice: 399,
    rate: 5,
    category: "Fitness Tech"
  },
  {
    id: 9,
    productImage: "./img/side-view-motorbike-rider-with-helmet.jpg",
    title: "Giro Register MIPS Bike Helmet",
    description: "Lightweight helmet with advanced MIPS protection for cyclists.",
    newPrice: 70,
    rate: 4,
    category: "Cycling"
  },
  {
    id: 10,
    productImage: "./img/gray-duffle-bag-unisex-accessory.jpg",
    title: "Under Armour Undeniable 5.0 Duffel Bag",
    description: "Water-resistant, spacious duffel perfect for gym or travel.",
    oldPrice: 55,
    newPrice: 45,
    rate: 5,
    category: "Gym Accessories"
  },
  {
    id: 11,
    productImage: "./img/ewo1_4a7w_141024.jpg",
    title: "Element Section Complete Skateboard",
    description: "Durable maple deck skateboard for beginners and pros alike.",
    newPrice: 100,
    rate: 4,
    category: "Skateboarding"
  },
  {
    id: 12,
    productImage: "./img/close-up-golf-clubs.jpg",
    title: "TaylorMade Stealth Iron Set",
    description: "Forged irons designed for maximum distance and forgiveness.",
    oldPrice: 1200,
    newPrice: 999,
    rate: 5,
    category: "Golf"
  },
  {
    id: 13,
    productImage: "./img/hiking-boot-yellow-leaf-autumn-adventure-generated-by-ai.jpg",
    title: "Salomon X Ultra 4 GTX Hiking Boots",
    description: "Waterproof hiking boots with excellent grip and comfort.",
    newPrice: 160,
    rate: 5,
    category: "Hiking"
  },
  {
    id: 14,
    productImage: "./img/man-holding-water-bottle-nature.jpg",
    title: "Hydro Flask Standard Mouth Bottle",
    description: "Keeps drinks cold for 24 hours or hot for 12, perfect for training.",
    newPrice: 39,
    rate: 4,
    category: "Accessories"
  },
  {
    id: 15,
    productImage: "./img/modern-gym-composition-with-sport-elements.jpg",
    title: "WOD Nation Speed Jump Rope",
    description: "Adjustable rope designed for cross-training and cardio workouts.",
    oldPrice: 30,
    newPrice: 22,
    rate: 4,
    category: "CrossFit"
  },
  {
    id: 16,
    productImage: "./img/football-background-with-slate.jpg",
    title: "Puma Ultra Match Firm Ground Boots",
    description: "Lightweight football boots for explosive speed and traction.",
    newPrice: 95,
    rate: 5,
    category: "Football"
  },
  {
    id: 17,
    productImage: "./img/female-rowing-with-sup-paddle-boards-along-river.jpg",
    title: "ISLE Explorer Inflatable Paddle Board",
    description: "Durable SUP board ideal for all skill levels with included pump.",
    oldPrice: 750,
    newPrice: 699,
    rate: 4,
    category: "Water Sports"
  },
  {
    id: 18,
    productImage: "./img/high-angle-closeup-golf-ball-glove-lawn-sunlight.jpg",
    title: "Rawlings Heart of the Hide Glove",
    description: "Top-tier baseball glove crafted from premium steerhide leather.",
    newPrice: 299,
    rate: 5,
    category: "Baseball"
  },
  {
    id: 19,
    productImage: "./img/medium-shot-athlete-posing-outdoors.jpg",
    title: "The North Face Snow Jacket",
    description: "Insulated waterproof jacket designed for winter sports.",
    oldPrice: 320,
    newPrice: 280,
    rate: 5,
    category: "Winter Sports"
  },
  {
    id: 20,
    productImage: "./img/cool-roller-skate-still-life.jpg",
    title: "Rollerblade Zetrablade Inline Skates",
    description: "Comfortable, high-performance skates perfect for fitness skating.",
    newPrice: 140,
    rate: 4,
    category: "Skating"
  }
];

export default function Cart() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-6">
      {sportsProducts.map((product) => (
        <div
          key={product.id}
          className="shop-card p-4 rounded-3xl bg-white group shadow hover:shadow-xl duration-300"
        >
          {/* صورة المنتج */}
          <div className="shop-card-image w-full h-[60vh] bg-gray-200 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/0 to-black/70"></div>

            {/* أزرار الهوفـر */}
            <div className="absolute top-1/2 -translate-y-1/2 -right-10 flex flex-col gap-4 group-hover:right-4 duration-300">

              {/* عرض المنتج */}
              <div className="w-10 h-10 bg-white cursor-pointer rounded-full flex items-center justify-center hover:bg-gray-100 shadow"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" viewBox="0 0 24 24" fill="none"
                  stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                  <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />
                </svg>
              </div>

              {/* Wishlist */}
              <div className="w-10 h-10 bg-white cursor-pointer rounded-full flex items-center justify-center hover:bg-gray-100 shadow"
              >
                {/* اللون الطبيعي للـ SVG */}
                <svg xmlns="http://www.w3.org/2000/svg" width="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
                    2 5.42 4.42 3 7.5 3
                    9.24 3 10.91 3.81 12 5.08
                    13.09 3.81 14.76 3 16.5 3
                    19.58 3 22 5.42 22 8.5
                    22 12.28 18.6 15.36 13.45 19.99z" />
                </svg>
              </div>

              {/* Add to Cart */}
              <div className="w-10 h-10 bg-white cursor-pointer rounded-full flex items-center justify-center hover:bg-gray-100 shadow"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" fill="none" stroke="black"
                  strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M6 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                  <path d="M17 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                  <path d="M6 5h-2l1 2l2 9h11l2-7l-14-2" />
                </svg>
              </div>

            </div>

            {/* الصورة */}
            <img
              src={product.productImage}
              className="w-full h-full object-cover"
              alt={product.title}
            />
          </div>

          {/* المحتوى */}
          <div className="mt-4">
            <span className="text-black/60">{product.category}</span>

            {/* العنوان + ريت نجمة واحدة */}
            <div className="flex items-center justify-between">
              <h2 className="text-2xl capitalize line-clamp-1">{product.title}</h2>

              {/* نجمة واحدة فقط */}
              <svg
                className="w-5 text-yellow-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902
                  0l1.286 3.985a1 1 0 0 0 .95.69h4.184
                  c.969 0 1.371 1.24.588 1.81l-3.39
                  2.463a1 1 0 0 0-.364 1.118l1.287
                  3.985c.3.921-.755 1.688-1.54
                  1.118l-3.39-2.463a1 1 0 0
                  0-1.175 0l-3.39 2.463c-.784.57-1.838-.197-1.539-1.118l1.287-3.985a1
                  1 0 0 0-.364-1.118L2.171
                  9.412c-.783-.57-.38-1.81.588-1.81h4.184a1
                  1 0 0 0 .95-.69l1.286-3.985z" />
              </svg>
            </div>

            {/* الوصف */}
            <p className="text-black/60 line-clamp-1">{product.description}</p>

            {/* السعر */}
            <div className="flex items-center gap-2 my-2">
              {product.oldPrice && (
                <del className="text-black/60">${product.oldPrice}</del>
              )}
              <span className="font-bold text-lg">${product.newPrice}</span>
            </div>

            {/* زر إضافة للسلة */}
            <button className="py-2 px-4 bg-blue-500 text-white rounded-3xl cursor-pointer hover:bg-blue-600 transition duration-300 w-full mt-2"
            >
              Add To Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}


