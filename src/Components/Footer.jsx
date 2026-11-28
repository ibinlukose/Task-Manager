import React from 'react'
import { MdEmail } from "react-icons/md";
import { FaInstagram, FaPhone, FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";

function Footer() {
  return (
     <div style={{backgroundColor: "#2f47e7",height:'300px'}}  className='container-fluid text-light p-5'>
      <div className="row">
        <div  className="col-lg-4">
          <h4>Task Manager</h4>
          <p style={{textAlign:"justify"}}>Stay organized from morning to night and make steady progress on what counts. Task Manager brings your daily tasks, priorities, and reminders together in one clean space built for everyday life.</p>
        </div>
        <div className="col-lg-4"></div>
        <div className="col-lg-4">
          <h4>contact us </h4>
          <p ><MdEmail />taskmanger@gmail.com</p>
          <p><FaPhone className='me-3' />888888888</p>
          
          <div>
            <FaFacebook className='me-3' />
            <FaInstagram/>
            <FaTwitter className='mx-3' />
          </div>
        </div>
      </div>
   
    </div>
  )
}

export default Footer
