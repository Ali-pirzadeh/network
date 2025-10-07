import React from 'react'
import CardProductItem from '../component/product/CardProductItem'
import { useParams } from 'react-router-dom'

function ProductDetail() {
  const {id} = useParams()
  return (
    <div className="pt-5">
      <CardProductItem />
    </div>
  )
}

export default ProductDetail
