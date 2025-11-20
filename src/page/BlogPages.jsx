import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const BlogPages = () => {
  const [data, setData] = useState([])

  useEffect(() => {
    axios
      .get('https://dummyjson.com/carts')
      .then((res) => setData(res.data.carts))
      .catch((error) => console.log(error, "Xatolik"))
  }, [])

  return (
    <div className="container max-w-full bg-gray-300 py-10">
      <div className="max-w-[1500px] mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {data.map((cart) => {
          const firstProductImage =
            cart.products[0]?.thumbnail ||
            'https://cdn-icons-png.flaticon.com/512/2919/2919592.png'

          return (
            <Link key={cart.id} to={`/carts/${cart.id}`} className="block">
              <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:-translate-y-[10px] transition-all duration-300 cursor-pointer">
                <img
                  className="w-full h-[200px] object-cover p-2"
                  src={firstProductImage}
                  alt={`Cart ${cart.id}`}
                />
                <div className="p-4">
                  <h2 className="font-semibold text-lg text-center">
                    Cart ID: {cart.id}
                  </h2>
                  <p className="text-center mt-2 text-sm">
                    Products: {cart.products.length}
                  </p>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default BlogPages