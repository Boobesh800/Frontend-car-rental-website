import { Link } from "react-router-dom";

export default function Navbar() {








  return (
    <div>

<nav style={{position:'sticky',top:'0px',padding:'10px',backgroundColor:'black',zIndex:'1000'}} >
<div className='d-flex justify-content-between ' >
<Link to={'/App2/'} style={{textDecoration:'none'}} >  <h5 style={{color:'gray'}}><i>Carz rental</i></h5> </Link> 



</div>
</nav>




    </div>
  )
}
