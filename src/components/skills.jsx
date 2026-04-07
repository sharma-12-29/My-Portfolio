import React from "react";
import "./skills.css";

const Skills = () => {
  const skillData = [
    {
      title: "Frontend",
      skills: ["React",  "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Responsive Design"]
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "REST APIs",  "MongoDB"]
    },
    {
      title: "Database",
      skills: ["MongoDB", "Mongoose", "MySQL"]
    },
    {
      title: "DevOps & Tools",
      skills: ["Git", "GitHub",  "AWS","Visual Studio Code", "Postman"]
    }
  ];

  return (
    <div id="Skills" className="skills-section bg-slate-900">
      <h2>Technical Skills</h2>
      <p>A comprehensive toolkit for building scalable web applications</p>

      <div className="skills-container">
        {skillData.map((category, index) => (
          <div className="skill-card" key={index}>
            <h3>{category.title}</h3>
            <div className="skill-tags">
              {category.skills.map((skill, i) => (
                <span key={i} className="tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;