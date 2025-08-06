import React from "react";
import { FaSearch } from "react-icons/fa";

const Search = () => {
  return (
    <div>
      <div className="px-6 py-4">
        <form action="">
          <div className="flex space-x-3 ">
            <label className="border-[1px] border-gray-700 bg-slate-900 rounded-lg p-3 flex items-center gap-2 w-[90%] ">
              <input
                type="search"
                className="grow outline-none"
                required
                placeholder="Search"
              />
            </label>
            <button>
              <FaSearch className="text-4xl p-1 hover:bg-gray-600 rounded-full duration-300" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Search;
