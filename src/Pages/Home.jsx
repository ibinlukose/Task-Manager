import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axiosInstance from '../api/axiosinstace';

function Home() {
 const [pendingTasks, setPendingTasks] = useState([]);

useEffect(() => {
  fetchPendingTasks();
}, []);

const fetchPendingTasks = async () => {
  const response = await axiosInstance.get('/tasks');
  if (response?.status === 200) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const twoDaysLater = new Date(today);
    twoDaysLater.setDate(today.getDate() + 2);

    const dueSoon = response.data.filter((task) => {
      if (!task.dueDate || task.status !== "Pending") return false;
      const taskDate = new Date(task.dueDate);
      taskDate.setHours(0, 0, 0, 0);
      return taskDate >= today && taskDate <= twoDaysLater;
    });

    setPendingTasks(dueSoon);
  }
};

  return (

   

     <div>
      {pendingTasks.length > 0 && (
  <div style={{ backgroundColor: "#6476ec" }} className="w-100  text-white py-2 fw-bold shadow-sm">
    <marquee behavior="scroll" direction="left">
      Reminder: Pending Tasks Due Soon —{" "}
      {pendingTasks.map((t) => `${t.title} (${t.dueDate})`).join(", ")}
    </marquee>
  </div>
)}

      {/*Landing*/}
      <div style={{ height: '100vh', background: "url('/homepage.jpg')", backgroundSize: "cover", backgroundAttachment: "fixed", backgroundRepeat:"no-repeat" }} className='d-flex justify-content-center align-items-center' >
       <div className='row'>
        <div className='col-lg-10'>
           <div style={{ backgroundColor: "transparent",imageRendering:"high-quality" }} className=' text-center ms-2 rounded p-5 w-75 text-light'>
          <h1>Master Your Day, Simplify Your Life. Seamless Task Management for the Modern Workflow.</h1>
          <Link to={'/tasks'} style={{ backgroundColor: "#051059" }} className='btn text-light' >Add Tasks</Link>
        </div>
        </div>
        <div className='col-lg-2'></div>
       </div>

      </div>
      
    
     
     

    </div>
  )
}

export default Home
