export type Art = "chat" | "buildings" | "payments" | "pages" | "tokens" | "vectors";

export type Project = {
  /** Used in links. */
  id: string;
  title: string;
  /** Picture on the card: "chat", "buildings", "payments", "pages", "tokens" or "vectors". */
  art: Art;
  /** Name on the patch panel. */
  short: string;
  category: string;
  summary: string;
  role: string;
  details: string[];
  tech: string[];
  /** Optional links. Leave "" to hide. */
  github: string;
  demo: string;
};

export const projects: { heading: string; intro: string; items: Project[] } = {
  heading: "Featured projects",
  intro: "AI tools I've built, and the production systems I've worked on.",
  /** The first two get the large cards. */
  items: [
    {
      id: "ai-chatbot",
      art: "chat",
      title: "AI Chatbot with Tool Calling & MCP",
      short: "AI chatbot",
      category: "AI",
      summary: "A chatbot that can act, not just answer. It calls tools through the Model Context Protocol to fetch what it needs.",
      role: "Creator",
      details: [
        "Built the tool-calling flow, so the model chooses the right tool for each question.",
        "Exposed the tools through MCP, so new ones can be added without changing the chat logic.",
      ],
      tech: ["Tool Calling", "MCP", "LLM"],
      github: "",
      demo: "",
    },
    {
      id: "property-platform",
      art: "buildings",
      title: "Property Management Platform",
      short: "Property platform",
      category: "Enterprise",
      summary: "An enterprise real estate product supporting about 1 million units, 2 million residents and 48,000 properties.",
      role: "Full Stack Engineer & POD Leader",
      details: [
        "Backend services in Node.js and NestJS across a distributed monolith and 14 microservices.",
        "RabbitMQ for internal messaging and Kafka for external event-driven integrations.",
        "LLM-based parsing of resident documents into vector databases.",
        "Bulk import pipelines and resident checklists that streamline move-ins.",
      ],
      tech: ["Node.js", "NestJS", "React.js", "MongoDB", "SQL", "Kafka", "RabbitMQ", "Kubernetes", "n8n"],
      github: "",
      demo: "",
    },
    {
      id: "payment-gateway",
      art: "payments",
      title: "Payment Gateway Backend",
      short: "Payment gateway",
      category: "FinTech",
      summary: "Backend APIs for a payment gateway, built to keep balances correct when many payments happen at once.",
      role: "Backend Engineer",
      details: [
        "Moved balance calculations into stored procedures, which resolved critical mismatches.",
        "Used database transactions to keep concurrent balance updates atomic.",
        "Cut slow API responses from approximately 17 seconds to nearly 1 second.",
      ],
      tech: ["Node.js", "SQL", "Stored Procedures", "Kubernetes"],
      github: "",
      demo: "",
    },
    {
      id: "marketing-platforms",
      art: "pages",
      title: "CMS-Driven Marketing Platforms",
      short: "Marketing sites",
      category: "Web & CMS",
      summary: "React and Gatsby marketing sites that content teams can run without a developer.",
      role: "Frontend Engineer",
      details: [
        "Contentful architecture supporting 50+ content types.",
        "Reusable UI system built with Styled Components and Storybook.",
        "HubSpot lead capture and privacy-focused Matomo analytics.",
      ],
      tech: ["React.js", "Gatsby", "Contentful", "Styled Components", "HubSpot"],
      github: "",
      demo: "",
    },
    {
      id: "token-lab",
      art: "tokens",
      title: "Token Lab",
      short: "Token Lab",
      category: "AI",
      summary: "A tool we built to inspect how an LLM turns text into tokens.",
      role: "Co-developer",
      details: [],
      tech: ["Tokenization", "LLM"],
      github: "",
      demo: "",
    },
    {
      id: "similarity-lab",
      art: "vectors",
      title: "Cosine Similarity Lab",
      short: "Similarity Lab",
      category: "AI",
      summary: "A tool we built to explore the vector similarity behind semantic search and RAG.",
      role: "Co-developer",
      details: [],
      tech: ["Vectors", "Cosine Similarity", "RAG"],
      github: "",
      demo: "",
    },
  ],
};
