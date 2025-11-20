import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { Link } from "react-router-dom"


const HomePages = () => {

  const [data, setData] = useState([])

  useEffect(() => {
    axios
      .get('https://dummyjson.com/products')
      .then((res) => setData(res.data.products))
      .catch((error) => console.log(error, "Xatolik"))
  }, [])

  return (
    <div className="container max-w-full bg-gray-300 py-10">
      <div className="wrapper max-w-[1500px] grid mx-auto p-6">
        
         <div className="boxs grid  gap-6  grid-cols-1 sm:grid-cols-2 md:grid-cols-3  lg:grid-cols-5 ">   
                           
                        
                        
          {data.map((getData) => {
            return (
                <Link to={`/products/${getData.id}`} className="block">
                <div 
                
                className="bg-white shadow-lg rounded-lg overflow-hidden hover:-translate-y-[15px] transform transition-all duration-300 cursor-pointer"
                >
                <img 
                  className='w-[200] h-[200px] object-cover' 
                  src={getData.images[0]} 
                  alt={getData.title} 
                />
                
                <div className="p-4">
                  <h2 className='font-semibold text-lg text-center'>{getData.title.slice(0,20)}</h2>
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

export default HomePages