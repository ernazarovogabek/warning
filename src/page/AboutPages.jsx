import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { Link } from "react-router-dom"

const AboutPages = () => {
  const [data, setData] = useState([])

  useEffect(() => {
    axios
      .get('https://dummyjson.com/recipes')
      .then((res) => {
        setData(res.data.recipes)  
      })
      .catch((error) => console.log(error, "Xatolik"))
  }, [])

  return (
    <div className="container max-w-full bg-gray-300 py-10">
      <div className="wrapper max-w-[1500px] grid mx-auto p-6">
        <div className="boxs grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  lg:grid-cols-5 gap-6">
          {data.map((getData) => {
            return (
              <Link key={getData.id} to={`/recipes/${getData.id}`} className="block">
                <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:-translate-y-[15px] transform transition-all duration-300 cursor-pointer">
                  <img 
                    className='w-[100%] p-2 h-[300px] object-cover' 
                    src={getData.image} 
                    alt={getData.name} 
                  />
                  <div className="p-4">
                    <h2 className='font-semibold text-lg text-center'>{getData.name}</h2>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default AboutPages
