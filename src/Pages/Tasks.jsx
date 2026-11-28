import { TextField } from '@mui/material'
import React, { useState } from 'react'
import { saveTaskapi } from '../service/apiService'
import { useNavigate } from 'react-router-dom'
import axiosInstance from '../api/axiosinstace'



function Tasks() {
  const navigate = useNavigate()

  const [taskDetails,setTaskDetails] = useState({
    title:"",
    description:"",
    dueDate:"",
    priority:"",
    status:"",
  })

  // add button
  const handleSaveTask = async ()=>{
    const {title,description,dueDate,priority,status} =taskDetails
    if (title&& description&&dueDate&&priority&&status){
      const response = await axiosInstance.post('/tasks', taskDetails)
      if(response.status ===201){
        alert("Task  added successfully")
        navigate('/view')
      }
    }else{
      alert("please fill the form completely")
    }
  }
  
  return (
    <div className='container my-5'>
        <div className='row'>
            <div className='col-lg-3'></div>
              <div className='col-lg-6'>
                <div className='text-center align-items-center'>
                   <h3 className='fw-bold'>Add Tasks</h3>
                   <div className='my-5 mx-5 p-5 row shadow'>

                  

                   <TextField className='' label="Task Title" value={taskDetails.title} 
                   onChange={(e)=> setTaskDetails({...taskDetails,title:e.target.value})}  variant='standard'/>
                   <textarea value={taskDetails.description}
                    onChange={(e)=> setTaskDetails({...taskDetails,description:e.target.value})} className='my-3' name=""  id="" placeholder='Add Task Description' ></textarea>
                   <div className='mb-3'>
                  <label className='me-10' htmlFor="date"> Due Date </label>

                    <input value={taskDetails.dueDate} onChange={(e)=> setTaskDetails({...taskDetails,dueDate:e.target.value})} className='my-1 form-control' id='date' type="date" placeholder='Due Date' />
                   </div>
                   <select value={taskDetails.priority} onChange={(e)=> setTaskDetails({...taskDetails,priority:e.target.value})} name="" id="priority" defaultValue={""}>
                    <option value="" disabled>
    Select priority
  </option>
                    <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    
                   </select>

                   <select value={taskDetails.status} onChange={(e)=> setTaskDetails({...taskDetails,status:e.target.value})} className='mt-3'  name="" id="status" defaultValue={""}>
                    <option value="" disabled>
    Select status
  </option>
                    <option value="Pending">Pending</option>
                      <option value="Completed">Completed</option>
                        
                    
                   </select>
                     <div className='ms-5 mt-3'>
                        <button onClick={handleSaveTask} style={{backgroundColor: "#051059"}} className='text-white ms-5  p-2 my-3 rounded'>ADD</button>
                     </div>
                      </div>
 

                </div>
              </div>
                <div className='col-lg-3'></div>

        </div>
    
    </div>
  )
}

export default Tasks
