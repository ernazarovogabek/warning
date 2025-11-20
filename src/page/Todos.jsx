import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, Link } from 'react-router-dom'

const Todos = () => {
  const { id } = useParams() 
  const [todo, setTodo] = useState(null)

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/todos/${id}`)
      .then((res) => setTodo(res.data))
      .catch((err) => console.log(err, "Xatolik"))
  }, [id])

  if (!todo) {
    return <h1 className="text-center mt-10 text-xl">Loading...</h1>
  }

  return (
    <div className="container max-w-full bg-gray-700 p-4 py-10">
      <div className="max-w-[400px] mx-auto bg-white p-8 rounded-xl shadow-xl flex flex-col gap-6">

      
        <img 
          src="https://cdn-icons-png.flaticon.com/512/2919/2919592.png"
          alt="todo"
          className="w-[250px] h-[250px] object-cover rounded-lg shadow-lg"
        />

       
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">{todo.todo}</h1>
          
          <p className="text-gray-500">User ID: {todo.userId}</p>

          
        </div>

      </div>
    </div>
  )
}

export default Todos
