"use client";

import React, { useState } from 'react';
import {
  FaMagnifyingGlass,
  FaCompassDrafting,
  FaBezierCurve,
  FaCode,
  FaRocket,
  FaChartLine,
} from 'react-icons/fa6';
import { LuLayers } from 'react-icons/lu';

export type WorkflowIconKey = 'discover' | 'plan' | 'design' | 'develop' | 'launch' | 'scale';

export interface WorkflowStepItem {
  num: string;
  shortLabel: string;
  iconKey: WorkflowIconKey;
  title: string;
  desc: string;
  outcome: string;
  orbitPos: string;
}

interface OrbitalProcessInteractiveProps {
  steps: WorkflowStepItem[];
  coreSubtitle: string;
}

function renderStepIcon(key: WorkflowIconKey) {
  switch (key) {
    case 'discover':
      return <FaMagnifyingGlass className="w-4 h-4" />;
    case 'plan':
      return <FaCompassDrafting className="w-4 h-4" />;
    case 'design':
      return <FaBezierCurve className="w-4 h-4" />;
    case 'develop':
      return <FaCode className="w-4 h-4" />;
    case 'launch':
      return <FaRocket className="w-4 h-4" />;
    case 'scale':
      return <FaChartLine className="w-4 h-4" />;
  }
}

export default function OrbitalProcessInteractive({
  steps,
  coreSubtitle,
}: OrbitalProcessInteractiveProps) {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <div className="mt-8 md:mt-12 grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)] lg:items-center">
      {/* Left Column: Interactive Orbital System Diagram */}
      <div className="relative flex min-h-[300px] min-[380px]:min-h-[350px] sm:min-h-[440px] lg:min-h-[580px] items-center justify-center overflow-hidden rounded-lg border border-white/14 bg-white/[0.055] p-2 sm:p-6 backdrop-blur-2xl shadow-[0_30px_90px_rgba(0,0,0,0.24)]">
        <div className="pointer-events-none absolute inset-2 sm:inset-3 rounded-md border border-white/10 bg-dot-matrix-18 opacity-60" />

        <div className="relative h-[460px] w-[460px] flex-shrink-0 scale-[0.58] min-[380px]:scale-[0.68] sm:scale-[0.82] md:scale-[0.92] lg:scale-100">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[408px] w-[408px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/22" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[298px] w-[298px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />

          {/* Center Core */}
          <div className="absolute left-1/2 top-1/2 z-10 w-[184px] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[#F472B6]/45 bg-[#210610]/92 p-4 text-center backdrop-blur-xl shadow-[0_0_45px_rgba(244,114,182,0.22)]">
            <div className="mx-auto inline-flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#9D224D] to-[#D9467A] text-white shadow-glass">
              <LuLayers className="w-4 h-4" />
            </div>
            <div className="mt-2.5 font-heading text-sm font-semibold text-white">
              Sawda Core
            </div>
            <div className="mt-0.5 text-[11px] leading-4 text-white/65">
              {coreSubtitle}
            </div>
            <div className="mt-3 flex items-center justify-center gap-1.5">
              <span className="rounded-full bg-[#F472B6]/20 border border-[#F472B6]/45 px-2 py-0.5 text-[9px] font-bold tracking-wider text-[#FCE7F3]">
                LIVE LAYER
              </span>
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-medium text-white/80">
                Synced
              </span>
            </div>
          </div>

          {/* 6 Interactive Orbital Nodes */}
          {steps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveStep(idx)}
                onMouseEnter={() => setActiveStep(idx)}
                className={`absolute z-20 flex h-[66px] w-[136px] items-center gap-2.5 rounded-lg border px-2.5 text-left backdrop-blur-xl transition-all duration-300 cursor-pointer ${step.orbitPos} ${
                  isActive
                    ? 'border-[#FCE7F3] bg-[#9D224D]/90 shadow-[0_0_26px_rgba(244,114,182,0.45)] scale-105'
                    : 'border-white/22 bg-[#2A0815]/88 hover:border-[#F472B6]/70 hover:bg-[#4A0E24]/90'
                }`}
              >
                <span
                  className={`inline-flex size-8 flex-shrink-0 items-center justify-center rounded-md transition-colors ${
                    isActive
                      ? 'bg-[#FCE7F3] text-[#2A0815]'
                      : 'bg-white/12 text-[#FCE7F3]'
                  }`}
                >
                  {renderStepIcon(step.iconKey)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate font-heading text-xs font-semibold text-white">
                      {step.shortLabel}
                    </span>
                    <span className="text-[10px] font-bold text-[#F9A8D4]">
                      {step.num}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isActive ? 'w-full bg-[#FCE7F3]' : 'w-1/2 bg-[#F472B6]/75'
                      }`}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Column: 2x3 Glassmorphic Dark Step Cards Grid */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:gap-4 min-w-0">
        {steps.map((step, idx) => {
          const isActive = activeStep === idx;
          return (
            <button
              key={step.num}
              type="button"
              onMouseEnter={() => setActiveStep(idx)}
              onClick={() => setActiveStep(idx)}
              className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-lg border p-4 text-left backdrop-blur-xl transition-all duration-300 ${
                isActive
                  ? 'border-[#FCE7F3]/75 bg-white/[0.13] shadow-[0_14px_34px_rgba(0,0,0,0.28)]'
                  : 'border-white/12 bg-white/[0.07] hover:border-[#F472B6]/55 hover:bg-white/[0.10]'
              }`}
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D9467A] via-[#FCE7F3] to-[#D9467A] opacity-80" />

              <div className="flex w-full items-center justify-between">
                <span className="font-heading text-xs font-bold tracking-wider text-[#F9A8D4]">
                  {step.num}
                </span>
                <span className="text-white/75">{renderStepIcon(step.iconKey)}</span>
              </div>

              <h3 className="mt-2.5 font-heading text-base font-semibold text-white">
                {step.title}
              </h3>

              <p className="mt-1.5 text-xs leading-5 text-white/72">
                {step.desc}
              </p>

              <div className="mt-auto pt-3.5">
                <span className="inline-flex items-center rounded-full border border-white/16 bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-[#FCE7F3]">
                  {step.outcome}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
