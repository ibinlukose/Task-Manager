import axiosService from "../api/axiosService.JS";

//save 
export const saveTaskapi = async (taskDetails) => {
  return await axiosService("POST", "/tasks", taskDetails);
};

export const getAllTaskApi = async()=>{
    return await axiosService("GET","/tasks",{})
};

// export const deleteTaskApi = async (id) => {
//   return await axiosService("DELETE", `/tasks/${id}`, {});
// };