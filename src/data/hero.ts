/** The introduction, and the patch panel in the Skills section. */
export const hero = {
  badge: "Nearly 5 years of experience",
  greeting: "Hi, I'm",
  /** These take turns under the name. */
  roles: ["Full Stack Engineer", "POD Leader", "LLM & MCP Integrator", "Microservices Developer"],
  intro: "I build enterprise platforms with React, Node.js and TypeScript, and connect them to LLMs through tool calling, MCP and RAG.",
  buttons: { contact: "Get in touch", projects: "View projects", resume: "Resume" },
  globeHint: "Drag to spin. Pick a skill to see where I've used it.",

  panel: {
    intro: "Plug in a technology and cables run to every job and project where I've used it. Click a socket, or drag its cable across.",
    techLabel: "Technologies",
    workLabel: "Jobs and projects",
    /**
     * The sockets on the left. Connections are found automatically: a cable appears wherever
     * the name is mentioned in experience.ts or projects.ts, including their `tech` lists. Names with no match are left out.
     */
    sockets: [
      "React.js", "Gatsby", "TypeScript", "Node.js", "NestJS", "SQL", "MongoDB", "Kafka", "RabbitMQ",
      "n8n", "Zapier", "Kubernetes", "Contentful", "Strapi", "LLM", "MCP", "Tool Calling", "RAG",
    ],
    /** Which job or project is plugged in when the page opens. Uses its id. */
    startWith: "property-platform",
  },
};
