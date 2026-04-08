import React, { useState,useHistory,useContext } from 'react'
import './style.css'
import {userContext} from '../../App';
const Login = () => {

   const {state,dispatch} = useContext(userContext);

   const history = useHistory;
   const [user,setUser] = useState({
      username:'',
      password:'',
   })

   const inputEvent = (event) =>{
      const name = event.target.name
      const value = event.target.value
      setUser({...user,[name]:value})
   }

   const formSubmit = async(event) =>{
      event.preventDefault();
      const {username,password} = user

      // send data to '/login' route to backend.
      const response =  await fetch('/login',{
         method: 'POST',
         header:{
            contentType: 'application/json'
         },
         body:JSON.stringify({
            username,password
         }),
      });

      const data = await response.json;
      if(data.status === 422 || !data){
         window.alert('Invalid Data !');
      }
      else{
         dispatch({type:'USER',payload:true});  //toggle behaviour
         window.alert('Login Successful !');
         history.push('/');
      }
   }
  return (
    <>
      <div className="sidenav">
         <div className="login-main-text">
            <h2>Application<br/> Login Page</h2>
            <p>Login or register from here to access.</p>
         </div>
      </div>
      <div className="main">
         <div className="col-md-6 col-sm-12">
            <div className="login-form">
               <form method='post'>
                  <div className="form-group">
                     <label>User Name</label>
                     <input type="text" className="form-control" placeholder="User Name"
                     name='username'
                     value={user.username}
                     onChange={inputEvent} />
                  </div>
                  <div className="form-group">
                     <label>Password</label>
                     <input type="password" className="form-control" placeholder="Password"
                     name='password'
                     value={user.password}
                     onChange={inputEvent} />
                  </div>
                  <button type="submit" className="btn btn-black" onClick={formSubmit}>Login</button>
                  <button type="submit" className="btn btn-secondary">Register</button>
               </form>
            </div>
         </div>
      </div>
    </>
  )
}

export default Login
