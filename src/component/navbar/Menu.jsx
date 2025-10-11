import React from "react";

function Menu({ query, setQuery }) {
  const clickHandler = (event) => {
    const { tagName, dataset } = event.target;
    if (tagName !== "LI") return;

    const { type, value } = dataset;

    setQuery((prev) => {
      if (type === "category") {
        return { ...prev, category: value, brand: "" };
      } else if (type === "brand") {
        let autoCategory = prev.category;
        if (!autoCategory) {
          if (value === "tvt" || value === "dahua") {
            autoCategory = "camera";
          }
        }
        return { ...prev, brand: value, category: autoCategory };
      }
      return prev;
    });
  };

  return (
    <div>
      <ul
        onClick={clickHandler}
        className="relative flex gap-8 transition-all duration-150"
      >
        <li
          data-type="category"
          data-value="camera"
          className={`relative flex gap-3 items-center text-sm cursor-pointer group ${
            query.category === "camera"
              ? "text-black border-b-2 border-black"
              : "text-gray-500 hover:text-black hover:border-b-2 hover:border-gray-400"
          }`}
        >
          دوربین مداربسته

          <ul className="absolute right-0 top-full hidden group-hover:block bg-white shadow-md p-3 rounded-lg min-w-[200px] transition-all duration-150 z-10">
            <li
              data-type="brand"
              data-value="tvt"
              className={`py-1 px-2 rounded-md cursor-pointer ${
                query.brand === "tvt"
                  ? "text-black font-medium bg-gray-100"
                  : "text-gray-500 hover:text-black hover:bg-gray-50"
              }`}
            >
              برند تی‌وی‌تی (TVT)
            </li>
            <li
              data-type="brand"
              data-value="dahua"
              className={`py-1 px-2 rounded-md cursor-pointer ${
                query.brand === "dahua"
                  ? "text-black font-medium bg-gray-100"
                  : "text-gray-500 hover:text-black hover:bg-gray-50"
              }`}
            >
              برند داهوا (Dahua)
            </li>
          </ul>
        </li>
        <li
          data-type="category"
          data-value="modem"
          className={`flex gap-3 items-center text-sm cursor-pointer ${
            query.category === "modem"
              ? "text-black border-b-2 border-black"
              : "text-gray-500 hover:text-black hover:border-b-2 hover:border-gray-400"
          }`}
        >
          تجهیزات دوربین مداربسته
        </li>
        <li
          data-type="category"
          data-value="network"
          className={`flex gap-3 items-center text-sm cursor-pointer ${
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

export default Menu;
