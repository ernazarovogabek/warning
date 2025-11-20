import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

const Products = () => {
  const { id } = useParams()
  const [data, setData] = useState(null)

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/${id}`)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err))
  }, [id])

  if (!data) return <h1 className="text-center mt-10 text-xl">Loading...</h1>

  return (
    <div className="container max-w-full bg-gray-700 p-4 py-10">

      <div className="max-w-[400px] mx-auto bg-white p-8 rounded-xl shadow-xl flex flex-col gap-6">

       
        <img 
          src={data.images[0]} 
          alt={data.title} 
          className="w-full h-[280px] object-cover rounded-lg shadow-lg"
        />

        


        <div className="mt-4 text-center">
          <h1 className="text-3xl font-bold mb-4">{data.title}</h1>

          <p className="text-gray-600 text-lg mb-4">{data.description}</p>

          <h2 className="text-3xl font-bold text-red-600 mb-6">
            ${data.price}
          </h2>

          
        </div>

      </div>

    </div>
  )
}

export default Products
