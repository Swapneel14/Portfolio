
import "./ProjectCard.css";

function GithubIcon() {
    return (
        <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
            <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.8 2.3 3.4 1.75.1-.73.4-1.22.72-1.5-2.48-.28-5.1-1.24-5.1-5.5 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.42 3.05-1.15 3.05-1.15.61 1.55.23 2.69.11 2.98.72.78 1.16 1.78 1.16 3 0 4.27-2.62 5.21-5.12 5.49.4.34.76 1 .76 2.02v2.99c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
    );
}

function ExternalIcon() {
    return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none"
            stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 3h7v7" />
            <path d="M10 14 21 3" />
            <path d="M21 14v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h6" />
        </svg>
    );
}

function ArrowIcon() {
    return (
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none"
            stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M7 7h10v10" />
        </svg>
    );
}

export default function ProjectCard({ project }) {
    return (
        <article className="project-card">

            {/* Image */}
            <div className="project-image-container">
                <img
                    src={project.image}
                    alt={`${project.name} homepage`}
                    className="project-image"
                />

                <div className="project-image-overlay">
                    <span>PROJECT PREVIEW</span>
                    <ArrowIcon />
                </div>

                <span className="project-number">
                    {String(project.id).padStart(2, "0")}
                </span>
            </div>

            {/* Content */}
            <div className="project-content">

                <div className="project-heading">
                    <div>
                        <span className="project-category">
                            {project.category}
                        </span>

                        <h3 className="project-name">
                            {project.name}
                        </h3>
                    </div>

                    <span className="project-heading-arrow">
                        <ArrowIcon />
                    </span>
                </div>

                <p className="project-description">
                    {project.description}
                </p>

                {/* Technologies */}
                <div className="project-technologies">
                    {project.technologies.map((tech) => (
                        <span className="tech-tag" key={tech}>
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Buttons */}
                <div className="project-actions">

                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-btn github-btn"
                    >
                        <GithubIcon />
                        <span>GitHub</span>
                        <ArrowIcon />
                    </a>

                    <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-btn demo-btn"
                    >
                        <ExternalIcon />
                        <span>Live Demo</span>
                        <ArrowIcon />
                    </a>

                </div>
            </div>
        </article>
    );
}
