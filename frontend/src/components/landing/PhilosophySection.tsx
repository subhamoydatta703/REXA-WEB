import { Cpu, FileCheck, Layers, Sparkles, Workflow } from "lucide-react";

export function PhilosophySection() {
  return (
    <section id="philosophy" className="border-t border-neutral-900 bg-[#050505] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column: Overview */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 rounded border border-neutral-800 bg-[#0d0d0d] px-2.5 py-1 font-mono text-[11px] text-neutral-400">
              <Sparkles className="h-3 w-3 text-neutral-300" />
              <span>Cosmos Architecture</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Multi-model routing with zero hidden lock-in.
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Every model-backed subsystem—Agent, ResearchAgent, DebuggingAgent, Supervisor,
              Input/Output Guardrails, reflection, and compaction—routes through a single
              LLMProvider abstraction. Each task locks an immutable provider, model, and reasoning
              snapshot for deterministic execution.
            </p>
            <div className="pt-2">
              <div className="rounded border border-neutral-800/90 bg-[#0a0a0a] p-4 text-xs space-y-2">
                <div className="flex items-center gap-2 font-mono text-neutral-200 font-semibold">
                  <Workflow className="h-3.5 w-3.5 text-neutral-400" />
                  <span>Supervisor Routing &amp; Reflection</span>
                </div>
                <p className="text-neutral-400 leading-normal">
                  The Supervisor classifies requests into DIRECT, CODE_ONLY, RESEARCH_ONLY, or
                  RESEARCH_AND_CODE workflows. Before executing any tool call, REXA reflects on its
                  proposed plan and validates dispatch rules.
                </p>
              </div>
            </div>
          </div>

          {/* Right column: 4 Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded border border-neutral-900 bg-[#0a0a0a] p-5 space-y-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded border border-neutral-800 bg-[#111111] text-neutral-300">
                <Cpu className="h-4 w-4" />
              </div>
              <h3 className="font-semibold text-neutral-100 text-sm">3-Provider Model Catalog</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Switch seamlessly across Google (gemini-3.8-flash, gemini-4-carbon, gemini-4-neon,
                gemini-4-hydrogen), OpenAI (gpt-6.2-sol, gpt-6.1-terra, gpt-6-luna), and Anthropic
                (claude-sonnet-5-5, claude-opus-5-5, claude-haiku-5-5).
              </p>
            </div>

            <div className="rounded border border-neutral-900 bg-[#0a0a0a] p-5 space-y-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded border border-neutral-800 bg-[#111111] text-neutral-300">
                <span className="font-mono text-xs font-bold text-neutral-300">TAB</span>
              </div>
              <h3 className="font-semibold text-neutral-100 text-sm">Enforced PLAN / ACT Modes</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Toggle instantly with Tab. PLAN mode enforces a read-and-web-only allowlist at
                dispatch; ACT mode enables full implementation with reflection and permission checks.
              </p>
            </div>

            <div className="rounded border border-neutral-900 bg-[#0a0a0a] p-5 space-y-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded border border-neutral-800 bg-[#111111] text-neutral-300">
                <FileCheck className="h-4 w-4" />
              </div>
              <h3 className="font-semibold text-neutral-100 text-sm">Hash-Verified Editing</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Whole-file SHA-256 verification, batch validation, checkpoints, /diff, /undo, and
                stale-file conflict recovery prevent blind overwrites.
              </p>
            </div>

            <div className="rounded border border-neutral-900 bg-[#0a0a0a] p-5 space-y-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded border border-neutral-800 bg-[#111111] text-neutral-300">
                <Layers className="h-4 w-4" />
              </div>
              <h3 className="font-semibold text-neutral-100 text-sm">Specialized Agents</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                ResearchAgent conducts read-only web research, CodingAgent executes up to 60 steps,
                and DebuggingAgent runs up to 2 bounded repair-and-retest rounds.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
