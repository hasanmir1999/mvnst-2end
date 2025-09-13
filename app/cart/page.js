import CartItem from "@/components/cartItem/CartItem";

export const metadata = {
  title: "Cart",
};


export default function CartPage() {
  return (
    <>
      <div className="cart-page bg-gray-950 py-32">
        <div className="container-cus mx-auto lg:w-[992px] xl:w-[1200px] 2xl:w-[1400px]">
          <div className="row flex flex-wrap">
            <div className="col w-full lg:w-3/5 xl:w-3/4 p-2">
              <div className="purchased-items border-2 border-orange-400 rounded-md px-5">
                <CartItem />
                <CartItem />
                <CartItem />
                <CartItem />
              </div>
            </div>
            <div className="col w-full lg:w-2/5  xl:w-1/4 p-2">
              <div className="bill border-2 border-gray-400 rounded-md px-5 pb-5">
                <ul>
                  <li className="flex items-center justify-between my-5">
                    <p className="title text-gray-300">Sayad movie</p>
                    <p className="price text-gray-400">22.99$</p>
                  </li>
                  <li className="flex items-center justify-between my-5">
                    <p className="title text-gray-300">Sayad movie</p>
                    <p className="price text-gray-400">22.99$</p>
                  </li>
                </ul>
                <div className="line bg-gray-400 w-full mx-auto h-0.5"></div>
                <div className="total flex justify-between items-center mt-5">
                    <p className="title text-gray-300">Total</p>
                    <p className="title text-gray-400">46.8$</p>
                </div>
                <div className="btn text-center mt-5">
                    <button className="text-gray-300 border-2 border-orange-400 rounded-xl py-1 w-full cursor-pointer">Checkout</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
