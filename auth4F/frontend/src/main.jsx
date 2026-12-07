
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Route from './Routes/Route.jsx'
import AuthProvider from "../src/context/AuthProvider.jsx"
createRoot(document.getElementById('root')).render(
<AuthProvider>
   <Route> <App /></Route>
</AuthProvider>
   
  
)
