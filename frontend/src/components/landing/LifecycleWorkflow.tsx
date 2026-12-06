import {
  ShieldAlert,
  GitBranch,
  RotateCcw,
  FileCode,
  TerminalSquare,
  RefreshCw,
  ShieldCheck,
  FileCheck2,
} from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Input Guardrails",
    desc: "Screens incoming prompts for injection and jailbreaks while scanning for high-entropy secrets (> 4.5).",
    icon: ShieldAlert,
  },
  {
    number: "02",
    title: "Supervisor Routing",
    desc: "Fast classification routes tasks into DIRECT, CODE_ONLY, RESEARCH_ONLY, or RESEARCH_AND_CODE.",
    icon: GitBranch,
  },
  {
    number: "03",
    title: "Plan Reflection & Dispatch",
    desc: "Pre-execution plan reflection scrutinizes tool calls and enforces PLAN/ACT permission rules before execution.",
    icon: RotateCcw,
    highlight: true,
  },
  {
    number: "04",
    title: "Hash-Verified Editing",
    desc: "Applies atomic code_tool diffs with whole-file SHA-256 checks, checkpoints, and conflict recovery.",
    icon: FileCode,
  },
  {
    number: "05",
    title: "Docker Sandbox Execution",
    desc: "Runs execute_command in a capability-dropped ubuntu:22.04 container with CPU, RAM, and PID limits.",
    icon: TerminalSquare,
  },
  {
    number: "06",
    title: "Verification & Repair",
    desc: "DebuggingAgent and VerificationRunner run checks with up to 2 bounded repair-and-retest rounds.",
    icon: RefreshCw,
  },
  {
    number: "07",
    title: "Output Guardrails",
    desc: "Validates candidate responses before display to block internal reasoning or secret leaks.",
    icon: ShieldCheck,
  },
  {
    number: "08",
    title: "Evaluation & Evidence",
    desc: "Checks workspace stability, records compact evaluation summaries, and exports redacted evidence bundles.",
    icon: FileCheck2,
  },
];

export function LifecycleWorkflow() {
  return (
    <section id="workflow" className="border-t border-neutral-900 bg-[#070707] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 rounded border border-neutral-800 bg-[#0d0d0d] px-2.5 py-1 font-mono text-[11px] text-neutral-400">
            <span>Cosmos Execution Pipeline</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            End-to-end guarded execution pipeline.
          </h2>
          <p className="text-sm text-neutral-400">
            From input guardrails and supervisor routing to hash-verified edits, Docker sandboxing,
            automated verification, and output screening.
          </p>
        </div>

        {/* 8-step grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className={`relative rounded border p-4 transition-all ${
                  step.highlight
                    ? "border-neutral-700 bg-[#0f0f0f] shadow-lg shadow-black/50"
                    : "border-neutral-900 bg-[#0a0a0a] hover:border-neutral-800"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-semibold text-neutral-500">
                    {step.number}
                  </span>
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded border ${
                      step.highlight
                        ? "border-neutral-700 bg-neutral-800 text-white"
                        : "border-neutral-800 bg-[#121212] text-neutral-400"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                </div>
                <h3 className="font-semibold text-neutral-200 text-sm mb-1.5">{step.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
