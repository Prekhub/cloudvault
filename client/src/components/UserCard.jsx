function UserCard({ name, email, filesCount, storageUsed }) {
  return (
    <div className="bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-700">

      <div className="flex items-center gap-4">

        <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center text-2xl font-bold text-white">
          {name?.charAt(0).toUpperCase()}
        </div>

        <div>

          <h2 className="text-xl font-bold text-white">
            {name}
          </h2>

          <p className="text-slate-400">
            {email}
          </p>

        </div>

      </div>


      <div className="mt-6 grid grid-cols-2 gap-4">

        <div className="bg-slate-700 rounded-xl p-3">
          <p className="text-slate-400 text-sm">
            Files
          </p>

          <p className="text-white text-xl font-bold">
            {filesCount}
          </p>
        </div>


        <div className="bg-slate-700 rounded-xl p-3">
          <p className="text-slate-400 text-sm">
            Storage
          </p>

          <p className="text-white text-xl font-bold">
            {storageUsed} MB
          </p>
        </div>

      </div>


      <div className="mt-4">
        <span className="text-green-400 text-sm">
          🟢 Active Account
        </span>
      </div>


    </div>
  );
}

export default UserCard;