import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './componet/Home/Home'
import Nav from './componet/Nav/Nav'
import Footer from './componet/Footer/Footer'
import About from './componet/About/About'
import Contact from './componet/Contact/Contact'
import Profile from './componet/Profile/Profile'
import Layout from './componet/Layout/Layout'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'


const router = createBrowserRouter([
  {
    path:'/',
    element:<Layout/>,children:[
      {
        index:true,
        element:<Home/>
      },
      {
        path:'/about',
        element:<About/>
      },
      {
        path:'/contact',
        element:<Contact/>
      },
      {
        path:'/profile',
        element:<Profile/>
      }

    ]

  }
])
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <RouterProvider router={router}>
      <Layout/>
    </RouterProvider>
    </>
  )
}

export default App
