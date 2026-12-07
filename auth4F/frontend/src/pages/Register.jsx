import  { useState } from 'react'
import { useNavigate } from "react-router"
import UseAuthContext from '../hooks/useAuthContext'
import useApi from '../Share/useApi'
const Register = () => {
  const api = useApi()
    const authContext = UseAuthContext()
 const [name,setName] = useState("")
 const [email,setEmail] = useState("")
 const [password,setPassword] = useState("")
 const navigate = useNavigate()
  const handleSubmit=async(e)=>{
e.preventDefault()
const res = await api.post("/authw/register",{
    name,
    email,
    password
})
  console.log(res.data)
  authContext.setAccessToken(res.data.accesToken)
   authContext.setUser(res.data.data.user)
    navigate("/profile")
  }

  return (
   <form
                className='flex-col gap-4'
                onSubmit={handleSubmit}>
                <input type="text"
                    className='border p-2 rounded-sm'
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder='Name'
                />
                <input type="email"
                    className='border p-2 rounded-sm'
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder='Email'
                />
                <input type="password"
                    className='border p-2 rounded-sm'
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder='Password'
                />
                <button type="submit" className='border p-2 bg-blue-200 rounded-sm'>Register</button>
            </form>
  )
}

export default Register
