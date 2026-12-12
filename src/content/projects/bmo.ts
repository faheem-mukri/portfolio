import type { ProjectCaseStudy } from "./types";

export const bmoProject: ProjectCaseStudy = {
  slug: "bmo",
  number: "04",
  title: "BMO",
  category: "AI Companion / Robotics",
  shortDescription:
    "Experimental local-first AI companion inspired by Adventure Time, exploring personality-driven dialogue via Qwen3 + Ollama, persistent memory, voice interaction, and Raspberry Pi hardware.",
  status: {
    label: "Experimental / In Exploration",
    state: "experimental",
    summary:
      "Active experimental R&D project. Local LLM orchestration and persona prompting are under active exploration; hardware robotics and full voice loops remain staged/planned.",
  },
  links: {},
  featuredStack: ["Python", "Qwen3", "Ollama", "Raspberry Pi", "Voice", "Memory"],
  keyAreas: [
    "Local LLM execution",
    "Personality prompting",
    "Persistent memory",
    "Voice interaction",
    "Embedded Raspberry Pi",
    "Physical robotics",
  ],
  bentoVariant: "bmo",
  overview:
    "BMO is an experimental personal engineering project exploring how to bring a character-driven AI companion—inspired by Adventure Time's BMO—into a self-contained, local-first device. Rather than wrapping a cloud API, the project investigates local inference with Qwen3 via Ollama, structured memory persistence, and the path toward voice I/O and physical embodiment on Raspberry Pi.",
  problemAndMotivation: [
    "Most conversational assistants feel stateless, generic, and tied to remote cloud services with recurring API costs and privacy trade-offs.",
    "BMO serves as a sandbox to study stateful companion architecture: maintaining consistent personality traits, recalling prior user context locally, and designing low-latency loops suitable for embedded hardware.",
  ],
  goals: [
    "Run character-consistent inference completely offline using Qwen3 served through Ollama.",
    "Design a persistent memory layer separating short-term conversation buffers from long-term user facts.",
    "Explore modular speech-to-text and text-to-speech pipelines compatible with Raspberry Pi constraints.",
    "Prototype physical enclosure, screen expressions, and basic servo/hardware cues incrementally.",
  ],
  features: [
    {
      title: "Local LLM Inference via Ollama & Qwen3",
      detail:
        "Python orchestration talking to a local Ollama runtime with system-prompt framing tuned for BMO's playful, concise persona.",
      status: "experimental",
    },
    {
      title: "Conversational Context & Memory Architecture",
      detail:
        "Exploring structured memory retrieval and lightweight local persistence so facts carry across separate sessions.",
      status: "experimental",
    },
    {
      title: "Voice Interaction Loop (STT / TTS)",
      detail:
        "Evaluating offline speech recognition and character-suited speech synthesis latency for hands-free dialogue.",
      status: "planned",
    },
    {
      title: "Raspberry Pi & Physical Robotics Embodiment",
      detail:
        "Target hardware integration for facial expression display, microphone/speaker array, and simple physical interactions.",
      status: "planned",
    },
  ],
  stackGroups: [
    {
      layer: "Core Runtime & LLM",
      items: ["Python", "Ollama", "Qwen3 (Local Inference)"],
    },
    {
      layer: "Memory & Orchestration",
      items: ["Structured Prompting", "Local Context Store (Experimental)"],
    },
    {
      layer: "Target Hardware & I/O (Planned)",
      items: ["Raspberry Pi", "Voice Pipeline (STT / TTS)", "Display Expressions", "Robotics"],
    },
  ],
  architecture: {
    summary:
      "Designed as a modular Python loop separating input capture, memory retrieval, local Ollama/Qwen3 inference, and output expression so hardware and voice modules can plug in cleanly as each stage matures.",
    nodes: [
      {
        id: "input",
        label: "Text / Voice Input",
        sublabel: "CLI Prototype (Active) · STT (Planned)",
        layer: "client",
      },
      {
        id: "orchestrator",
        label: "Python Companion Loop",
        sublabel: "Persona Framing · Turn Management",
        layer: "server",
      },
      {
        id: "memory",
        label: "Memory Layer (Experimental)",
        sublabel: "Session Window + Persistent Facts",
        layer: "data",
      },
      {
        id: "ollama",
        label: "Ollama + Qwen3",
        sublabel: "Local Model Execution",
        layer: "worker",
      },
      {
        id: "hardware",
        label: "Raspberry Pi & Body (Planned)",
        sublabel: "Face Display · Audio · Actuators",
        layer: "external",
      },
    ],
    edges: [
      { from: "input", to: "orchestrator", label: "User utterance" },
      { from: "orchestrator", to: "memory", label: "Fetch & store context" },
      { from: "orchestrator", to: "ollama", label: "System + memory + prompt" },
      { from: "ollama", to: "hardware", label: "Response text & mood state" },
    ],
    flowSteps: [
      "User input enters the Python orchestrator (currently text-based; voice STT planned for hardware phase).",
      "The orchestrator queries lightweight local memory for relevant persistent context alongside recent conversation turns.",
      "A structured prompt combining BMO's character constraints, retrieved memory, and user input is sent to Qwen3 via Ollama's local API.",
      "Model output is parsed for dialogue and expression cues—targeted for eventual rendering on a Raspberry Pi screen and TTS output.",
    ],
  },
  engineeringDecisions: [
    {
      decision: "Local inference with Ollama + Qwen3 instead of hosted LLM APIs",
      rationale:
        "An embedded companion should function offline without per-token cloud latency, API keys, or sending household audio/text externally.",
      tradeoff:
        "Model parameter size and context length are constrained by local RAM/compute, especially when targeting Raspberry Pi-class hardware.",
    },
    {
      decision: "Decoupled Python orchestrator ahead of hardware assembly",
      rationale:
        "Validating persona stability, prompt structure, and memory recall in software first prevents hardware integration bugs from masking conversational issues.",
      tradeoff:
        "Physical embodiment and real-time acoustic echo/latency testing remain deferred until the memory and inference pipeline stabilizes.",
    },
  ],
  challengesAndSolutions: [
    {
      challenge: "Keeping character voice consistent across multi-turn conversations",
      rootCause:
        "Small local models tend to drift back toward default assistant phrasing as conversation history grows.",
      solution:
        "Experimenting with concise, reinforced system framing and compact turn summaries rather than unbounded raw transcripts.",
    },
    {
      challenge: "Balancing inference latency against embedded hardware limits",
      rootCause:
        "Voice-based companions feel unresponsive if model generation takes several seconds before speech synthesis begins.",
      solution:
        "Structuring the pipeline around quantized Qwen3 variants via Ollama and streaming token output into sentence-chunked TTS.",
    },
  ],
  screenshots: [],
};
