import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

const Recipes = () => {
  const { id } = useParams()
  const [data, setData] = useState(null)

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/recipes/${id}`)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err, "Xatolik"))
  }, [id])

  if (!data) return <h1 className="text-center mt-10 text-xl">Loading...</h1>

  return (
    <div className="container max-w-full bg-gray-700 p-4 py-10">
      <div className="max-w-[400px] mx-auto bg-white p-6 rounded-xl shadow-xl flex flex-col gap-6">

        
        <img 
          src={data.image} 
          alt={data.name} 
          className="w-full h-[300px] object-cover rounded-lg shadow-lg"
        />

        
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">{data.name}</h1>
          <p className="text-gray-600 text-lg mb-4">{data.description}</p>

         
          {data.ingredients && (
            <div className="text-left mb-4">
              <h2 className="text-xl font-semibold mb-2">Ingredients:</h2>
              <ul className="list-disc list-inside">
                {data.ingredients.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          
          <div className="text-left text-gray-700">
            <p>Preparation time: {data.preparationTime || 'N/A'} min</p>
            <p>Servings: {data.servings || 'N/A'}</p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Recipes
