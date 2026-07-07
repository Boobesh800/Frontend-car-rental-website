import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function App0() {

const[Name,setName]=useState({email:"",password:""});
const redirect=useNavigate();

function Names(e){
  setName({...Name,
    [e.target.name]:e.target.value})
}



function onClick(e){
  e.preventDefault()

  let data = JSON.parse(localStorage.getItem('values')) || []
   
  
  if(!Array.isArray(data)){
    data = [data]
  }

  let validUser = data.some(user =>
    user.email=== Name.email &&
    user.password === Name.password
  )

  if(validUser){
    alert('success')
    redirect('/App2/')


  }
  else{
    alert('invalid')
  }
}

return (
<div>
  <div style={{marginLeft:'450px',marginTop:'100px'}} className='container-sm'>
 
    <div className='card' style={{width:"300px",height:"310px",alignItems:"center"}}>
      <h1><i>cARS RENTAL</i></h1>

      <div className='card-body'>

        <label>Email</label><br/>
        <input type='text' value={Name.email} name='email' onChange={Names}/><br/>

        <label>Password</label><br/>
        <input type='password' value={Name.password} name='password' onChange={Names}/><br/><br/>

         <button style={{marginLeft:"45px"}} className='btn btn-primary' onClick={onClick}>
          Login
        </button> <br/><br/>

        <Link to={'/App1/'}>
          <button style={{marginLeft:"40px"}} className='btn btn-primary'>
            sign up
          </button>
        </Link>

      </div>

    </div>
  
  </div>
</div>)
}