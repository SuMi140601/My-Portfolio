import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { FaWhatsapp, FaLinkedin, FaInstagram } from "react-icons/fa";
// import { Link } from 'react-router-dom';

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_gjaobdd",
        "template_7z1ov5o",
        form.current,
        "CG4gin-9CgIRO9NJ4",
      )
      .then(() => {
        alert("Message Sent Successfully ✅");
        e.target.reset();
      })

      .catch((error) => {
        console.log(error);
        alert("Failed to send message ❌");
      });
  };

  return (
    <>
      <section className="py-20 px-6 bg-gray-100 h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 text-white px-6">
        <div className="max-w-xl mx-auto">
          {/* <h3 className="text-6xl font-bold mb-6">Contact</h3> */}
          <p className=" text-black font-semibold mb-2 space-y-6 m-3">
            Let's try to build something amazing together.
          </p>
          <h4 className="text-3xl font-bold mb-4">Contact Me</h4>

          <form ref={form} onSubmit={sendEmail} className="space-y-6">
            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="w-full p-3 border rounded-lg bg-amber-50 text-black font-semibold"
            />

            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="w-full p-3 border rounded-lg bg-amber-50 text-black font-semibold"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              required
              rows="4"
              className="w-full p-3 border rounded-lg  bg-amber-50 text-black font-semibold"
            />

            <button
              type="submit"
              className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-green-700 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
      <div>
        <footer className="bg-indigo-600 text-white text-center py-6 mb-4">
          <h4>Please Follow Me On</h4>

 <a
      href="https://wa.me/qr/GW26D7LSW4NKO1"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-green-400 flex justify-center text-4xl gap-8 hover:scale-110 transition py-2 duration-300"
    >
      <FaWhatsapp />
    </a>
    <a
      href="https://www.linkedin.com/in/suman-padwal-080b5b307?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-blue-300 flex justify-center text-4xl gap-8 hover:scale-110 transition py-2 duration-300"
    >
      <FaLinkedin />
    </a>

    <a
   
      href="https://www.instagram.com/suman_140601?igsh=MWoyb2hzamV2bDFlMw=="
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-pink-400 flex justify-center text-4xl gap-8 hover:scale-110 transition py-2 duration-300 "
    >
      <FaInstagram />
    </a>


        </footer>
      </div>
    </>
  );
}

export default Contact;
