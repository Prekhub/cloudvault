function StorageCard({ used, total }) {

  const percentage = Math.min(
    (used / total) * 100,
    100
  );


  return (

    <div className="
    bg-slate-800
    rounded-2xl
    p-6
    shadow-lg
    border border-slate-700
    ">


      <h2 className="text-xl font-bold text-white mb-4">
        💾 Storage Usage
      </h2>


      <div className="flex justify-between mb-2">

        <span className="text-slate-400">
          Used
        </span>

        <span className="text-white font-semibold">
          {used} MB / {total} MB
        </span>

      </div>



      <div className="
      w-full
      bg-slate-700
      rounded-full
      h-4
      overflow-hidden
      ">


        <div
          className="
          bg-blue-500
          h-4
          rounded-full
          transition-all
          duration-500
          "
          style={{
            width: `${percentage}%`
          }}
        ></div>


      </div>



      <p className="text-slate-400 text-sm mt-3">
        {percentage.toFixed(1)}% storage used
      </p>


    </div>

  );
}


export default StorageCard;