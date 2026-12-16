
import { useEffect, useState } from "react";
import {
    Code2,
    Trophy,
    ArrowUpRight,
} from "lucide-react";

import {
    FaGithub,
    FaLinkedin,
} from "react-icons/fa";

import "../css/Info.css";

const professions = [
    "Developer",
    "Artist",
    "Designer",
    "Educator",
    "Freelancer",
];

const socialLinks = [
    {
        name: "GitHub",
        handle: "@Swapneel14",
        url: "https://github.com/Swapneel14",
        icon: FaGithub,
    },
    {
        name: "LinkedIn",
        handle: "Connect with me",
        url: "www.linkedin.com/in/swapneel-sarkar-904944331",
        icon: FaLinkedin,
    },
    {
        name: "LeetCode",
        handle: "1750 Rating",
        url: "https://leetcode.com/u/Swapneel14/",
        icon: Code2,
    },
    {
        name: "Codeforces",
        handle: "1228 Rating",
        url: "https://codeforces.com/profile/Swapneel1421",
        icon: Trophy,
    },
];

export default function Info() {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % professions.length);
        }, 2200);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="info-section" id="info">
            <div className="info-background">
                <div className="info-glow info-glow-blue" />
                <div className="info-glow info-glow-orange" />
                <div className="info-grid-pattern" />
                <div className="info-orb" />
            </div>

            <div className="info-container">
                <div className="info-content">
                    <div className="info-eyebrow">
                        <span className="info-eyebrow-line" />
                        <span>HELLO, WORLD!</span>
                    </div>

                    <p className="info-intro">
                        Hi, I'm <span>Swapneel.</span>
                        <br />
                        I am a
                    </p>

                    <div className="profession-wrapper" aria-live="polite">
                        <div className="profession-text" key={activeIndex}>
                            {professions[activeIndex]}
                            <span className="profession-dot">.</span>
                        </div>
                    </div>

                    <p className="info-description">
                        Building things for the web, exploring the world of AI,
                        and expressing creativity through code and art.
                    </p>

                    <div className="info-actions">
                        <a href="#projects" className="info-primary-btn">
                            Explore my work
                            <span>↗</span>
                        </a>

                        <a href="#skills" className="info-secondary-btn">
                            Discover more
                        </a>
                    </div>

                    <div className="info-social-section">
                        <div className="info-social-heading">
                            <span className="info-social-line" />
                            <span>FIND ME AROUND THE WEB</span>
                        </div>

                        <div className="info-social-links">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="info-social-link"
                                        aria-label={`Visit my ${social.name} profile`}
                                    >
                                        <span className="info-social-icon">
                                            <Icon size={19} />
                                        </span>

                                        <span className="info-social-text">
                                            <strong>{social.name}</strong>
                                            <small>{social.handle}</small>
                                        </span>

                                        <ArrowUpRight
                                            size={15}
                                            className="info-social-arrow"
                                        />
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="info-side">
                    <div className="info-side-line" />
                    <span>CREATIVITY MEETS TECHNOLOGY</span>
                    <span className="info-side-number">01 — 04</span>
                </div>
            </div>

            <div className="info-bottom">
                <span>SCROLL TO EXPLORE</span>
                <div className="info-scroll-line">
                    <span />
                </div>
            </div>
        </section>
    );
}
