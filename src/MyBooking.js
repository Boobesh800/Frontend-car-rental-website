// import React, { useEffect, useState } from 'react'

// export default function MyBookings() {

// const [myBookings,setMyBookings] = useState([])

// useEffect(()=>{

// const user = JSON.parse(localStorage.getItem("values"))
// const stored = JSON.parse(localStorage.getItem("bookedCars")) || []

// if(user){
// const filter = stored.filter(
// item => item.name === user.name
// )
// setMyBookings(filter)
// }

// },[])

// function cancel(carId){

// const stored = JSON.parse(localStorage.getItem("bookedCars")) || []
// const user = JSON.parse(localStorage.getItem("values"))

// const updated = stored.filter(
// item => !(item.carId === carId && item.name === user.name)
// )

// localStorage.setItem("bookedCars",JSON.stringify(updated))
// setMyBookings(updated)

// }

// return (

// <div className='container'>

// <h1>My Bookings</h1>

// <div className='row'>

// {myBookings.map(c => (

// <div 
// key={c.carId} 
// className='card col-12 col-lg-3'
// style={{width:"18rem"}}
// >

// <img src={c.image} alt='no'/>

// <h5>{c.carName}</h5>
// <p>{c.type}</p>

// <button
// className='btn btn-danger'
// onClick={()=>cancel(c.carId)}
// >
// Cancel Booking
// </button>

// </div>

// ))}

// </div>

// </div>

// )
// }