import axios from "axios"
import { useAuthContext } from "../modules/auth/context/useAuthContext"
export default function useApi(){
   const authContext = useAuthContext()
   const api = axios.create({
    baseURL:"http://localhost:5173/api",
    withCredentials:true
   })
api.interceptors.request.use(config =>{
config.headers.Authorization = `Bearer ${authContext.accessToken}`
return config
})





api.interceptors.response.use(response => response,
        async (error) => {
            if (error.response && error.response.status === 401){
      const reso = await axios.post('/api/authw/refresh')
      authContext.setAccessToken(reso.data.accessToken)
     error.config.headers.Authorization = `Bearer ${reso.data.accessToken}`
      return  axios(error.config)
   }
 
   
})
return api
}