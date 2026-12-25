/** Name, links, colours, and which sections appear. */
export const site = {
  name: "Punitkumar Tewani",
  shortName: "Punit",
  initials: "PT",
  title: "Full Stack Engineer",
  description:
    "Full Stack Engineer and POD Leader building enterprise platforms with React, Node.js, TypeScript and microservices, plus LLM integrations with tool calling, MCP and RAG.",

  email: "tewanipunitkumar@gmail.com",
  phone: "+91 92655 17932",
  location: "Ahmedabad, India",
  github: "https://github.com/Punit0405",
  linkedin: "https://www.linkedin.com/in/punitkumar-tewani-52829a213",

  /** Replace public/resume.pdf to update the download. */
  resume: "/resume.pdf",

  /** Put a square photo in public/ and set e.g. "/photo.jpg". It appears in the centre of the globe. */
  photo: "",

  /** The three glow colours. Buttons, cables, the globe and every highlight are made from them. */
  colors: ["#ffb14a", "#ff5c93", "#a47bff"],

  /** Drives both the page and the menu. Reorder, rename, or set show: false. */
  sections: [
    { id: "skills", label: "Skills", show: true },
    { id: "about", label: "About", show: true },
    { id: "experience", label: "Experience", show: true },
    { id: "projects", label: "Projects", show: true },
    { id: "contact", label: "Contact", show: true },
  ],

  footer: "Full Stack Engineer building scalable platforms and practical AI tools.",
};
