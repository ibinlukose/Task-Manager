import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import View from './Pages/View'
import Tasks from './Pages/Tasks'
import Chart from './Pages/Chart'
import Pnf from './Pages/Pnf'



function App() {
  

  return (
    <>
    <Header/>

    <Routes>
      <Route path='/' element={<Home/>} />
       <Route path='/view' element={<View/>} />
      <Route path='/tasks' element={<Tasks/>} />
      <Route path='/chart' element={<Chart/>} />
       <Route path='/*' element={<Pnf/>} />
      
    </Routes>
   
       <Footer/>      
    </>
  )
}

export default App
