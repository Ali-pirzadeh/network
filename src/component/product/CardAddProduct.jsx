import React from 'react'

function CardAddProduct({ onClick }) {
  return (
    <div
      onClick={onClick}
      className="border-white shadow rounded-2xl flex items-center justify-center bg-white cursor-pointer"
    >
      <div className="text-center">
        <p className="text-2xl font-bold">+</p>
        <p>
          اضافه کردن <br /> محصول
        </p>
      </div>
    </div>
  );
}

export default CardAddProduct