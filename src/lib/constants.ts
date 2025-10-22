import { PlaceHolderImages } from "@/lib/placeholder-images";
import { 
  BarChart, 
  Bot, 
  BrainCircuit, 
  ClipboardList, 
  Cpu, 
  Database, 
  Feather, 
  FileText, 
  Github, 
  Globe, 
  Linkedin, 
  RefreshCw, 
  Search, 
  Sparkles, 
  Target, 
  Twitter, 
  Workflow 
} from "lucide-react";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/abstract", label: "Abstract" },
  { href: "/problem", label: "Problem" },
  { href: "/objectives", label: "Objectives" },
  { href: "/solution", label: "Solution" },
  { href: "/features", label: "Features" },
  { href: "/team", label: "Team" },
  { href: "/demo", label: "Demo" },
];

export const SOCIAL_LINKS = [
  { href: "#", icon: Twitter },
  { href: "https://github.com/firebase/genkit", icon: Github },
  { href: "#", icon: Linkedin },
];

export const ABSTRACT_TEXT = "The rapid pace of innovation necessitates that startups and investors conduct thorough, real-time market and competitor analysis. Traditional methods are often manual, time-consuming, and struggle to keep up with the dynamic digital landscape. This project introduces an Agentic Startup Research Assistant, a novel system leveraging a multi-agent Retrieval-Augmented Generation (RAG) framework. The system automates the collection, synthesis, and analysis of intelligence by dynamically planning tasks and deploying specialized agents for competitor scouting, technology mining, and trend scraping. Key features include a hybrid retrieval system for comprehensive data gathering, a memory-augmented Q&A module for contextual understanding, and a self-improving feedback loop for continuous performance enhancement. The assistant delivers structured, actionable insights, aiming to significantly reduce research time and improve decision-making accuracy for startup ventures.";

export const PROBLEM_TEXT = "Startups and investors face a critical challenge: conducting timely and comprehensive market and competitor analysis. Existing methods are slow, labor-intensive, and often fail to capture the full spectrum of real-time data from diverse online sources. This gap can lead to missed opportunities, poor strategic decisions, and a weakened competitive position. There is a pressing need for an automated, intelligent system that can navigate the vast digital landscape to deliver accurate, up-to-date, and actionable insights.";

export const OBJECTIVES = [
  {
    icon: Bot,
    title: "Automate Intelligence Gathering",
    description: "Develop a multi-agent system to automate the discovery and collection of data from various sources.",
  },
  {
    icon: BrainCircuit,
    title: "Dynamic Task Planning",
    description: "Implement an intent parser and dynamic task planner to generate and adapt research strategies in real-time.",
  },
  {
    icon: Search,
    title: "Enhance Data Retrieval",
    description: "Build a hybrid retrieval system combining dense and sparse methods for more relevant and comprehensive search results.",
  },
  {
    icon: RefreshCw,
    title: "Enable Self-Improvement",
    description: "Integrate a memory and feedback loop to allow the system to learn from interactions and continuously improve its accuracy.",
  },
  {
    icon: BarChart,
    title: "Deliver Actionable Insights",
    description: "Produce structured, easy-to-digest outputs like reports and summaries to support strategic decision-making.",
  },
  {
    icon: Sparkles,
    title: "Improve Research Efficiency",
    description: "Significantly reduce the time and effort required for market and competitor analysis.",
  },
];

export const SOLUTION_STEPS = [
    {
      icon: Target,
      title: "Intent Parser",
      description: "Interprets the user's initial query to understand the core research intent and goals."
    },
    {
      icon: ClipboardList,
      title: "Dynamic Task Planner",
      description: "Generates a multi-step research plan, breaking down the query into a series of tasks for the agentic team."
    },
    {
      icon: Workflow,
      title: "Orchestrator & Agentic Team",
      description: "Assigns tasks to specialized agents: Competitor Scout (business data), Tech & Paper Miner (academic/tech sources), and Trend Scraper (market trends)."
    },
    {
      icon: Database,
      title: "Memory Loop",
      description: "Stores and retrieves information from past interactions, providing context and improving the coherence of research over time."
    },
    {
      icon: Feather,
      title: "Feedback Loop",
      description: "Allows the system to self-correct and refine its strategies based on the outcomes of its research tasks, ensuring continuous improvement."
    },
];

export const KEY_FEATURES = [
  {
    icon: Cpu,
    title: "Dynamic Planning & Orchestration",
    description: "An intelligent orchestrator dynamically creates and assigns tasks to a team of specialized AI agents, adapting the research strategy in real-time."
  },
  {
    icon: Search,
    title: "Hybrid Retrieval (Dense + Sparse)",
    description: "Combines semantic and keyword-based search to ensure comprehensive and highly relevant data is retrieved from a wide array of sources."
  },
  {
    icon: BrainCircuit,
    title: "Memory-Augmented Q&A",
    description: "A sophisticated memory system allows for contextual follow-up questions, providing deeper, more nuanced insights over time."
  },
  {
    icon: RefreshCw,
    title: "Self-Improving Feedback Loop",
    description: "The system learns from each interaction, continuously refining its strategies and improving the accuracy of its outputs."
  },
{
    icon: FileText,
    title: "Structured Outputs",
    description: "Generates clean, well-organized reports, summaries, and data visualizations, making complex information easy to understand and act upon."
  },
  {
    icon: Globe,
    title: "Multi-Source Data Synthesis",
    description: "Aggregates and synthesizes information from company websites, academic papers, news articles, and social trends for a holistic market view."
  }
];

export const CONCLUSION_TEXT = "The Agentic Startup Research Assistant represents a significant leap forward in automated market intelligence. By harnessing a dynamic multi-agent RAG architecture, the system offers a powerful, efficient, and scalable solution to the challenges of modern research. It empowers startups and investors to make faster, more informed decisions, fostering innovation and enhancing competitive advantage in a rapidly evolving landscape. Future work will focus on expanding the agent team's capabilities and refining the self-improvement mechanisms for even greater accuracy and insight.";


export const TEAM_MEMBERS = [
  {
    name: "Alex Chen",
    role: "AI Architect & Lead Developer",
    image: PlaceHolderImages.find(p => p.id === "team-member-1")?.imageUrl || '',
  },
  {
    name: "Sarah Rodriguez",
    role: "RAG & NLP Specialist",
    image: PlaceHolderImages.find(p => p.id === "team-member-2")?.imageUrl || '',
  },
  {
    name: "Ben Carter",
    role: "Backend & Agentic Systems Engineer",
    image: PlaceHolderImages.find(p => p.id === "team-member-3")?.imageUrl || '',
  },
  {
    name: "Emily White",
    role: "UI/UX & Frontend Developer",
    image: PlaceHolderImages.find(p => p.id === "team-member-4")?.imageUrl || '',
  },
];
