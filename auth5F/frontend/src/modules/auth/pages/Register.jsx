import  { useState } from 'react'
import useApi from '../../../Shared/useApi'
import { useAuthContext } from '../context/useAuthContext'
import { useNavigate } from 'react-router'

const Register = () => {
    const api = useApi()
   const [name,setName] =  useState("")
   const [email,setEmail] = useState("")
   const [password ,setPassword] = useState("")
 const authContext =   useAuthContext()
 console.log(authContext)
 const navigate = useNavigate()
   const handlesubmit =async(event)=>{
 event.preventDefault() 
 const res = await api.post('/authw/register',{
  name,
  email,
  password
 })
  console.log(res.data)
    authContext.setAccessToken(res.data.accessToken)
    authContext.setUser(res.data.data.user)
    navigate("/profile")
   }
  
  return (
    <main>
      <form className='flex-col gap-4' onSubmit={handlesubmit}>
        <input type="text"className='border p-2 rounded-sm'
        value = {name}
        onChange={(e)=>{
          setName(e.target.value)
          
        }}
        placeholder='Name'
        />
         <input type="email"className='border p-2 rounded-sm'
        value = {email}
        onChange={(e)=>{
          setEmail(e.target.value)
        }}
        placeholder='Email'
         autoComplete="username"
        />
         <input type="password"className='border p-2 rounded-sm'
        value = {password}
        onChange={(e)=>{
          setPassword(e.target.value)
        }}
        placeholder='Password'
         autoComplete="current-password"
        />
        <button type="submit" className='border p-2 bg-blue rounded-md'>Register</button>

      </form>
    </main>
  )
}

export default Register
