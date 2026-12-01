import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
      <div style={{height:'90vh'}} className='d-flex justify-content-center align-items-center flex-column'>
      <img className='w-25' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWS6h19h9pUPJkFmyv8PlamDD7tVhxNAKD9L1pR2_cJg&s=10" alt=" page not found" />
      <h1 className='my-5' >WE ARE SORRY, LOOK LIKE YOU ARE LOST</h1>
      <Link to={'/'} style={{ backgroundColor: "#051059" }}  className='btn  text-white' >BACK TO HOME </Link>
    </div>
  )
}

export default Pnf
