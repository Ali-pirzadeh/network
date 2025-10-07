import React from "react";
import { CiSearch } from "react-icons/ci";

function SearchBox({ search, setSearch, query, setQuery }) {
  const searchHandeler = (event) => {
    event.preventDefault();
    setQuery((query) => ({ ...query, search }));
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      searchHandeler(event);
    }
  };

  return (
    <div className="flex justify-between items-center rounded border p-2">
      <input
        placeholder="search..."
        className=" focus:outline-none focus:border-none focus:ring-0"
        onKeyDown={handleKeyDown}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={searchHandeler}>
        <CiSearch className="size-5" />
      </button>
    </div>
  );
}

export default SearchBox;
