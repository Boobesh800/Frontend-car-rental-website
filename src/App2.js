import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import './App2.css'

export default function App2() {

  const cars=[{id:"0",car:"luxuary cars",name:"Rolls Roys",Image:"https://images.pexels.com/photos/100653/pexels-photo-100653.jpeg",price:'Rs:20,000/day',mileage:'15km/l',speed:'150km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian' },
    {id:"1", car:"luxuary cars",name:"Bmw",Image:"https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg",price:'Rs:22,000/day' , mileage:'15km/l',speed:'150km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian'},
    {id:"2", car:"luxuary cars",name:"one",Image:"https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg" ,price:'Rs:24,000/day' ,mileage:'15km/l',speed:'150km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian' },
    {id:"3", car:"luxuary cars",name:"benz",Image:"https://images.pexels.com/photos/337909/pexels-photo-337909.jpeg" ,price:'Rs:26,000/day', mileage:'15km/l',speed:'150km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian'},
    {id:"4",car:"luxuary cars",name:"jaguar",Image:"https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg" ,price:'Rs:28,000/day', mileage:'15km/l',speed:'150km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian'},
    {id:"5", car:"luxuary cars",name:"gwagon", Image:"https://images.pexels.com/photos/1149831/pexels-photo-1149831.jpeg",price:'Rs:20,000/day',mileage:'15km/l',speed:'150km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian' },
    {id:"6", car:"luxuary cars",name:"hyrider",Image:"https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg" ,price:'Rs:20,000/day', mileage:'15km/l',speed:'150km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian'},
    {id:"7", car:"luxuary cars",name:"avanti",Image:"https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg",price:'Rs:25,000/day', mileage:'15km/l',speed:'150km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian' },
  ];

  const cars2=[{id:"8",car:"Budget cars",name:"Tata",Image:" https://images.pexels.com/photos/29350506/pexels-photo-29350506.jpeg ",price:'Rs:18,000/day',mileage:'15km/l',speed:'150km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian' },
    {id:"9", car:"Budget cars",name:"Hyundai",Image:" https://cdn.cars24.com/prod/auto-news24-cms/Cars24-Blog-Images/2025/07/28/024f90ff-e3d8-44d9-98fe-951e52edf402-Hyundai-Alcazar.webp " ,price:'Rs:14,000/day',mileage:'13.50km/l',speed:'150km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian'  },
    {id:"10", car:"Budget cars",name:"Skoda",Image:" https://imgd.aeplcdn.com/600x337/n/cw/ec/170173/dzire-exterior-right-front-three-quarter-27.png?isig=0&q=80 " ,price:'Rs:18,000/day' ,mileage:'14km/l',speed:'150km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian' },
    {id:"11", car:"Budget cars",name:"H-cross",Image:" https://www.okbima.com/assets/uploads/kc-images/images/MG-Hector(1).webp " ,price:'Rs:16,000/day' ,mileage:'16km/l',speed:'120km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian'  },
    {id:"12",car:"Budget cars",name:"Defender",Image:" https://media.automotiveworld.com/app/uploads/2014/07/12084501/Honda-Mobilio.jpg " ,price:'Rs:19,000/day',mileage:'12km/l',speed:'150km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian'  },
    {id:"13", car:"Budget cars",name:"Siera",Image:" https://static-cdn.cars24.com/prod/auto-news24-cms/Newsroom/2024/11/27/28c9f8c2-9f9a-43b9-8a7f-d87012015079-2025-mahindra-xev-9e-colour-options-mahindra.webp?w=356&dpr=2.625&optimize=low&format=auto&quality=50 " ,price:'Rs:19,999/day',mileage:'15km/l',speed:'150km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian'  },
    {id:"14", car:"Budget cars",name:"Dc",Image:" https://www.evoindia.com/h-upload/uid/ixVqynwTJ3rrpknKWx7D7KZYwrvijeek.jpg " ,price:'Rs:20,000/day',mileage:'11km/l',speed:'150km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian'  },
    {id:"15", car:"Budget cars",name:"Crux",Image:" https://caronphone.com/news/wp-content/uploads/tata-altroz-2-1-scaled.webp " ,price:'Rs:25,000/day' ,mileage:'17km/l',speed:'150km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian' },
  ];

  const cars3=[{id:"155",car:"economy cars",name:"wagonr",Image:" https://i0.wp.com/bestsellingcarsblog.com/wp-content/uploads/2013/01/Maruti-Ertiga-India-2012.jpg?resize=600%2C389&ssl=1 " ,price:'Rs:2,000/day',mileage:'17km/l',speed:'120km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian'  },
    {id:"16", car:"economy cars",name:"Alto 800",Image:" https://s3.amazonaws.com/mtvdealerappus/741360/695f873fbf66681cdbf998c0-2026-01-08-10-30-23/image1.jpg " ,price:'Rs:4,000/day',mileage:'18km/l',speed:'100km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian'  },
    {id:"17", car:"economy cars",name:"Tata tiago",Image:" https://upload.wikimedia.org/wikipedia/commons/a/aa/AutoExpoIndica.jpg " ,price:'Rs:9,000/day' ,mileage:'19km/l',speed:'110km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian' },
    {id:"18", car:"economy cars",name:"Hyundai creta",Image:" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0s3L7Y2SsYcpKus_5ybBm2aBObzrcCZ-fqg&s " ,price:'Rs:2,000/day' ,mileage:'18km/l',speed:'120km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian' },
    {id:"19",car:"economy cars",name:"Swift desire",Image:" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOZf8GkBD2DoK0xVWDV6duMmfY7a54HgjqXw&s " ,price:'Rs:8,000/day' ,mileage:'17km/l',speed:'120km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian' },
    {id:"20", car:"economy cars",name:"Suzuki ignis",Image:" https://upload.wikimedia.org/wikipedia/commons/7/7f/White_Maruti_Eeco_01.jpg " ,price:'Rs:5,000/day' ,mileage:'18km/l',speed:'110km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian' },
    {id:"21", car:"economy cars",name:"Honda i20",Image:"  https://imgd.aeplcdn.com/1920x1080/cw/ec/18712/Tata-Nano-GenX-Exterior-122442.jpg?wm=0&q=80&q=80 " ,price:'Rs:2,000/day' ,mileage:'20km/l',speed:'115km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian'  },
    {id:"22", car:"economy cars",name:"Tata Altroz",Image:" https://www.costacars.eu/images/testimonios/215/m_img_2185.jpg " ,price:'Rs:8,000/day' ,mileage:'22km/l',speed:'140km/hr',p:' offering a diverse range of vehicles that focus on safety, modern design, and electric mobility. Known for its robust build quality, the company pioneered several "firsts" in the Indian'  },
  ];

  const allcars=[...cars,...cars2,...cars3];

useEffect(()=>{
localStorage.setItem("key",JSON.stringify(allcars))
},[])


  const [connect,setConnect]=useState('login')
  const [search,setSearch] = useState("")
  const [data,setData] = useState(allcars)
  const [bookedCars,setBookedCars] = useState([])
  const [admin,setAdmin] = useState(false)

  const go = useNavigate()
  const move=useNavigate()

  
  
  useEffect(()=>{
    const get = JSON.parse(localStorage.getItem('values'))
    if(get){
      setConnect(get.name)

      if(get.email === "admin@gmail.com"){
        setAdmin(true)
      }

    }else{
      setConnect("login")
      setAdmin(false)
    }
  },[])

  
  useEffect(()=>{
    const stored = JSON.parse(localStorage.getItem("bookedCars")) || []
    setBookedCars(stored)
  },[])

 

  function click(){
    const filtercars = allcars.filter(c =>
      c.name.toLowerCase().includes(search.toLowerCase().trim()) ||
      c.car.toLowerCase().includes(search.toLowerCase().trim())
    )
    setData(filtercars)
  }

  return (


    <div >

<div className='container-fluid p-0' >

<nav style={{position:'sticky',top:'0px',padding:'10px',backgroundColor:'black',zIndex:'1000'}} >
<div className='d-flex justify-content-between ' >
  <Link to={'/App2/'} style={{textDecoration:'none'}} >
<h5 style={{color:'gray'}}><i>Carz rental</i></h5>
</Link>

<div>
<input type='search' onChange={(e)=>setSearch(e.target.value)} />
<button onClick={click}>search</button>
</div>

<div>

{connect === "login" ? (

<Link to={'/App0/'}>
<p style={{color:'white'}}>Login</p>
</Link>

) : (

<>

<button 
className='btn btn-outline-light'
onClick={()=>{
localStorage.removeItem("values")
setConnect("login")
go('/App0/')
}}
>
Logout


</button>

<p style={{color:'white'}}>{connect}</p>

</>

)}
</div>
</div>
</nav>
<div> <img src='https://images.pexels.com/photos/27968213/pexels-photo-27968213.jpeg' style={{objectFit:'contain',width:'100%',height:'100%',position:'relative'}} alt='no'/> <h1 style={{position:'absolute',color:'gray',zIndex:'100',top:'20%',right:'10%'}}><i>Carz rental</i></h1> </div> {/* Marquee Section */} <div> <marquee direction='left' > <div className='d-flex'> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >AUDI</h1> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >BMW</h1> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >AUDI</h1> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >ROLLS ROYS</h1> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >MG</h1> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >RANGE ROVER</h1> </div> </marquee> </div> <div> <marquee direction='right' > <div className='d-flex'> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >LANCER</h1> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >MARUTI SUZUKI</h1> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >MAHINDRA</h1> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >HYUNDAI</h1> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >SKODA</h1> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >TATA</h1> </div> </marquee> </div> <div> <marquee direction='left' > <div className='d-flex'> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >TIAGO</h1> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >SWIFT DESIRE</h1> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >ALTO-800</h1> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >WAGON-R</h1> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >HONDA CITY</h1> <h1 className='me-5' style={{border:'1px solid black',padding:'10px'}} >SKODA RAPID</h1> </div> </marquee> </div>
<div className='container-fluid g-0 p-0'>
{['luxuary cars','Budget cars','economy cars'].map(type => (
<div key={type} >
<h1 className='mt-4 mb-4' ><i>{type}</i></h1>
<div className='row g-0 p-0'>

{data.filter(c=>c.car===type).map(c => (
<div className='col-lg-3 col-md-6 col-sm-12  mb-4 p-3'> 
<div 
  onClick={(id)=>{move(`/page/${c.id}`)}}
key={c.id} 
style={{border:'none'}} 
className='card call'
>
<img src={c.Image} className=" photos  card-img-top " alt='no'/>
<h5>{c.name}</h5>
<p>From luxury thrills to eco-smart and budget-friendly rides, we’ve got your journey covered.</p>
<h6>{c.price}</h6>

</div>

</div>


))}
</div>
</div>
))}

</div>
<footer style={{backgroundColor:'black'}} className='container-fluid' ><div>
<div className='row' >
  <div className='col-lg-3 col-md-6 col-sm-12 ' >
  <Link to={'/Admin/'} style={{textDecoration:'none',color:'white'}} ><h3 style={{marginLeft:'26px'}}>Admin Login</h3> </Link>
</div>

<div className='col-lg-3 col-md-6 col-sm-12'>
<ul style={{color:'white',listStyle:'none',textDecoration:'none'}}>
<li><h3>company</h3></li>
<br></br>
<li> Damage Management policy </li>
<li> Privacy policy </li>
<li>Terms And Conditions</li>
<li>contact us</li>
<li>About us</li>
</ul>
</div>

<div className='col-lg-3 col-md-6 col-sm-12'>
<ul style={{color:'white',listStyle:'none',textDecoration:'none'}} >
  <li> <h3>Business centers</h3> </li>
  <br></br>
  <li> Travel Agent </li>
  <li> Tour operators </li>
</ul>
</div>
<div className='col-lg-3 col-md-6 col-sm-12'>
<ul style={{color:'white',listStyle:'none',textDecoration:'none'}} >
  <li> <h3><i>Carz rental</i></h3> </li>
  <br></br>
  <li>  17TH Main Road, 2nd Block, BTM 4th Stage, Chennai, 560076. </li>
  <li> Mail : feedback@wowcarz.in </li>
  <li> Mail : franchise@wowcarz.in </li>
</ul>
</div>
</div>
  </div></footer>
</div>
</div>
)
}