
import useAuthContext from '../hooks/useAuthContext'
import axios from "axios"

export const useApi = () => {

const authContext = useAuthContext()
 const api = axios.create({
    baseURL:"/api",
    withCredentials: true
})
api.interceptors.request.use(config =>{
    config.headers.Authorization = `Bearer ${authContext.accessToken}`
    return config
})
api.interceptors.response.use(response=>response,
  async (error)=>{
    if(error.response && error.response.status === 401){
      const res = await axios.post("/api/authw/refresh")
    authContext.setAccessToken(res.data.data.accessToken)
    error.config.headers.Authorization = `Bearer${res.data.data.acessToken}`
    return axios(error.config)

    }
       return Promise.reject(error)
  }
)

  return api 
}

export default useApi
