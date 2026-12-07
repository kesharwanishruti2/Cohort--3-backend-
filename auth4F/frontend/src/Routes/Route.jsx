
import Profile from "../pages/Profile.jsx"
import Register from "../pages/Register.jsx"
import { RouterProvider, createBrowserRouter } from 'react-router'
const Route = () => {


 const   router = createBrowserRouter([
     {
        path: "/register",
        element: <Register />
    },
    {
        path: "/profile",
        element: <Profile />
    }
 ])
  
   return <RouterProvider router={router} />;
}

export default Route
