
//create a functional component called home
// create a veriable name home   () means no input       input=>output   {} logic is written in this

const Home = () => {
  return (
   
    <div className="scroll-smooth font-sans text-black">
      
      {/* semantic tag section page */}
      <section className= "h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white px-6">
        <h2 className="text-6xl md:text-6xl font-bold mb-6 ">
          Hi, I'm Suman Padwal 👋
        </h2>
        <p className="text-lg md:text-xl mb-8 max-w-xl">
          I'm a biggner in building modern, responsive web applications using React and Tailwind CSS.
        </p>
         {/* anchor tag   href for link */}
        <a
          href= "/resume.pdf"
          className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition"
        >Download Resume
        </a>
        
  
      </section>
       <div>
     
      <footer className="bg-indigo-600 text-white text-center py-6">
        © 2026 Suman Padwal. All rights reserved.
      </footer>
    </div>
       </div>
   )
}
export default Home
