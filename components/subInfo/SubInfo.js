export default function SubInfo() {
  return (
    <>
      <div className="subscription-info w-full sm:w-[75%] p-5 mt-5 border-l-4 border-orange-500">
        <h5 className="title text-gray-400 sm:text-xl text-base">
          1 <sub className="text-orange-400">month</sub> Full HD
          <sup className="text-orange-400">+</sup> package subscription.
        </h5>
        <p className="start text-gray-400 my-3">
          <span className="text-orange-400 text-lg">Starting </span>
          from 5/28/2025
        </p>
        <p className="end text-gray-400">
          <span className="text-red-400 text-lg">ending</span> on 6/28/2025.
        </p>
        <p className="left text-gray-400 text-sm">29 days left.</p>
      </div>
    </>
  );
}
