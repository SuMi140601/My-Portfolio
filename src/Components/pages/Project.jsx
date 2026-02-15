
const Project = () => {
  return (
    <div>
      
      <section id="projects" className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 text-white px-6">
        <div className=" rounded-2xl shadow-lg p-6  duration-300">
          <h2 className="text-6xl font-bold mb-12">Projects</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[1,2,3].map((item) => (  // map used to loop over array
              <div
                key={item} //rendering the list
                className= "text-center bg-blue-300 rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
              >
                <h4 className="text-xl font-semibold mb-4">
                  Project {item}
                </h4>
                <p className="text-black mb-6">
                  <ul>  
                    <li>API Fetching</li>
                    <li>To-Do</li>
                    <li>Portfolio</li>

                  </ul>
                </p>
                <button className="text-indigo-600 font-semibold">
                  View Project →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      </div> )}

export default Project;
