import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./Navbar";
export default function Page(){

const { id } = useParams()

const [car,setCar] = useState(null)
const [bookedCars,setBookedCars] = useState([])
const moveto=useNavigate();

useEffect(()=>{
let get = JSON.parse(localStorage.getItem('key')) || []
const found = get.find(c => c.id === id)
setCar(found)

const stored = JSON.parse(localStorage.getItem("bookedCars")) || []
setBookedCars(stored)

},[id])


if(!car){
return <h2>No Car Found</h2>
}

return(




<div className="card w-100 " style={{width:'20rem'}}>

<Navbar></Navbar>


<div className="card-body">

<div className="row">
<div className="col-lg-4 col-md-4 col-sm-12">
<img 
src={car.Image}  
className="card-img-top" 
alt='no'  
/>



</div>


<div className="col-lg-8 col-md-8 col-sm-12" >
<h1>{car.name}</h1>

<h6>Mileage:{car.mileage}</h6>


<h6>speed:{car.speed}</h6>
<p>About:{car.p}</p>

<button 
className="btn btn-secondary"

onClick={()=>{

const user = JSON.parse(localStorage.getItem("values"))

if(!user){
alert("login to continue")
moveto('/App0/')
return
}

const stored = JSON.parse(localStorage.getItem("bookedCars")) || []

const newBooking = {
...user,
carId:car.id,
carName:car.name,
image:car.Image,
type:car.car,
price:car.price
}

const exists = stored.find(
item => item.carId === car.id && item.name === user.name
)

if(!exists){
const updated = [...stored,newBooking]
localStorage.setItem("bookedCars",JSON.stringify(updated))
setBookedCars(updated)
}

}}

>

{bookedCars.some(item=>item.carId===car.id) ? "Booked" : "Book"}

</button>
</div>
</div>
</div>
</div>

)

}
