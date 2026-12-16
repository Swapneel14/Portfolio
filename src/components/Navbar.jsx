
import { useEffect, useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import "../css/Navbar.css";

const navItems = [
    { name: "Info", id: "info" },
    { name: "Projects", id: "projects" },
    { name: "Skills", id: "skills" },
    { name: "DSA Level", id: "dsa" },
];

export default function Navbar() {
    const [activeSection, setActiveSection] = useState("info");
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            b.intersectionRatio - a.intersectionRatio
                    );

                if (visible.length) {
                    setActiveSection(visible[0].target.id);
                }
            },
            {
                rootMargin: "-20% 0px -60% 0px",
                threshold: [0, 0.1, 0.25, 0.5],
            }
        );

        navItems.forEach(({ id }) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
    }, []);

    const handleNavigation = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });

        setActiveSection(id);
        setMobileOpen(false);
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">

                {/* Brand */}
                <button
                    className="navbar-brand"
                    onClick={() => handleNavigation("info")}
                >
                    <Sparkles className="brand-icon" size={17} />
                    <span>Beyond Limits</span>
                    <span className="brand-dot">.</span>
                </button>

                {/* Desktop Navigation */}
                <div className="navbar-links">
                    {navItems.map((item, index) => (
                        <button
                            key={item.id}
                            onClick={() => handleNavigation(item.id)}
                            className={`nav-link ${
                                activeSection === item.id ? "active" : ""
                            }`}
                        >
                            <span className="nav-number">
                                0{index + 1}
                            </span>
                            {item.name}
                        </button>
                    ))}
                </div>

                {/* Mobile Menu */}
                <button
                    className="mobile-menu-btn"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={mobileOpen}
                >
                    {mobileOpen ? <X size={21} /> : <Menu size={21} />}
                </button>
            </div>

            <div className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
                {navItems.map((item, index) => (
                    <button
                        key={item.id}
                        onClick={() => handleNavigation(item.id)}
                        className={`mobile-nav-link ${
                            activeSection === item.id ? "active" : ""
                        }`}
                    >
                        <span>0{index + 1}</span>
                        {item.name}
                    </button>
                ))}
            </div>
        </nav>
    );
}
