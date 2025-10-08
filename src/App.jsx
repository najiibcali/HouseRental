import { Route, Routes } from "react-router-dom";
import About from "./Pages/About";
import Header from "./Pages/Header";
import Home from "./Pages/Home";
import HouseDetails from "./Pages/HouseDetails";
import Houses from "./Pages/Houses";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";


function App(){
  return <>
  <Header/>
  <Routes>
    
    <Route path="/" element={<Home/>}/>
    <Route path="/About" element={<About/>}/>
    <Route path="/house/:id" element={<HouseDetails />} />
    <Route path="/Houses"element={<Houses/>}/>
    <Route path="/Contact" element={<Contact/>}/>
    <Route path="/Login" element={<Login/>}/>
  </Routes>

  </>
}
export default App