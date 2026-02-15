import { Routes, Route } from "react-router-dom"; //Routes- container for all routes // route-for loading url of every components
import NavBar from "./Components/NavBar"; // import navbar components which is visible on all pages
import Home from "./Components/pages/home";
import About from "./Components/pages/About";
import Project from "./Components/pages/Project";
import Contact from "./Components/pages/Contact";


function App() { //main component of react make data visible on screen
    return ( 
    <div>
      {/* <main className="pt-20"></main> */}
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<Project />} />
        <Route path="/contact" element={<Contact />} />
        
      </Routes>
    </div>
  );
}

export default App; // allow to use the app components
