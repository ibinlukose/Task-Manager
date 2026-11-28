
import React, { useEffect, useState } from 'react'
import Edit from '../Components/Edit'


 import axiosInstance from '../api/axiosinstace'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { Link } from 'react-router-dom';







function View() {
 const [open,setOpen] = useState(false)
 const [allTasks,setAllTasks]  = useState([])

 const [editTaskData,setEditTaskData]=useState({})

 const [searchKey,setSearchKey]= useState("")

 const handleOpen = (task)=> {
  setEditTaskData(task)
  setOpen(true)
 }
 
 const handleClose =()=> setOpen(false)

useEffect(()=>{
  getAllTasks()
},[])

const getAllTasks = async()=>{
  
   const response = await axiosInstance.get('/tasks');
  console.log("data from server:",response);
  
  if (response?.status === 200){
    setAllTasks(response.data)
  }
}
 //delete
 const deleteTask = async (id) => {
  if (window.confirm("Are you sure you want to delete this task?")) {
    const response = await axiosInstance.delete(`/tasks/${id}`);
    if (response?.status === 200) {
      getAllTasks();
    }
  }
};


  return (
    <div>

      <div className='container d-flex justify-content-between align-items-center my-5'>
        <div></div>
        <h1>All Tasks</h1> 
                      <Link to={'/chart'} style={{backgroundColor: "#051059"}} className='text-white  text-decoration-none p-1   rounded'>View Chart</Link>

      </div>


      <div className='text-center'>
        <input onChange={(e)=> setSearchKey(e.target.value)} type="text" name="" id="" className='px-5' placeholder='search tasks' />
      </div>
      <div className='row my-5'>


       {allTasks.length > 0 ? (
  allTasks
  .filter((task)=> task.title.toLowerCase().includes(searchKey.toLowerCase()))
    
  .map((task) => (
    <div key={task?.id} className="col-lg-3 shadow m-5 p-5">
      <p>{task.title}</p>
      <p>{task.description}</p>
      <p>Due Date: {task.dueDate}</p>
      <p>Priority: {task.priority}</p>
      <p>Status:{task.status}</p>
      <button  style={{backgroundColor: "#051059"}} className='text-white   p-1   rounded' onClick={()=> handleOpen(task)}>Edit</button>
      <button  style={{backgroundColor: "#750509"}} className='ms-2  text-white   p-1   rounded' onClick={()=> deleteTask(task?.id)} >delete</button>
    </div>
  ))
) : (
  <p>No tasks found.</p>
)}

      </div>
      <Edit  open ={open} handleClose={handleClose} editTaskData={editTaskData} getAllTasks ={getAllTasks} />
    </div>
  )
}

export default View
