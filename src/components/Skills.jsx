
import "../css/Skills.css";

import {
    FaReact,
    FaJs,
    FaHtml5,
    FaCss3Alt,
    FaNodeJs,
    FaPython,
    FaJava,
    FaGitAlt,
    FaGithub,
    FaDatabase,
    FaBolt,
    
} from "react-icons/fa";

import {
    SiVite,
    SiTailwindcss,
    SiMongodb,
    SiFastapi,
    SiExpress,
} from "react-icons/si";

import {
    BrainCircuit,
    Workflow,
    Code2,
} from "lucide-react";

const skillCategories = [
    {
        id: "frontend",
        number: "01",
        title: "Frontend",
        description: "Crafting interfaces & experiences",
        skills: [
            { name: "React", icon: FaReact, color: "#61DAFB" },
            { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
            { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
            { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
            { name: "Tailwind", icon: SiTailwindcss, color: "#38BDF8" },
            { name: "Vite", icon: SiVite, color: "#A78BFA" },
        ],
    },
    {
        id: "backend",
        number: "02",
        title: "Backend",
        description: "Building APIs & server-side logic",
        skills: [
            { name: "Python", icon: FaPython, color: "#3776AB" },
            { name: "FastAPI", icon: SiFastapi, color: "#009688" },
            { name: "Node.js", icon: FaNodeJs, color: "#68A063" },
            { name: "Express.js", icon: SiExpress, color: "#E5E7EB" },
        ],
    },
    {
        id: "genai",
        number: "03",
        title: "GenAI",
        description: "Exploring intelligent applications",
        skills: [
            { name: "LangChain", icon: Workflow, color: "#73BCE8" },
            { name: "LLMs", icon: BrainCircuit, color: "#D9B7D8" },
            { name: "Groq API", icon: FaBolt, color: "#E99A69" },
        ],
    },
    {
        id: "database",
        number: "04",
        title: "Database",
        description: "Managing and storing data",
        skills: [
            { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
            { name: "Database Design", icon: FaDatabase, color: "#73BCE8" },
        ],
    },
    {
    id: "languages",
    number: "05",
    title: "Languages",
    description: "Programming & problem solving",
    skills: [
        { name: "C", icon: Code2, color: "#A8B9CC" },
        { name: "C++", icon: Code2, color: "#00599C" },
        { name: "Java", icon: FaJava, color: "#E76F00" },
        { name: "Python", icon: FaPython, color: "#3776AB" },
        { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
    ],
},
    {
        id: "tools",
        number: "06",
        title: "Tools",
        description: "Development workflow & collaboration",
        skills: [
            { name: "Git", icon: FaGitAlt, color: "#F05032" },
            { name: "GitHub", icon: FaGithub, color: "#F1F5F9" },
            { name: "VS Code", icon: Code2, color: "#23A8F2" },
        ],
    },
];

function SkillItem({ skill }) {
    const Icon = skill.icon;

    return (
        <div
            className="skill-item"
            style={{ "--skill-color": skill.color }}
            title={skill.name}
        >
            <div className="skill-icon">
                <Icon size={25} />
            </div>

            <span className="skill-name">{skill.name}</span>
        </div>
    );
}

export default function Skills() {
    return (
        <section className="skills-section" id="skills">
            <div className="skills-background">
                <div className="skills-glow skills-glow-one" />
                <div className="skills-glow skills-glow-two" />
                <div className="skills-grid-pattern" />
            </div>

            <div className="skills-container">
                <div className="skills-header">
                    <div>
                        <div className="skills-eyebrow">
                            <span className="skills-eyebrow-line" />
                            <span>03 / MY TOOLKIT</span>
                        </div>

                        <h2 className="skills-title">
                            Technologies I <span>work with.</span>
                        </h2>

                        <p className="skills-subtitle">
                            The tools and technologies I use to turn ideas
                            into meaningful digital experiences.
                        </p>
                    </div>

                    <div className="skills-header-decoration">
                        <Code2 size={27} />
                        <span>ALWAYS LEARNING</span>
                    </div>
                </div>

                <div className="skills-list">
                    {skillCategories.map((category) => (
                        <div
                            className="skill-category"
                            key={category.id}
                        >
                            <div className="category-info">
                                <span className="category-number">
                                    {category.number}
                                </span>

                                <div className="category-text">
                                    <h3>{category.title}</h3>
                                    <p>{category.description}</p>
                                </div>
                            </div>

                            <div className="category-skills">
                                {category.skills.map((skill) => (
                                    <SkillItem
                                        key={skill.name}
                                        skill={skill}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="skills-footer">
                    <span className="skills-footer-line" />
                    <span>LEARNING NEVER STOPS</span>
                    <span className="skills-footer-line" />
                </div>
            </div>
        </section>
    );
}
