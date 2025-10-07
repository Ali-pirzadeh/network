import React, { useEffect, useState } from "react";
import { useProducts } from "../component/context/ContextProvider";
import CardProduct from "../component/product/CardProduct";
import Menu from "../component/navbar/Menu";
import CardAddProduct from "../component/product/CardAddProduct";
import { useSearchParams } from "react-router-dom";
import {
  filterBrand,
  filterProduct,
  getInitialQuery,
  searchProduct,
} from "../helper/helper";
import SearchBox from "../component/searchBox/SearchBox";

function Product() {
  const { products } = useProducts();
  const [disPlay, setDisplay] = useState([]);
  const [show, setShow] = useState(false);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    brand: "",
    category: "",
  });
  const [query, setQuery] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    setDisplay(products);
    console.log("disPlay", disPlay);
    setQuery(getInitialQuery(searchParams));
  }, [products]);

  useEffect(() => {
    setSearchParams(query);
    setSearch(query.search || "");
    let finalProduct = searchProduct(products, query.search);
    finalProduct = filterProduct(finalProduct, query.category);
    finalProduct = filterBrand(finalProduct, query.brand);
    console.log("query:", query);
    console.log("finalProduct:", finalProduct);
    setDisplay(finalProduct);
  }, [query]);

  
  const changeHandeler = (event) => {
    setForm({ ...form, [event.target.name]: [event.target.value] });
  };

  const closeHandeler = () => {
    setShow(false);
  };

  const addHandeler = (event) => {
    event.preventDefault();
    if (!form.name || !form.description || !form.price || !form.image) return;
    console.log("addProduct");
  };

  return (
    <div className="relative">
      <div className="flex justify-between items-center bg-white shadow p-5">
        <Menu query={query} setQuery={setQuery} />
        <div className="w-[50%]">
          <SearchBox
            search={search}
            setSearch={setSearch}
            query={query}
            setQuery={setQuery}
          />
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4 transition-all pt-10 pb-10">
        {disPlay.map((product) => (
          <CardProduct key={product.id} data={product} />
        ))}
        <CardAddProduct onClick={() => setShow(true)} />
      </div>
      <div
        className={`fixed right-0 top-0 h-full w-[400px] bg-white shadow-2xl border-l border-gray-200 z-50 transform transition-transform duration-300 ${
          show ? "translate-x-0" : " translate-x-full"
        }`}
      >
        <div>
          <button
            onClick={closeHandeler}
            className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-2xl"
          >
            ✖
          </button>
          <div className="flex flex-col items-center justify-start h-full pt-16 px-6">
            <h3 className="text-xl font-semibold text-gray-700 mb-6 border-b-2 border-blue-500 pb-2 w-full text-center">
              اضافه کردن محصول
            </h3>

            <form
              onChange={changeHandeler}
              onSubmit={addHandeler}
              className="w-full flex flex-col gap-4"
            >
              <div className="flex flex-col">
                <label htmlFor="name" className="text-gray-600 text-sm mb-1">
                  نام محصول
                </label>
                <input
                  name="name"
                  type="text"
                  id="name"
                  placeholder="نام محصول را وارد کنید"
                  className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="description"
                  className="text-gray-600 text-sm mb-1"
                >
                  توضیحات
                </label>
                <input
                  name="description"
                  type="text"
                  id="description"
                  placeholder="توضیحات محصول"
                  className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="price" className="text-gray-600 text-sm mb-1">
                  قیمت
                </label>
                <input
                  name="price"
                  type="text"
                  id="price"
                  placeholder="قیمت محصول"
                  className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="image" className="text-gray-600 text-sm mb-1">
                  عکس
                </label>
                <input
                  name="image"
                  type="file"
                  id="image"
                  className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div className="flex flex-col">
                <label
                  htmlFor="category"
                  className="text-gray-600 text-sm mb-1"
                >
                  دسته‌بندی
                </label>
                <select
                  name="category"
                  id="category"
                  className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="">انتخاب دسته‌بندی</option>
                  <option value="camera">دوربین</option>
                  <option value="network">شبکه</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label htmlFor="brand" className="text-gray-600 text-sm mb-1">
                  برند
                </label>
                <select
                  name="brand"
                  id="brand"
                  className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="">انتخاب برند</option>
                  <option value="TVT">TVT</option>
                  <option value="Dahua">Dahua</option>
                </select>
              </div>

              <button
                type="submit"
                className="mt-4 bg-blue-500 text-white rounded-lg py-2 hover:bg-blue-600 transition-colors"
              >
                افزودن محصول
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product;
