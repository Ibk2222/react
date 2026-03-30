
import {Link, Outlet} from 'react-router-dom'

const Dashboard =()=>{

  return(
    <div>
      <h1>Dashboard</h1>
      <ul>
      <Link to="profile"><li>Profile</li></Link>
      <Link to="settings"><li>Settings</li></Link>
      </ul>
      <Outlet/>

    </div>
  )
}
export default Dashboard;