import React from 'react'
import {RouterProvider} from "react-router"
import router from "./auth.route.jsx"
import { AuthProvider } from '../modules/auth/context/useAuthContext'
const App = () => {
  return (
  <AuthProvider>
      <RouterProvider router={router}/>
  </AuthProvider>
  )
}

export default App
