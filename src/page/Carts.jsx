import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

const Carts = () => {
  const { id } = useParams()
  const [cart, setCart] = useState(null)

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/carts/${id}`)
      .then((res) => setCart(res.data))
      .catch((err) => console.log(err, "Xatolik"))
  }, [id])

  if (!cart) return <h1 className="text-center mt-10 text-xl">Loading...</h1>

  return (
    <div className="container max-w-full bg-gray-200 py-10">
      <div className="max-w-[800px] mx-auto bg-white p-6 rounded-xl shadow-xl">
        <h1 className="text-3xl font-bold mb-6 text-center">Cart ID: {cart.id}</h1>
        <p className="text-lg mb-4 text-center">Total Products: {cart.products.length}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cart.products.map((product) => (
            <div
              key={product.id}
              className="bg-gray-100 p-4 rounded-lg shadow hover:shadow-md transition"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
              <h2 className="font-semibold text-lg">{product.title}</h2>
              <p>Quantity: {product.quantity}</p>
              <p className="text-red-600 font-bold">${product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Carts