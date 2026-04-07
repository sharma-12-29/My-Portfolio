
import React from 'react'
import './about.css'

const About = ({ cards }) => {
  return (
    <div id="About" className='about bg-slate-950'>
      <h2>About Me</h2>

      <p>
        Passionate MERN stack developer with a focus on creating robust,
        scalable web applications. <br/>I transform ideas into elegant digital solutions that drive business growth and user engagement.
      </p>

      <div className='card-container'>
        {cards.map((card, index) => (
          <div className='user-card' key={index}>
            <div className='icon'>{card.icon}</div>
            <p className='name'>{card.name}</p>
            <p className='desc'>{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default About