function StorageCard({ used, total }) {

  const percentage = Math.min(
    (used / total) * 100,
    100
  );

  return (

    <div
      className="
      bg-slate-800
      border
      border-slate-700
      rounded-3xl
      p-7
      shadow-lg
      hover:border-blue-500
      transition-all
      duration-300
      "
    >

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-xl font-bold text-white">
            💾 Storage
          </h2>

          <p className="text-slate-400 text-sm mt-1">
            Cloud Storage Usage
          </p>

        </div>

        <div
          className="
          w-16
          h-16
          rounded-full
          bg-blue-600/20
          border
          border-blue-500
          flex
          items-center
          justify-center
          "
        >

          <span className="text-blue-400 font-bold">

            {percentage.toFixed(0)}%

          </span>

        </div>

      </div>

      {/* Progress Bar */}

      <div className="mt-8">

        <div
          className="
          w-full
          h-3
          bg-slate-700
          rounded-full
          overflow-hidden
          "
        >

          <div
            className="
            h-full
            bg-gradient-to-r
            from-blue-500
            to-cyan-400
            rounded-full
            transition-all
            duration-700
            "
            style={{
              width: `${percentage}%`
            }}
          ></div>

        </div>

      </div>

      {/* Stats */}

      <div className="flex justify-between mt-6">

        <div>

          <p className="text-slate-500 text-sm">
            Used
          </p>

          <h3 className="text-white font-semibold">
            {used.toFixed(2)} MB
          </h3>

        </div>

        <div className="text-right">

          <p className="text-slate-500 text-sm">
            Available
          </p>

          <h3 className="text-white font-semibold">
            {(total - used).toFixed(2)} MB
          </h3>

        </div>

      </div>

    </div>

  );

}

export default StorageCard;