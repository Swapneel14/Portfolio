
import "../css/DSA.css";

import {
    Trophy,
    Code2,
    Target,
    TrendingUp,
    ExternalLink,
    Zap,
    Flame,
} from "lucide-react";

const platforms = [
    {
        id: "leetcode",
        name: "LeetCode",
        subtitle: "Problem Solving Platform",
        rating: "1750",
        solved: "690",
        color: "#FFA116",
        accent: "rgba(255, 161, 22, 0.14)",
        icon: Code2,
        profile: "https://leetcode.com/u/Swapneel14/",
        tag: "CONSISTENT SOLVER",
    },
    {
        id: "codeforces",
        name: "Codeforces",
        subtitle: "Competitive Programming",
        rating: "1228",
        solved: "162",
        color: "#73BCE8",
        accent: "rgba(115, 188, 232, 0.14)",
        icon: Trophy,
        profile: "https://codeforces.com/profile/Swapneel1421",
        tag: "CONTEST PARTICIPANT",
    },
];

function PlatformCard({ platform }) {
    const Icon = platform.icon;

    return (
        <div
            className={`dsa-platform-card ${platform.id}`}
            style={{
                "--platform-color": platform.color,
                "--platform-glow": platform.accent,
            }}
        >
            <div className="platform-card-top">
                <div className="platform-icon">
                    <Icon size={23} />
                </div>

                <span className="platform-tag">{platform.tag}</span>
            </div>

            <div className="platform-heading">
                <div>
                    <h3>{platform.name}</h3>
                    <p>{platform.subtitle}</p>
                </div>

                <a
                    href={platform.profile}
                    target="_blank"
                    rel="noreferrer"
                    className="platform-link"
                    aria-label={`Visit ${platform.name} profile`}
                >
                    <ExternalLink size={17} />
                </a>
            </div>

            <div className="platform-rating">
                <span className="platform-label">CURRENT RATING</span>
                <div className="rating-value">
                    {platform.rating}
                    <span>pts</span>
                </div>
            </div>

            <div className="platform-divider" />

            <div className="platform-solved">
                <div>
                    <span className="platform-label">PROBLEMS SOLVED</span>
                    <strong>{platform.solved}</strong>
                </div>

                <div className="solved-icon">
                    <Target size={21} />
                </div>
            </div>

            <div className="platform-card-glow" />
        </div>
    );
}

export default function DSA() {
    return (
        <section className="dsa-section" id="dsa">
            <div className="dsa-background">
                <div className="dsa-glow dsa-glow-one" />
                <div className="dsa-glow dsa-glow-two" />
                <div className="dsa-grid-pattern" />
            </div>

            <div className="dsa-container">
                <div className="dsa-header">
                    <div>
                        <div className="dsa-eyebrow">
                            <span className="dsa-eyebrow-line" />
                            <span>04 / BEYOND THE CODE</span>
                        </div>

                        <h2 className="dsa-title">
                            The art of <span>problem solving.</span>
                        </h2>

                        <p className="dsa-subtitle">
                            Every problem solved is another step towards
                            becoming a better problem solver.
                        </p>
                    </div>

                    <div className="dsa-header-icon">
                        <Zap size={27} />
                        <span>THINK. SOLVE. REPEAT.</span>
                    </div>
                </div>

                <div className="dsa-overview">
                    <div className="dsa-overview-card">
                        <div className="overview-icon">
                            <Code2 size={21} />
                        </div>

                        <div>
                            <span>TOTAL PROBLEMS SOLVED</span>
                            <strong>852</strong>
                        </div>
                    </div>

                    <div className="dsa-overview-card">
                        <div className="overview-icon">
                            <Trophy size={21} />
                        </div>

                        <div>
                            <span>PLATFORMS</span>
                            <strong>02</strong>
                        </div>
                    </div>

                    <div className="dsa-overview-card">
                        <div className="overview-icon">
                            <Flame size={21} />
                        </div>

                        <div>
                            <span>FOCUS</span>
                            <strong>Consistency</strong>
                        </div>
                    </div>
                </div>

                <div className="dsa-platforms">
                    {platforms.map((platform) => (
                        <PlatformCard
                            key={platform.id}
                            platform={platform}
                        />
                    ))}
                </div>

                <div className="dsa-bottom">
                    <div className="dsa-bottom-line" />

                    <div className="dsa-bottom-content">
                        <TrendingUp size={17} />
                        <span>
                            THE JOURNEY DOESN'T END AT THE RATING.
                        </span>
                    </div>

                    <div className="dsa-bottom-line" />
                </div>
            </div>
        </section>
    );
}
