import Image from "next/image";
import { RiDeleteBin5Line } from "react-icons/ri";

export default function CartItem() {
  return (
    <>
      <div className="cart-item w-full bg-gray-800 rounded-md p-2 flex items-end justify-between my-5">
        <div className="img-title-container rounded-md flex gap-5">
          <div className="img-container w-[90px] h-[120px] relative overflow-hidden rounded-md">
            <Image
              src="/assets/slide1.jpg"
              className="object-cover w-full h-full"
              fill
              alt="slide1"
            />
          </div>
          <div className="title text-gray-300 text-xl">Sayad movie</div>
        </div>
        <div className="price-del-btn flex items-center gap-5">
          <p className="price text-gray-400">22.99$</p>
          <button className="relative group cursor-pointer">
            <RiDeleteBin5Line className="text-gray-300 text-2xl" />
            <span className="absolute text-gray-300 bg-gray-950 py-0.5 px-1 text-xs rounded-md whitespace-nowrap right-0 -top-6 opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300">remove from cart</span>
          </button>
        </div>
      </div>
    </>
  );
}
