import React, { useContext } from 'react'
import{
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
  Navigate,
}from "react-router-dom"
import Login from './pages/auth/Login'
import SignUp from './pages/auth/SignUp'
import UserDashboard from './pages/User/UserDashboard'
import Mytasks from './pages/User/Mytasks'
import ViewTaskDetails from './pages/User/ViewTaskDetails'
import Dashboard from './pages/Admin/Dashboard'
import Privateroute from './routes/Privateroute'
import UserProvider, { UserContext } from './context/userContent'
import CreateTask from './pages/Admin/Createtask'
import { Toaster } from 'react-hot-toast'
import ManageTask from './pages/Admin/ManageTask'
import ManageUser from './pages/Admin/ManageUser'


const App = () => {
  return (
    <UserProvider>
    <div >
      <Router>
        <Routes>
          <Route  path="/Login" element={<Login /> }/>
          <Route  path="/SignUp" element={<SignUp />}/>

          {/*Admin route*/}
          <Route element={<Privateroute allowedRoles={["admin"]}/>}>
            <Route path="/Admin/Dashboard" element={<Dashboard />}/>
            <Route path="/Admin/create-task" element={<CreateTask/>}/>
            <Route path="/Admin/tasks" element={<ManageTask/>}/>
            <Route path="/Admin/User" element={<ManageUser/>}/>
          </Route>

          {/*User route */}
            <Route element={<Privateroute allowedRoles={["User"]}/>}>
              <Route path="/user/dashboard" element={<UserDashboard/>} />
              <Route path="/user/tasks" element={<Mytasks/>} />
              <Route path="/user/tasks-details/:id" element={<ViewTaskDetails/>} />
            </Route>

          {/* default route*/}
          <Route path="/" element={<Root/>}/>
        </Routes>
      </Router> 
    </div>
     <Toaster
     toastOptions={{
      className: "",
      style:{
        fontSize:"13px",
      }
     }}
     />
    </UserProvider>
  )
}

export default App;

const Root = () => {
  const { user, loading } = useContext(UserContext);

  if (loading) return <Outlet />;

  if (!user) {
    return <Navigate to="/Login" />;
  }

  return user.role === "admin"
    ? <Navigate to="/admin/dashboard" />
    : <Navigate to="/user/dashboard" />;
};
