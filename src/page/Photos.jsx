import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

const Photos = () => {
  const { id } = useParams()
  const [user, setUser] = useState(null)

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/users/${id}`) 
      .then((res) => setUser(res.data))
      .catch((err) => console.log(err, "Xatolik"))
  }, [id])

  if (!user) return <h1 className="text-center mt-10 text-xl">Loading...</h1>

  return (
    <div className="container max-w-full bg-gray-200 p-4 py-10">
      <div className="max-w-[600px] mx-auto bg-white p-6 rounded-xl shadow-xl text-center">
        <h1 className="text-3xl font-bold mb-6">{user.firstName} {user.lastName}</h1>
        <p className="text-lg mb-4">Username: {user.username}</p>
        <p className="text-lg mb-4">Email: {user.email}</p>
        <p className="text-lg mb-4">Phone: {user.phone}</p>
        <p className="text-sm text-gray-500 mb-4">User ID: {user.id}</p>

       
      </div>
    </div>
  )
}

export default Photos
