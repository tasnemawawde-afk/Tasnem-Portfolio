export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface ExternalLink {
  href: string;
  label: string;
}

export interface ProjectHighlight {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  domain: string;
  highlights?: ProjectHighlight[];
  externalLink?: ExternalLink;
  image?: ProjectImage;
}

export const projects: Project[] = [
  {
    id: "asyncproof",
    title: "AsyncProof – AI-Assisted Formal Verification of Asynchronous Controllers",
    description:
      "Built an open-source tool that converts timing diagrams of asynchronous controllers (for example the bit-cycle control of an asynchronous SAR ADC) into Signal Transition Graphs, verifies them formally with Workcraft (consistency, deadlock freedom, output persistency, complete state coding) and synthesises the control logic. Every failure comes with a plain explanation, a state table and a counterexample trace, and for state-coding failures the tool proposes fixes that are re-verified before they are shown; one click applies a fix and re-runs verification. Built an independent Python STG checker cross-validated against Workcraft, with 470+ automated tests, bug-injection (mutation) testing and end-to-end tests in Docker. A feasibility study showed that a single misread causal arrow passes every formal check yet yields a different circuit, which led to a human confirmation step and an extraction-accuracy benchmark: on 22 diagrams, an improved prompt raised arc accuracy from 30% to 51%, and every misreading was caught before verification. Developed spec-first with an AI coding agent, reviewing its output through testing.",
    technologies: [
      "Python",
      "Workcraft",
      "Formal verification",
      "Signal Transition Graphs",
      "React",
      "Docker",
      "LLM agents",
    ],
    domain: "Formal Verification / Asynchronous Design",
    highlights: [
      { value: "5", label: "Formal properties" },
      { value: "470+", label: "Automated tests" },
      { value: "2", label: "Independent checkers" },
    ],
  },
  {
    id: "adc-two-step",
    title: "Two-Step Time-Domain ADC with Delay-Tracking SAR TDC",
    description:
      "Designed and simulated a 6-bit Time-Domain ADC in 14nm CMOS using Cadence Virtuoso. Implemented Sample & Hold, VTC, and Delay-Tracking SAR TDC blocks. Performed transient and corner simulations to investigate timing behaviour and validate performance against design specifications. Achieved 1.25 GS/s throughput, 7.4 mW power consumption, and 50 dB SNDR.",
    technologies: [
      "Cadence Virtuoso",
      "14nm CMOS",
      "Circuit simulation",
      "ADC",
      "VTC",
      "TDC",
    ],
    domain: "VLSI / Mixed-Signal IC Design",
    highlights: [
      { value: "1.25 GS/s", label: "Throughput" },
      { value: "7.4 mW", label: "Power" },
      { value: "50 dB", label: "SNDR" },
      { value: "14 nm", label: "CMOS node" },
    ],
  },
  {
    id: "mems-optical",
    title: "MEMS-Based Optical System",
    description:
      "Designed and analysed an electromagnetically actuated MEMS micromirror for high-speed beam steering. Developed electro-mechanical models using COMSOL and MATLAB, and validated simulation results against analytical calculations. Achieved ±10° tilt, >100 kHz resonance frequency, and <10 µs response time.",
    technologies: [
      "COMSOL Multiphysics",
      "MATLAB",
      "MEMS",
      "Electromagnetic actuation",
    ],
    domain: "MEMS / Optical Systems",
    highlights: [
      { value: "±10°", label: "Tilt angle" },
      { value: ">100 kHz", label: "Resonance" },
      { value: "<10 µs", label: "Response time" },
    ],
  },
  {
    id: "ai-recruitment-platform",
    title: "AI-Powered Recruitment Platform (AI Engineer Career Accelerator, in progress)",
    description:
      "Developing, as part of a team in the AI Engineer Career Accelerator Program, a platform for CV analysis, candidate-job matching, gap identification and tailored recommendations. Applying LLMs, agentic AI concepts, document processing, information retrieval and AI-assisted development within a team-based engineering project.",
    technologies: [
      "LLMs",
      "Agentic AI",
      "Document processing",
      "Information retrieval",
      "AI-assisted development",
    ],
    domain: "AI Engineering",
  },
  {
    id: "mcp-python-sdk-contribution",
    title: "Open-Source Contribution – MCP Python SDK",
    description:
      "Found and reported a cross-platform bug in the official Model Context Protocol Python SDK: DirectoryResource returned file listings with Windows path separators and in filesystem-dependent order, so the same folder looked different to AI clients on Windows and Linux. Reproduced the bug on Windows, built a fix that returns sorted, forward-slash paths, and added 7 unit tests for a class that previously had none, verified with pytest, ruff and pyright. The bug was independently reproduced by another contributor on macOS.",
    technologies: ["Python", "pytest", "Model Context Protocol", "Open source", "Git & GitHub"],
    domain: "Open Source / AI Tooling",
    highlights: [
      { value: "#3589", label: "Issue reported" },
      { value: "7", label: "Unit tests added" },
    ],
    externalLink: {
      href: "https://github.com/modelcontextprotocol/python-sdk/issues/3589",
      label: "View the issue on GitHub",
    },
  },
];
