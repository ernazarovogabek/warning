import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { Link } from "react-router-dom"

const ContactPages = () => {
  const [data, setData] = useState([])

  useEffect(() => {
    axios
      .get('https://dummyjson.com/todos')
      .then((res) => setData(res.data.todos))
      .catch((error) => console.log(error, "Xatolik"))
  }, [])

  return (
    <div className="container max-w-full bg-gray-300 py-10">
      <div className="wrapper max-w-[1500px] grid mx-auto p-6">
        <div className="boxs grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

          {data.map((todo) => (
            <Link key={todo.id} to={`/todos/${todo.id}`} className="block">
              <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:-translate-y-[10px] transition-all duration-300 cursor-pointer">
                
                <img 
                  className="w-[80] p-2 h-[200px] text-center object-cover"
                  src="https://cdn-icons-png.flaticon.com/512/2919/2919592.png"
                  alt="todo"
                />

                <div className="p-4">
                  <h2 className="font-semibold text-lg text-center">
                     {todo.todo.length > 20 ? todo.todo.slice(0, 20) + "..." : todo.todo}
                  </h2>

                 
                </div>
              </div>
            </Link>
          ))}

        </div>
      </div>
    </div>
  )
}

export default ContactPages
