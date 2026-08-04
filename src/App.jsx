import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Layout from './component/layout'
import Home from './component/home'
import About from './component/about'
import Product from './component/product'
import Customers from './component/customers'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
//import './App.css'

function App() {
  const router = createBrowserRouter([{
      path: '/', element: <Layout />, children: [
      { path: '/', element: <Home /> },
      { path: '/home', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/product', element: <Product /> },
      { path: '/customers', element: <Customers /> }

    ]}]
  
  )


  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
