import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { TextField } from '@mui/material';
import axiosInstance from '../api/axiosinstace';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};



 

function Edit({open,handleClose,editTaskData,getAllTasks}) {
 const [taskDetails,setTaskDetails] = useState({
    title:"",
    description:"",
    dueDate:"",
    priority:"",
    status:"",
  })

  useEffect(()=>{
    if (editTaskData){
      setTaskDetails({
         title: editTaskData.title || "",
        
    description: editTaskData.description|| "",
    dueDate: editTaskData.dueDate|| "",
    priority: editTaskData.priority|| "",
    status: editTaskData.status||"",
      })
    }
  },[editTaskData])
 
  // save button
  const handleUpdateTask = async () => {
    const{title,description,dueDate,priority,status}= taskDetails;
    if(title&& description&& dueDate&& priority&&status){
      const response = await axiosInstance.put(`/tasks/${editTaskData.id}`,taskDetails)
      if (response?.status ===200){
        alert("Task updated");
        getAllTasks()
        handleClose()
      }
    }else{
      alert("please fill the form completely")
    }
  }
 
  return (
    <>
      <div>
    
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
        

            <TextField className='' label="Task Title"  
                   value={taskDetails.title}  onChange={(e)=> setTaskDetails({...taskDetails,title:e.target.value})}           variant='standard'/>
                              <textarea   value={taskDetails.description}   onChange={(e)=> setTaskDetails({...taskDetails,description:e.target.value})}   
                                className='my-3' name=""  id="" placeholder='Add Task Description' ></textarea>
                              <div className='mb-3'>
                             <label className='me-10' htmlFor="date"> Due Date </label>
           
                               <input   value={taskDetails.dueDate}   onChange={(e)=> setTaskDetails({...taskDetails,dueDate:e.target.value})}   className='my-1 form-control' id='date' type="date" placeholder='Due Date' />
                              </div>
                              <select  value={taskDetails.priority}  onChange={(e)=> setTaskDetails({...taskDetails,priority:e.target.value})}       name="" id="priority" defaultValue={""}>
                               <option value="" disabled>
               Select priority
             </option>
                               <option value="Low">Low</option>
                                 <option value="Medium">Medium</option>
                                   <option value="High">High</option>

                               
                              </select>

                                  <select value={taskDetails.status}  onChange={(e)=> setTaskDetails({...taskDetails,status:e.target.value})} className='mt-3'  name="" id="status" defaultValue={""}>
                    <option value="" disabled>
    Select status
  </option>
                    <option value="Pending">Pending</option>
                      <option value="Completed">Completed</option>
                        
                    
                   </select>
                              
                              <div className='d-flex justify-content-end mt-2'>
                              <button onClick={handleUpdateTask} style={{backgroundColor: "#051059"}} className='text-white ms-5  p-2 my-3 rounded'>save</button>
                              </div>
        </Box>
      </Modal>
    </div>
      
    </>
  )
}


export default Edit
