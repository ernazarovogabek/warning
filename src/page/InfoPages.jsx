import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const InfoPages = () => {
  const [users, setUsers] = useState([])

  useEffect(() => {
    axios
      .get('https://dummyjson.com/users') 
      .then((res) => setUsers(res.data.users))
      .catch((error) => console.log(error, "Xatolik"))
  }, [])

  return (
    <div className="container max-w-full bg-gray-300 py-10">
      <div className="max-w-[1500px] mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {users.map((user) => (
          <Link key={user.id} to={`/users/${user.id}`}>
            <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:-translate-y-[15px] transform transition-all duration-300 cursor-pointer">
              
              <img
                src={user.image} 
                alt={user.username}
                className="w-full h-[200px] object-cover"
              />

              <div className="p-4">
                <h2 className="font-semibold text-lg text-center mb-2">
                  {user.username}
                </h2>
                <p className="text-center text-sm">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-center text-sm text-gray-500">
                  {user.email}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default InfoPages