import Image from "next/image";
import { FaCartShopping, FaHeart } from "react-icons/fa6";
import { LuHeartOff } from "react-icons/lu";
export default function UserMovieCard() {
  return (
    <>
      <div className="user-movie-card rounded-md overflow-hidden relative h-100 sm:h-[400px] lg:h-[300px] xl:h-[400px] group cursor-pointer">
        <Image
          src="/assets/slide1.jpg"
          className="object-cover w-full h-full"
          fill
          alt="slide1"
        />
        <div className="wish-add-btns absolute lg:-bottom-20 right-0 w-full h-14 lg:group-hover:bottom-0 bottom-0 backdrop-blur-sm bg-neutral-500/50 transition-all duration-300 items-center p-5 gap-3 flex">
          <button className="text-white text-2xl cursor-pointer relative">
            <FaCartShopping className="peer" />
            <span className="absolute pointer-events-none p-1 text-white text-xs whitespace-nowrap -top-8 -left-4 transition-all duration-300 opacity-0 bg-gray-900 rounded-md peer-hover:opacity-100">
              add to cart
            </span>
          </button>
          <button className="text-orange-400 text-2xl cursor-pointer relative group">
            <LuHeartOff className="peer" />
            <span className="absolute pointer-events-none p-1 text-white text-xs whitespace-nowrap -top-8 -left-4 transition-all duration-300 opacity-0 bg-gray-900 rounded-md peer-hover:opacity-100">
              remove from wishlist
            </span>
          </button>
          <p className="price ml-auto text-white">22.9 $</p>
        </div>
      </div>
    </>
  );
}
