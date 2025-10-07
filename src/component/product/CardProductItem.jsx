import React from 'react'
import { Link } from 'react-router-dom'

function CardProductItem() {
  return (
    <div className="grid grid-cols-12 gap-4 bg-white rounded-xl shadow p-5">
      <div className='col-span-2 flex justify-center items-center'>
        <img src="#" alt='photo' className="w-32 h-32 object-cover rounded-lg"/>
      </div>
      <div className='grid-span-10'>
            <h2>عنوان</h2>
            <p>دیسکریپشن</p>
            <div className="flex justify-between items-center">
                <p>قیمت</p>
                <Link>
                    <p>بازگشت</p>
                </Link>
        </div>
      </div>
    </div>
  )
}

export default CardProductItem
