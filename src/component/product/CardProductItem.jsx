import React from "react";
import { Link } from "react-router-dom";

function CardProductItem({ data }) {
  if (!data) return null;

  const { price, description, image, title } = data;

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="flex flex-col md:flex-row items-center gap-6 p-6">
        <div className="w-40 h-40 flex justify-center items-center bg-gray-100 rounded-xl overflow-hidden">
          <img
            src={image || "/placeholder.jpg"}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 text-right space-y-3">
          <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
          <p className="text-gray-600 leading-relaxed">{description}</p>

          <div className="flex justify-between items-center mt-4">
            <p className="text-lg font-bold text-green-600">
              {price?.toLocaleString()} تومان
            </p>
            <Link
              to="/"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              بازگشت
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardProductItem;
