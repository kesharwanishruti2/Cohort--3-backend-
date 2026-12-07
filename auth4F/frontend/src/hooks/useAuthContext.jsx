import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthProvider'

const useAuthContext = () => {
  const context = useContext(AuthContext)
  if(!context){
    throw new Error("Must be used with in AuthProvider")
  }
  return context
}

export default useAuthContext
