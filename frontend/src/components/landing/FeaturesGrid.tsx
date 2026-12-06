import { Cpu, ShieldCheck, Terminal, CheckCircle2, History, Cloud } from "lucide-react";

const FEATURES = [
  {
    icon: Cpu,
    title: "Multi-Model Cosmos Engine",
    description:
      "First-class routing across Google, OpenAI (Responses API), and Anthropic (Messages API) with /model, /provider, and /reasoning switching mid-session.",
  },
  {
    icon: ShieldCheck,
    title: "Dual Guardrails & Secret Scanner",
    description:
      "Combines Shannon entropy (> 4.5) and pattern-based secret scanning with provider-backed input and output safety classification.",
  },
  {
    icon: Terminal,
    title: "Docker Sandbox Isolation",
    description:
      "execute_command runs inside a capability-dropped, non-root ubuntu:22.04 container with CPU, RAM, PID, and timeout limits managed by Bun.",
  },
  {
    icon: CheckCircle2,
    title: "Automated Verification & Repair",
    description:
      "Zero-config or rexa.verify.json checks executed by VerificationRunner, with DebuggingAgent running up to 2 bounded repair rounds.",
  },
  {
    icon: History,
    title: "Live Activity, Checkpoints & Eval",
    description:
      "Expand live routing with Ctrl+O, inspect /diff or restore with /undo, and export redacted evidence bundles with /evaluation-export.",
  },
  {
    icon: Cloud,
    title: "Cloud Memory & Cross-Session Auth",
    description:
      "Authenticate with rexa login to retain explicit user preferences across sessions via save_memory and search_memory.",
  },
];

export function FeaturesGrid() {
  return (
    <section id="features" className="border-t border-neutral-900 bg-[#050505] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 rounded border border-neutral-800 bg-[#0d0d0d] px-2.5 py-1 font-mono text-[11px] text-neutral-400">
            <span>Key Capabilities</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Engineered for safe autonomous execution.
          </h2>
          <p className="text-sm text-neutral-400">
            Built on Bun with SSRF-safe web retrieval, hash-verified file editing, and OS-native
            credential storage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="group rounded border border-neutral-900 bg-[#0a0a0a] p-5 transition-all hover:border-neutral-800 hover:bg-[#0c0c0c]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded border border-neutral-800 bg-[#121212] text-neutral-300 group-hover:border-neutral-700 group-hover:text-white transition-colors mb-4">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="font-semibold text-neutral-100 text-sm mb-2">{feature.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
