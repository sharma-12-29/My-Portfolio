// import { useState } from 'react'
import './App.css'
import spotify from './assets/spotify.png'
import net from './assets/net.png'
import img from './assets/img.png'
import stone from './assets/stone.png'
import {FaCode,FaBolt,FaUser,FaRocket} from 'react-icons/fa'
// import { createBrowserRouter, Route } from 'react-router-dom'
import Navbar from './components/navbar'
import Home from './components/home'
import About from './components/about'
import Project from './components/project'
import Skills from './components/skills'
import Contact from './components/contact'


function App() {


  return (
    
      <div>
         <Navbar />
        <Home />
    <About 
  cards={[
    { name: "clean Code", desc: "Writing maintainable, scalable, and well-documented code that stands the test of time", icon: <FaCode /> },
    { name: "Performance ", desc: "Optimizing applications for speed and efficiency across all devices and platforms", icon: <FaBolt /> },
    { name: "User-Centric", desc: "Creating user-friendly interfaces that prioritize the end-user experience", icon: <FaUser /> },
    { name: "Innovation", desc: "Staying up-to-date with the latest technologies and implementing cutting-edge solutions", icon: <FaRocket /> }
  ]}
/>
    <Skills/>
    <Project
    cards={[
      
      {  img: spotify, name: "Spotify Clone", desc: "A full-stack clone of the popular music streaming service Spotify ",tags:["React", "Node.js", "Express.js", "MongoDB"],codelink:"https://github.com/sharma-12-29/Music-player-website",livedemo:" https://sharma-12-29.github.io/Music-player-website/" },
      { img: img, name: "Image Search App", desc: "A simple image search application with a clean and intuitive interface",tags:["React", "Node.js", "Express.js", "MongoDB"],codelink:"https://github.com/sharma-12-29/Travel-website",livedemo:"https://sharma-12-29.github.io/Travel-website/" },
      { img: net, name: "Netflix Clone", desc: "A full-stack clone of the popular streaming service Netflix",tags:["React", "Node.js", "Express.js", "MongoDB"],codelink:"https://github.com/sharma-12-29/Netflix-clone",livedemo:"https://sharma-12-29.github.io/Netflix-clone/" },
      { img: stone, name: "Stone Paper Scissors", desc: "A simple game of Stone Paper Scissors with a modern UI",tags:["React", "Node.js", "Express.js", "MongoDB"],codelink:"https://github.com/sharma-12-29/StonePaperScessior-file",livedemo:"https://sharma-12-29.github.io/StonePaperScessior-file/" }
    ]}
    />
    <Contact/>

      </div>
    
  )
}

export default App
