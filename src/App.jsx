import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Navbar from '../src/components/Navbar'
import Footer from '../src/components/Footer'
import Home  from '../src/pages/Home'
import AboutUs  from '../src/pages/AboutUs'
import IndianMarbel from './pages/IndianMarbel'
import Granite from './pages/Granite'
import ItalianMarbel from './pages/ItalianMarbel'
import KalingaStonePage from './pages/KalingaStone'
import MotoStone from './pages/MotoStone'
import Onix from './pages/Onix'
import Contact from './pages/Contact'
const App = () => {
  const  router = createBrowserRouter([
    {
      path : '/',
      element: 
      <div>
        <Navbar/>
        <Home/>
        <Footer/>
      </div>
    },
    {
      path : '/about',
      element: 
      <div>
        <Navbar/>
        <AboutUs/>
        <Footer/>
      </div>
    },
    {
      path : '/indian',
      element: 
      <div>
        <Navbar/>
        <IndianMarbel/>
        <Footer/>
      </div>
    },
    {
      path : '/granite',
      element: 
      <div>
        <Navbar/>
        <Granite/>
        <Footer/>
      </div>
    },
    {
      path : '/italian-marble',
      element: 
      <div>
        <Navbar/>
        <ItalianMarbel/>
        <Footer/>
      </div>
    },
    {
      path : '/kalingastone',
      element: 
      <div>
        <Navbar/>
        <KalingaStonePage/>
        <Footer/>
      </div>
    },
    {
      path : '/motto',
      element: 
      <div>
        <Navbar/>
        <MotoStone/>
        <Footer/>
      </div>
    },
    {
      path : '/onyx',
      element: 
      <div>
        <Navbar/>
        <Onix/>
        <Footer/>
      </div>
    },
    {
      path : '/contact',
      element: 
      <div>
        <Navbar/>
        <Contact/>
        <Footer/>
      </div>
    },
  ])
  return (
    <RouterProvider router={router}/>
  )
}

export default App