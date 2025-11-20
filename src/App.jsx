import React from 'react'
import { Route, Router ,Routes } from 'react-router-dom'
import HomePages from './page/HomePages'
import AboutPages from './page/AboutPages'
import ContactPages from './page/ContactPages'
import BlogPages from './page/BlogPages'
import InfoPages from './page/InfoPages'
import Layout from './components/Layout'


import Products from './page/Products'
import Recipes from './page/Recipes'
import Todos from './page/Todos'
import Carts from './page/Carts'
import Photos from './page/Photos'


const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route path='/' element={<HomePages/>} />
          <Route path='/about' element={<AboutPages/>} />
          <Route path='/contact' element={<ContactPages/>} />
          <Route path='/blog' element={<BlogPages/>} />
          <Route path='/info' element={<InfoPages/>} />

           <Route path="/products/:id" element={<Products />} />
           <Route path='/recipes/:id' element={<Recipes/>} />
           <Route path='/todos/:id' element={<Todos/>} />
           <Route path='/carts/:id' element={<Carts/>} />
           <Route path='/users/:id' element={<Photos/>} />
        </Route>
      </Routes>




    </div>
  )
}

export default App