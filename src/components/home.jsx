import React from 'react'
import './home.css'
import html from '../assets/html.png'
import css from '../assets/css.png'
import jsvascript from '../assets/javascript.png'
import react from '../assets/react.png'
const Home = () => {
  return (
    <div  id="Home" className='home bg-slate-900  '>
      <div class="images">
      <img width="100" src={html} alt='html' className='html'/>
      <img width="100" src={css} alt='html' className='html html2'/>
      <img width="100" src={jsvascript} alt='html' className='html html3'/>
      <img width="100" src={react} alt='html' className='html html4'/>
    </div>
 <h2 className="text-sm text-indigo-400 mb-2 tracking-wide">
  Hi, I'm Sonu Sharma 👋
</h2>
<h2 >
  Frontend Developer
</h2>
    <p id="para">Building the future with MERN Stack</p>
    <p id="paras">Crafting scalable, modern web applications with HTML, CSS, JavaScript and React</p>
    <div className='buttons'>
    <button className='btn button'>View Projects</button>
    <button className='btn button'>Get In Touch</button>
    </div>


        </div>
        
  )
}

export default Home