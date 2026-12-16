
import patchpilotImage from "../images/patchpilot-home.png";
import fixitImage from "../images/fixit-home.png";
import lofidImage from "../images/lofid-home.png";
import erpImage from "../images/erp-home.png"

const projects = [
    {
        id: 1,
        name: "PatchPilot",
        category: "AI / DEVELOPER TOOLS",
        description:
            "An AI-powered code review platform that helps developers write cleaner, better and more efficient code. Analyse code quality, debug errors and evaluate competitive programming solutions using AI.",
        image: patchpilotImage,
        github: "https://github.com/Swapneel14/PatchPilot",
        demo: "https://patch-pilot-47ab.vercel.app/",
        technologies: [
            "React",
            "Vite",
            "Tailwind CSS",
            "FastAPI",
            "LangChain",
            "Groq",
        ],
    },

    {
        id: 2,
        name: "FixIt",
        category: "AI / LOCAL SERVICES",
        description:
            "An AI-powered local service platform that connects users with reliable nearby professionals based on service type and location. Built with MERN, LangChain and LLMs, it offers intelligent request understanding, provider recommendations, quote comparison and real-time job tracking.",
        image: fixitImage,
        github: "https://github.com/Swapneel14/FixIt",
        demo: "",
        technologies: [
            "MongoDB",
            "Express.js",
            "React",
            "Node.js",
            "LangChain",
            "LLMs",
            "FAST API",
            "Redis",
            "BullMQ"
        ],
    },

    {
        id: 3,
        name: "Lofid",
        category: "SOCIAL / COMMUNICATION",
        description:
            "A social and communication platform focused on bringing people together through meaningful digital interactions.",
        image: lofidImage,
        github: "https://github.com/Swapneel14/Lofid",
        demo: "https://lofid-frontend-taupe.vercel.app/",
        technologies: ["React","Javascript","NodeJS","WebSockets","MongoDB"],
    },

    {
        id: 4,
        name: "Engineering ERP",
        category: "SOFTWARE / ERP",
        description:
            "An enterprise management system designed to streamline engineering-related workflows, information and administrative operations.",
        image: erpImage,
        github: "https://github.com/legendarytrio-ssa/vikram-engineering-erp",
        demo: "https://vikram-engineering-erp-zq4i.vercel.app/",
        technologies: ["React","Vite","Tailwind CSS","Node.js","Express.js","MongoDB","Mongoose","JavaScript","REST APIs","Tigris Object Storage","AWS S3","JWT Authentication",],
    },
];

export default projects;
