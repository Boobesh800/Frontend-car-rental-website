import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Admin() {

const[Name,setName]=useState({email:"",password:""});
const redirect=useNavigate();

function Names(e){
  setName({...Name,
    [e.target.name]:e.target.value})
}

function onClick(e){
  e.preventDefault()
  
  if( Name.email=== 'Admin@gmail.com' && Name.password === 'Admin@123' ){
    alert('success')
    redirect('/Adminpage/')

  }
  else{
    alert('invalid')
  }
}

return (
<div>
  <div style={{marginLeft:'450px',marginTop:'100px'}} className='container-sm'>
 
    <div className='card' style={{width:"300px",height:"310px",alignItems:"center"}}>
      <h1><i>Admin</i></h1>

      <div className='card-body'>

        <label>Email</label><br/>
        <input type='text'  name='email' onChange={Names}/><br/>

        <label>Password</label><br/>
        <input type='password'  name='password' onChange={Names}/><br/><br/>

         <button style={{marginLeft:"45px"}} className='btn btn-primary' onClick={onClick}>
          Login
        </button> <br/><br/>

      

      </div>

    </div>
  
  </div>
</div>)
}