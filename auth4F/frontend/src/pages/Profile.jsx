import useApi from '../Share/useApi.jsx'

import useAuthContext from '../hooks/useAuthContext'


const Profile = () => {

  const authContext = useAuthContext()
    const api = useApi()
  return (
    <div>
      <h1>Profile</h1>
      <p>Name:{authContext.user?.name}</p>
      <p>Email:{authContext.user?.email}</p>
    </div>
  )
}

export default Profile
