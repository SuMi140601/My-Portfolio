import {Link} from "react-router-dom"
import { useState } from "react";
const NavBar = () => {
    // const Navbar =() => { 
    // const[open, setOpen] = useState(false);
  

  return (
    <div>
        
      <header className="fixed w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <nav className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-xl font-bold text-indigo-600">Suman Padwal </h1>

          <div className="space-x-6 hidden md:flex">
          <Link to="/" className="hover:text-indigo-600 ">Home</Link>
          <Link to="/about" className="hover:text-indigo-600 transition">About</Link>
          <Link to="/project" className="hover:text-indigo-600 transition">Project</Link>
          <Link to="/contact" className="hover:text-indigo-600 transition">Contact</Link>
</div>
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}></button>
</nav>
           {/* {open && ( 
            <div className ="md:hidden bg-white px-6 py-4 flex-col gap-4 shadow">
                <Link to="/" onClick={() => setOpen(false)} >Home</Link>
                  <Link to="/about" onClick={() => setOpen(false)} >About</Link>
                    <Link to="/project" onClick={() => setOpen(false)} >Project</Link>
                      <Link to="/contact" onClick={() => setOpen(false)} > Contact</Link> */}



                
            {/* </div> */}
           {/* )}  */}
          
        
      </header>
    </div>
  )
}

export default NavBar

      