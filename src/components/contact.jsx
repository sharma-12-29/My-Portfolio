import React from 'react'
import './contact.css'
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
const Contact = () => {
  return (
    <div  id="Contact" className='contact-section bg-slate-900'>
      <h2>Get In Touch</h2>
      <p className='pa'>Have a project in mind? Let's work together to build something amazing together!</p>
      <form className='form'>
        <label>Name</label>
        <input className='input' ype="text" placeholder='Your Name' required />
        <label>Email</label>
        <input className='input msg' type="email" placeholder='Your Email' required />
        <label id="msg">Message</label>
        <textarea className='input' placeholder='Your Message' required></textarea>
        <button type='submit' className='btn'>Send Message</button>
      </form>
      <footer className='footer'>
  <div className="social-icons">
    <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">
      <FaLinkedin /> LinkedIn
    </a>

    <a href="https://github.com/sharma-12-29" target="_blank" rel="noreferrer">
      <FaGithub /> GitHub
    </a>

    <a href="mailto:youremail@gmail.com "target="_blank" rel="noreferrer">
      <FaEnvelope /> Gmail
    </a>
  </div>

  <p>&copy; 2024 Sonu Sharma. All rights reserved.</p>
</footer>
    </div>
  )
}

export default Contact;
