import React from 'react'

const About = () => {
  return (
    <div>
      
      <section id="about" className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 text-white px-6">
        <div className="max-w-4xl mx-auto text-center bg-blue-300 rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 transition duration-300">
          <h3 className="text-6xl font-bold mb-6 " >About Me</h3>
          <p className="text-black text-lg">
            I'm a passionate frontend developer focused on building
            clean UI, smooth UX, and scalable web apps. <br/>
            Motivated React.js fresher with a strong foundation in frontend basics including HTML, CSS,
JavaScript, and React. Coming from a structured operations and documentation background,
bringing strong attention to detail, process adherence, and learning agility. Currently building
hands-on React projects and seeking an entry-level React Developer / Frontend Developer role.
          </p>
        </div>
      </section>
    </div>
  )
}

export default About
