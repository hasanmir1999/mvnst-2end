import Image from "next/image";
import Link from "next/link";
import { FaCartShopping, FaHeart } from "react-icons/fa6";

export default function MoviesPageCard({cover_url , title , price , id}) {
  return (
    <>
      <Link href={`/movies/${id}`} className="movie-page-card bg-gray-700 rounded-md h-[500px] overflow-hidden border border-orange-400 block">
        <div className="img-container relative h-[360px]">
          <Image
            src={cover_url}
            className="object-cover w-full h-full"
            fill
            alt="slide1"
          />
        </div>
        <div className="title-price-btns flex flex-col h-[140px] p-3">
            <div className="title text-xl text-gray-200 font-bold">{title}</div>
          <div className="price-btns flex items-end justify-between mt-auto">
            <div className="btns flex items-center gap-3">
              <button className="w-[45px] h-[45px] rounded-full flex items-center justify-center border-2 border-gray-400 text-xl text-white relative group">
                <FaCartShopping />
                <span className="absolute rounded-md p-1 bg-gray-950 text-gray-400 text-xs -top-8 left-0 whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300">add to cart</span>
              </button>
              <button className="w-[45px] h-[45px] rounded-full flex items-center justify-center border-2 border-orange-400 text-xl text-orange-400 relative group">
                <FaHeart />
                <span className="absolute rounded-md p-1 bg-gray-950 text-gray-400 text-xs -top-8 left-0 whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300">add to wishlist</span>
              </button>
            </div>
            <div className="price justify-self-end text-gray-300">{price}$</div>
          </div>
        </div>
      </Link>
    </>
  );
}
