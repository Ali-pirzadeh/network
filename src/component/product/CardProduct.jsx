import React from "react";
import { IoEyeSharp } from "react-icons/io5";
import { Link } from "react-router-dom";

function CardProduct({ data }) {
  const { id, title, image, price, description } = data;

  return (
    <div className="justify-center items-center text-center bg-white shadow-2xl rounded-xl  ">
      <div className="items-center py-5 flex justify-center">
        <img
          src={image}
          alt={title}
          className="object-fit size-25 rounded-2xl "
        />
      </div>
      <div className="py-5">
        <h2 className="font-bold">{title} </h2>
      </div>
      <div className="py-5">
        <p>{description}</p>
      </div>
      <div className="flex justify-between px-4 py-5 items-center">
        <div className=" shadow p-2 cursor-pointer">
          <Link to={`/product/${id}`}>
            <IoEyeSharp />
          </Link>
        </div>
        <p>{price}</p>
      </div>
    </div>
  );
}

export default CardProduct;
