import axios from "axios";

const axiosInstance = axios.create({
    baseURL:"https://task-manager-server-s83d.onrender.com",
    timeout:10000
})

//error handling

axiosInstance.interceptors.response.use(
    (response)=>{
        console.log("api response received");
        return response

        
    },
    (error)=>{
        if(error.response){
            const status =error.response.status
            if(status===401){
                console.log("unauthorised access");
                
            }else if(status===404){
                console.log("api or resouce not found");
                
            }else if(status===500){
                console.log("server error");
        }else {
            console.log("http error",status);
          
        }
    }else if(error.request){
        console.log("No response from server");
        

    }else{
        console.log("Error:",error.message);
        
    }
    return Promise.reject(error)
}
)

export default axiosInstance