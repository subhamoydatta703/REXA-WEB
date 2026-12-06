"use client";

import { useEffect, useState } from "react";

const REXA_BLOCK_ASCII = `██████╗ ███████╗██╗  ██╗ █████╗ 
██╔══██╗██╔════╝╚██╗██╔╝██╔══██╗
██████╔╝█████╗   ╚███╔╝ ███████║
██╔══██╗██╔══╝   ██╔██╗ ██╔══██║
██║  ██║███████╗██╔╝ ██╗██║  ██║
╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝`;

interface ToolStep {
  name: string;
  status: "running" | "done";
  time?: string;
  command?: string;
}

const TOOL_STEPS: ToolStep[] = [
  { name: "glob_files", status: "done", time: "0.2s" },
  { name: "read_file", status: "done", time: "0.1s", command: "sha256 verified" },
  { name: "code_tool", status: "done", time: "0.2s", command: "checkpoint #1" },
  { name: "execute_command", status: "done", time: "2.8s", command: "bun run test:core" },
];

export function TerminalPreview() {
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const stepTimers: ReturnType<typeof setTimeout>[] = [];

    TOOL_STEPS.forEach((_, i) => {
      stepTimers.push(
        setTimeout(() => {
          setVisibleSteps(i + 1);
        }, 600 + i * 500)
      );
    });

    stepTimers.push(
      setTimeout(() => {
        setShowResult(true);
      }, 600 + TOOL_STEPS.length * 500 + 400)
    );

    return () => stepTimers.forEach(clearTimeout);
  }, []);

  return (
    <div className="w-full max-w-4xl rounded-lg border border-neutral-800 bg-[#0c0c0c] font-mono text-[13px] shadow-2xl shadow-black/80 overflow-hidden">
      {/* Title bar */}
      <div className="flex h-9 items-center justify-between border-b border-neutral-800/80 bg-[#111] px-4">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        </div>
        <span className="text-[11px] text-neutral-500">rexa-agent v3.0.0 — COSMOS</span>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6 space-y-4 text-neutral-300 leading-relaxed overflow-x-auto text-left">
        {/* Gradient Block ASCII Art */}
        <pre className="bg-gradient-to-r from-sky-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent text-[10px] sm:text-xs leading-[1.15] font-bold select-none whitespace-pre">
          {REXA_BLOCK_ASCII}
        </pre>

        {/* Version & Mode Header */}
        <div className="space-y-1 text-[11px] sm:text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-white">REXA v3</span>
            <span className="text-indigo-400">· COSMOS</span>
            <span className="text-neutral-600">|</span>
            <span className="text-amber-400 font-semibold">PLAN</span>
            <span className="text-neutral-500">/</span>
            <span className="text-neutral-400">ACT</span>
            <span className="text-neutral-500">(Tab)</span>
          </div>
          <div className="text-neutral-500 flex flex-wrap gap-3">
            <span>/model</span>
            <span>/provider</span>
            <span>/reasoning</span>
            <span>/help</span>
          </div>
        </div>

        {/* Conversational prompt */}
        <div className="space-y-2 pt-1">
          <div className="flex items-start gap-2">
            <span className="text-sky-400 select-none">&gt;</span>
            <span className="text-neutral-300">
              Yo, it&apos;s me... <span className="text-white font-semibold">REXA.</span> What&apos;s the plan?
            </span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-emerald-400 select-none">&gt;</span>
            <span className="text-neutral-100 font-medium">
              Find why the auth test is failing and fix it safely.
            </span>
          </div>
        </div>

        {/* Tool execution steps */}
        <div className="space-y-1 pt-1">
          {TOOL_STEPS.map((step, i) => (
            <div key={step.name + "-" + i}>
              {/* Running line */}
              <div
                className={`flex items-center gap-3 transition-opacity duration-300 ${
                  i < visibleSteps ? "opacity-100" : "opacity-0"
                }`}
              >
                <span className="text-amber-400 w-2 text-center select-none">*</span>
                <span className="text-neutral-400 w-40 sm:w-44 truncate">{step.name}</span>
                <span className="text-neutral-500">
                  {step.command ? (
                    <>
                      running{" "}
                      <span className="text-neutral-400">[{step.command}]</span>
                    </>
                  ) : (
                    "running..."
                  )}
                </span>
              </div>
              {/* Done line */}
              <div
                className={`flex items-center gap-3 transition-opacity duration-300 ${
                  i < visibleSteps ? "opacity-100" : "opacity-0"
                }`}
              >
                <span className="text-emerald-400 w-2 text-center select-none">+</span>
                <span className="text-neutral-300 w-40 sm:w-44 truncate">{step.name}</span>
                <span className="text-emerald-400/80">
                  done ({step.time})
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Verification & Guardrails status */}
        <div
          className={`text-neutral-500 text-[11px] pt-1 transition-opacity duration-500 ${
            showResult ? "opacity-100" : "opacity-0"
          }`}
        >
          Supervisor: CODE_ONLY · VerificationRunner: passed · OutputGuardrails: safe
        </div>

        {/* Result */}
        <div
          className={`space-y-1 transition-opacity duration-500 ${
            showResult ? "opacity-100" : "opacity-0"
          }`}
        >
          <p className="text-neutral-200">
            Found the issue — missing null check on line 42 of auth.ts.
          </p>
          <p className="text-neutral-200">
            Applied hash-verified patch.{" "}
            <span className="text-emerald-400">Docker sandbox tests pass (0 regressions).</span>
          </p>
        </div>

        {/* Active Composer Border */}
        <div className="pt-2">
          <div className="relative rounded border border-amber-500/40 bg-[#080808] px-3 py-2.5 text-xs">
            <span className="absolute -top-2.5 left-3 bg-[#0c0c0c] px-1.5 text-[11px] text-amber-400/90">
              PLAN · Google · gemini-4-hydrogen · default
            </span>
            <div className="flex items-center gap-2 text-neutral-400">
              <span className="text-amber-400">&gt;</span>
              <span className="inline-block h-3.5 w-1.5 bg-neutral-300 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
