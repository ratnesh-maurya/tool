export interface Tool {
  name: string;
  /** Short description shown on the card */
  description: string;
  /** Longer description used in structured data / SEO */
  longDescription: string;
  url: string;
  emoji: string;
  color: string;
  accent: string;
  tag: string;
  /** Keywords from the live site — used in JSON-LD */
  keywords: string[];
}

export const tools: Tool[] = [
  {
    name: "JSONic",
    description: "Format, validate & convert JSON — free, in-browser",
    longDescription:
      "Free online JSON tools: format, validate, minify, compare, and convert JSON to TypeScript & Go types. Includes JSONPath queries and an interactive tree view. No sign-up required.",
    url: "https://jsonic.ratnesh-maurya.com/",
    emoji: "🔧",
    color: "#3b82f6",
    accent: "#93c5fd",
    tag: "Developer Tool",
    keywords: ["JSON formatter", "JSON validator", "JSON converter", "JSONPath", "TypeScript types"],
  },
  {
    name: "Tracker",
    description: "Track habits, sleep, expenses & daily journal",
    longDescription:
      "Free personal life tracker — track habits & streaks, sleep patterns, Indian meals & calories, study hours, expenses, and daily journal entries. GitHub-style activity calendar, installable as a PWA.",
    url: "https://tracker.ratnesh-maurya.com/",
    emoji: "📊",
    color: "#8b5cf6",
    accent: "#c4b5fd",
    tag: "Productivity",
    keywords: ["habit tracker", "sleep tracker", "expense tracker", "daily journal", "PWA"],
  },
  {
    name: "MD Converter",
    description: "Paste text, get clean Markdown — instantly",
    longDescription:
      "Paste any text — notes, docs, code, articles — and MD Converter instantly converts it into clean, structured Markdown with real-time split-pane preview. Auto-detects headings, lists, code blocks, and tables.",
    url: "https://mdconverter.ratnesh-maurya.com/",
    emoji: "📝",
    color: "#f59e0b",
    accent: "#fcd34d",
    tag: "Utility",
    keywords: ["markdown converter", "text to markdown", "markdown editor", "plain text to markdown"],
  },
  {
    name: "NPM Compare",
    description: "Compare npm packages by size, downloads & metadata",
    longDescription:
      "Compare npm, Go, and Elixir Hex packages side by side — bundle size, download trends, version history, and dependencies. Make faster, more informed dependency decisions.",
    url: "https://npm-compare.ratnesh-maurya.com/",
    emoji: "📦",
    color: "#ef4444",
    accent: "#fca5a5",
    tag: "Developer Tool",
    keywords: ["npm compare", "npm package comparison", "package size", "download trends", "npm stats"],
  },
  {
    name: "Elixir ↔ JSON",
    description: "Convert Elixir maps to JSON and generate defstructs",
    longDescription:
      "Convert Elixir maps to JSON, JSON to Elixir maps, and JSON to defstruct — all in your browser. Supports atom keys, string keys, nested maps, tuples, atoms, and nil. Free, no sign-up.",
    url: "https://elixir.ratnesh-maurya.com/",
    emoji: "⚡",
    color: "#ec4899",
    accent: "#f9a8d4",
    tag: "Developer Tool",
    keywords: ["Elixir JSON converter", "Elixir map to JSON", "defstruct generator", "Elixir tools"],
  },
  {
    name: "Blog",
    description: "Deep dives on backend, distributed systems & AI",
    longDescription:
      "Practical notes on backend architecture, distributed systems, and AI engineering. Browse deep dives, cheatsheets, TILs, and technical term definitions. Written by Ratnesh Maurya.",
    url: "https://blog.ratnesh-maurya.com/",
    emoji: "✍️",
    color: "#14b8a6",
    accent: "#5eead4",
    tag: "Writing",
    keywords: ["backend engineering", "distributed systems", "AI engineering", "system design", "technical blog"],
  },
];
