import { useState } from "react"
import { data, useNavigate } from "react-router-dom"


export default function App1() {

  const forward=useNavigate()

  const [name,setName] = useState({
    name:"",
    email:"",
    password:""
  })

function Names(e){
  setName({
    ...name,id:Date.now(),
    [e.target.name]: e.target.value,
 // auto-generate ID here
  })
}

  

  function onSubmit(e){
    e.preventDefault()

    let store = JSON.parse(localStorage.getItem("values")) || []

    store.push(name)

   localStorage.setItem("values", JSON.stringify(store))

   alert('successfully signed')
   forward('/App0/')
  
  }

  return (
    <div>
      <div style={{marginLeft:'450px',marginTop:'100px'}} className='container-sm'>
     
        <div className='card' style={{width:"300px",height:"300px",alignItems:"center"}}>
          <h1><i>cARS RENTAL</i></h1>

          <div className='card-body'>

            <label>Name</label><br/>
            <input 
              type='text'
              value={name.name}
              name="name"
              onChange={Names}
            /><br/>

            <label>Email</label><br/>
            <input 
              type='email'
              value={name.email}
              name="email"
              onChange={Names}
            /><br/>

            <label>Password</label><br/>
            <input 
              type='password'
              value={name.password}
              name="password"
              onChange={Names}
            /><br/><br/>

            <button className='btn btn-primary' onClick={onSubmit}>
              sign up
            </button>

          </div>

        </div>
      
      </div>
    </div>
  )
}
