import React from 'react'
import SearchBox from '../searchBox/SearchBox';

function Menu({ query , setQuery}) {

  const clickHander = (event) => {
    const { tagName } = event.target;
    console.log(tagName);
    const category = event.target.innerText.toLowerCase();
    const brand = event.target.innerText.toLowerCase();
    console.log("brand ", brand);
    console.log("category", category);
    if (tagName !== "LI") return
    setQuery((query) => ({ ...query, category, brand }))
  }
  return (
    <div>
      <ul
        onClick={clickHander}
        className="relative  transition-all duration-100 flex gap-25"
      >
        <li
          className={`flex gap-3 items-center text-sm transition-all duration-100 cursor-pointer group ${
            query.category === "camera"
              ? "text-black border-b-2 border-black"
              : "text-gray-500 hover:text-black hover:border-b-2 hover:border-gray-400"
          }`}
        >
          دوربین مداربسته
          <ul
            onClick={clickHander}
            className="absolute right-0 top-full hidden group-hover:block bg-white shadow-md p-3 rounded-lg min-w-55 transition-all duration-100 "
          >
            <li
              className={`flex gap-3 items-center text-sm transition-all duration-100 cursor-pointer group ${
                query.category === "camera" && query.brand === "tvt"
                  ? "text-black border-b-2 border-black"
                  : "text-gray-500 hover:text-black hover:border-b-2 hover:border-gray-400"
              }`}
            >
              دوربین مداربسته تی وی تی
            </li>
            <li
              className={`flex gap-3 items-center text-sm transition-all duration-100 cursor-pointer group ${
                query.category === "camera" && query.brand === "dahua"
                  ? "text-black border-b-2 border-black"
                  : "text-gray-500 hover:text-black hover:border-b-2 hover:border-gray-400"
              }`}
            >
              دوربین مداربسته داهوا
            </li>
          </ul>
        </li>
        <li
          className={`flex gap-3 items-center text-sm transition-all duration-100 cursor-pointer group ${
            query.category === "modem"
              ? "text-black border-b-2 border-black"
              : "text-gray-500 hover:text-black hover:border-b-2 hover:border-gray-400"
          }`}
        >
          تجهیزات دوربین مداربسته
        </li>
        <li
          className={`flex gap-3 items-center text-sm transition-all duration-100 cursor-pointer group ${
            query.category === "network"
              ? "text-black border-b-2 border-black"
              : "text-gray-500 hover:text-black hover:border-b-2 hover:border-gray-400"
          }`}
        >
          شبکه
        </li>
      </ul>
    </div>
  );
}

export default Menu
