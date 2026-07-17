function SearchBar({ search, setSearch }) {

  return (

    <div className="mt-8 relative">


      <div className="flex items-center">


        <span className="
        absolute
        left-4
        text-xl
        ">
          🔍
        </span>



        <input

          type="text"

          value={search}

          onChange={(e) =>
            setSearch(e.target.value)
          }

          placeholder="Search your files..."

          className="
          w-full
          bg-slate-800
          border
          border-slate-700
          text-white
          rounded-xl
          py-3
          pl-12
          pr-12
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
          "

        />



        {
          search && (

            <button

              onClick={() =>
                setSearch("")
              }

              className="
              absolute
              right-4
              text-slate-400
              hover:text-white
              text-xl
              "

            >
              ✕
            </button>

          )
        }



      </div>


    </div>

  );

}


export default SearchBar;