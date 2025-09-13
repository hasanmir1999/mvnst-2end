'use client'

import { FaCartShopping, FaHeart } from "react-icons/fa6";

export default function WishAdd({price}) {
  return (
    <>
      <div className="wish-add-btns absolute lg:-bottom-20 right-0 w-full h-14 lg:group-hover:bottom-0 bottom-0 backdrop-blur-sm bg-neutral-500/50 transition-all duration-300 items-center p-5 gap-3 flex">
        <button className="text-white text-2xl cursor-pointer relative">
          <FaCartShopping className="peer" />
          <span className="absolute pointer-events-none p-1 text-white text-xs whitespace-nowrap -top-8 -left-4 transition-all duration-300 opacity-0 bg-gray-900 rounded-md peer-hover:opacity-100">
            add to cart
          </span>
        </button>
        <button className="text-orange-400 text-2xl cursor-pointer relative group">
          <FaHeart className="peer" />
          <span className="absolute pointer-events-none p-1 text-white text-xs whitespace-nowrap -top-8 -left-4 transition-all duration-300 opacity-0 bg-gray-900 rounded-md peer-hover:opacity-100">
            add to wishlist
          </span>
        </button>
        <p className="price ml-auto text-white">{price} $</p>
      </div>
    </>
  );
}
