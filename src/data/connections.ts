/**
 * The plug-in panel in the Skills section. This file alone decides which cables it shows.
 *
 * Jobs (ids from experience.ts):      indianic, intive, solution-analysts
 * Projects (ids from projects.ts):    ai-chatbot, property-platform, payment-gateway,
 *                                     marketing-platforms, token-lab, similarity-lab
 */
export const panel = {
  intro: "Plug in a technology and cables run to every job and project where I've used it. Click a socket, or drag its cable across.",
  techLabel: "Technologies",
  workLabel: "Jobs and projects",
  /** The job or project that is plugged in when the page opens. */
  startWith: "property-platform",

  /**
   * "Technology": [where you used it]
   * Add or remove an id to add or remove a cable. Add or delete a line to add or remove a technology.
   * They appear on the panel in this order.
   */
  connections: {
    "React.js": ["indianic", "intive", "property-platform", "marketing-platforms"],
    "Gatsby": ["intive", "marketing-platforms"],
    "TypeScript": ["indianic"],
    "Node.js": ["indianic", "solution-analysts", "property-platform", "payment-gateway"],
    "NestJS": ["indianic", "property-platform"],
    "SQL": ["indianic", "solution-analysts", "property-platform", "payment-gateway"],
    "MongoDB": ["indianic", "property-platform"],
    "Kafka": ["indianic", "property-platform"],
    "RabbitMQ": ["indianic", "property-platform"],
    "n8n": ["indianic", "property-platform"],
    "Zapier": ["indianic"],
    "Kubernetes": ["indianic", "solution-analysts", "property-platform", "payment-gateway"],
    "Contentful": ["intive", "marketing-platforms"],
    "Strapi": ["solution-analysts"],
    "LLM": ["indianic", "ai-chatbot", "token-lab"],
    "MCP": ["indianic", "ai-chatbot"],
    "Tool Calling": ["indianic", "ai-chatbot"],
    "RAG": ["similarity-lab"],
  } as Record<string, string[]>,
};
