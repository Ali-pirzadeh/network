import React from 'react'
import CardProductItem from '../component/product/CardProductItem'
import { useParams } from 'react-router-dom'
import { useProductDetails } from '../component/context/ContextProvider'

function ProductDetail() {
  const {id} = useParams()
  const products = useProductDetails(id)

   if (!products) {
    console.log("❌ محصول پیدا نشد یا هنوز لود نشده");
    return <p className="p-10 text-center text-gray-500">در حال بارگذاری...</p>;
  }
  return (
    <div className="pt-5">
      <CardProductItem data={products}/>
    </div>
  )
}

export default ProductDetail
