import React from 'react';

export default function ProjectCard({ title, description, image, demoLink, codeLink }) {
  return (
    <article className="project-card">
      {image ? (
        <img className="project-image-img" src={image} alt={title} />
      ) : (
        <div className="project-image">{title}</div>
      )}

      <div className="project-copy">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="project-links">
          {demoLink ? (
            <a href={demoLink} target="_blank" rel="noreferrer">Live Demo</a>
          ) : (
            <a href="#">Live Demo</a>
          )}
          {codeLink ? (
            <a href={codeLink} target="_blank" rel="noreferrer">View Code</a>
          ) : (
            <a href="https://github.com/muthusamayadevan" target="_blank" rel="noreferrer">View Code</a>
          )}
        </div>
      </div>
    </article>
  );
}
