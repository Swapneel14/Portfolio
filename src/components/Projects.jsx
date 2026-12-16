
import projects from "../data/Projects";
import ProjectCard from "./ProjectCard";
import "../css/Projects.css";

export default function Projects() {
    return (
        <section id="projects" className="projects-section">

            {/* Background Effects */}
            <div className="projects-background">
                <div className="projects-glow projects-glow-one" />
                <div className="projects-glow projects-glow-two" />
                <div className="projects-grid-pattern" />
            </div>

            <div className="projects-container">

                {/* Section Header */}
                <div className="projects-header">

                    <div className="projects-heading-content">

                        <div className="projects-eyebrow">
                            <span className="eyebrow-line" />
                            <span>02 / SELECTED WORK</span>
                        </div>

                        <h2 className="projects-title">
                            Featured Projects<span>.</span>
                        </h2>

                        <p className="projects-subtitle">
                            A few things I've built with curiosity,
                            creativity and a passion for technology.
                        </p>

                    </div>

                    {/* Project Count */}
                    <div className="projects-stat">
                        <span className="stat-number">
                            {String(projects.length).padStart(2, "0")}
                        </span>

                        <span className="stat-label">
                            FEATURED PROJECTS
                        </span>

                        <span className="stat-decoration" />
                    </div>

                </div>

                {/* Divider */}
                <div className="projects-divider">
                    <span />
                </div>

                {/* Project Cards */}
                <div className="projects-grid">
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}
                </div>

                {/* Footer */}
                <div className="projects-footer">
                    <span className="footer-line" />
                    <span>MORE STORIES ARE BEING BUILT</span>
                    <span className="footer-line" />
                </div>

            </div>
        </section>
    );
}
