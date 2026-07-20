export const projects = [
  {
    title: "IOGarden",
    description:
      "A geospatial, AI-assisted gardening app that maps plant sightings, identifies species from photos, and generates local care plans.",
    tools: [
      "React",
      "TypeScript",
      "Flask",
      "MongoDB GeoJSON",
      "Mapbox",
      "Gemini",
      "PlantNet",
      "OpenWeather",
    ],
    skills: [
      "full-stack development",
      "API integration",
      "geospatial data modeling",
      "AI-assisted workflows",
    ],
    role:
      "Contributed to the frontend experience and backend integration for plant identification, map-based discovery, and local weather-aware recommendations.",
    outcome:
      "Produced a functional hackathon prototype with a Devpost submission that demonstrates how image recognition, mapping, and local climate data can support plant care decisions.",
    reflection:
      "This project strengthened my ability to combine multiple APIs into one user flow and reinforced the importance of turning technical features into clear, useful outcomes.",
    links: [
      { label: "Devpost", href: "https://devpost.com/software/iogarden" },
    ],
    image: "/projects/iogarden.png",
    imageAlt: "Screenshot or visual representation of the IOGarden app",
    visualLabel: "Hackathon project",
  },
  {
    title: "deebAiT",
    description:
      "An AI-powered debate platform where players answer open-ended prompts and an AI judge ranks responses on logic, clarity, and creativity.",
    tools: [
      "React",
      "Express",
      "Node.js",
      "MongoDB",
      "Vertex AI",
      "Gemini",
      "Tailwind CSS",
    ],
    skills: [
      "prompt design",
      "backend routing",
      "database design",
      "collaborative development",
    ],
    role:
      "Worked on the application flow and AI judging experience, helping connect user responses to scoring feedback in a fast, playable interface.",
    outcome:
      "Delivered a playable debate app that supports creative competition while making AI scoring more transparent to participants.",
    reflection:
      "The biggest learning was designing around ambiguity: open-ended answers require careful prompt structure, clear UI feedback, and practical expectations for AI output.",
    links: [
      { label: "GitHub", href: "https://github.com/AyanASaiyed/deebAit" },
      { label: "Video", href: "https://youtu.be/RzvjYGeyDzc" },
    ],
    image: "/projects/deebait.png",
    imageAlt: "Screenshot or visual representation of the deebAiT debate app",
    visualLabel: "AI debate app",
  },
  {
    title: "ReadAble",
    description:
      "A Chrome extension that helps students and individuals with disabilities access text-to-speech and readability tools on any webpage.",
    tools: ["React", "JavaScript", "Chrome Extension APIs", "HTML", "CSS"],
    skills: [
      "accessibility",
      "browser APIs",
      "frontend development",
      "user-focused design",
    ],
    role:
      "Helped build the browser extension interface and features that make page content easier to listen to and read.",
    outcome:
      "Created a working accessibility-focused prototype and Devpost submission aimed at reducing barriers for users who need reading support.",
    reflection:
      "ReadAble helped me think more carefully about inclusive design and how small interface decisions can affect whether software is actually usable.",
    links: [
      { label: "Devpost", href: "https://devpost.com/software/readable-wp2mgl" },
    ],
    image: "/projects/readable.png",
    imageAlt: "Screenshot or visual representation of the ReadAble extension",
    visualLabel: "Accessibility extension",
  },
  {
    title: "Gourmet Guide",
    description:
      "A recipe recommendation platform with authentication, dietary filters, and an AI-powered chef for personalized recipe ideas.",
    tools: ["React", "Express.js", "MongoDB", "JavaScript", "REST APIs"],
    skills: [
      "authentication",
      "CRUD workflows",
      "database-backed apps",
      "team-based delivery",
    ],
    role:
      "Contributed to the full-stack application experience, including user flows for filtering recipes and generating personalized suggestions.",
    outcome:
      "Built a course project that connects user preferences to recipe recommendations through a working MERN-style stack.",
    reflection:
      "This project improved my comfort with connecting frontend state, backend endpoints, and persistent data into one coherent application.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/hvpham-yorku/gourmet_guide-group_15",
      },
    ],
    image: "/projects/gourmet-guide.png",
    imageAlt: "Screenshot or visual representation of the Gourmet Guide app",
    visualLabel: "Recipe platform",
  },
];
