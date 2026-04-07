import React from 'react'
import './project.css'
import { FaGithub } from 'react-icons/fa'
import { FaExternalLinkAlt, FaGit } from 'react-icons/fa'
const Project = ({cards}) => {
  return (
    <div id="Projects" className="project-section bg-slate-950">
    <h2 >Featured Projects</h2>
    <p className='parra1'>A selection of projects showcasing my expertise in full-stack development</p>

      <div className='card1-container'>
        {cards.map((card, index) => (
          <div className='user1-card' key={index}>
             <img src={card.img} alt={card.name} className='project-img'/>
            <p className='name1'>{card.name}</p>
            <p className='desc1'>{card.desc}</p>
            <div className='tags-container'>
              {card.tags.map((tag, i) => (
                <span key={i} className='tag'>
                  {tag}
                </span>
              ))}
            </div>
        <div className="button-group">
    <a href={card.codelink} className="btn-common btn1" target="_blank" rel="noopener noreferrer"> <FaGithub /> View Project  </a >
    <a href={card.livedemo} className="btn-common btn2" target="_blank" rel="noopener noreferrer">Live Demo <FaExternalLinkAlt /> </a>
</div>
          </div>
        ))}
      </div>
     
    </div>
  )
}

export default Project
