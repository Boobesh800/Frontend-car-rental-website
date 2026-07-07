
import App1 from './App1'
import{ BrowserRouter, Route, Routes }from 'react-router-dom'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js'
import App0 from './App0';
import App2 from './App2';
import Page from './Page';
import MyBookings from './MyBooking.js';
import Admin from './Admin.js';
import Adminpage from './Adminpage.js';
import Navbar from './Navbar.js';

export default function App() {
  return (
    <div>

      <BrowserRouter>
        <Routes>
     
        <Route path='/' element={<App2></App2>}></Route>
           <Route path='/App0/' element={<App0></App0>}></Route>
        <Route path='/App1/' element={<App1></App1>}></Route>
        <Route path='/navbar/' element={<Navbar></Navbar>} ></Route>
        <Route path='/App2/' element={<App2></App2>}></Route>
        <Route path='/Page/:id' element={<Page></Page>}></Route>
         <Route path="/mybookings" element={<MyBookings />} />
         <Route path='/Admin/' element={<Admin></Admin>}></Route>
         <Route path='/Adminpage/' element={<Adminpage></Adminpage>}></Route>
        </Routes>
        </BrowserRouter>
    </div>
  )
}
